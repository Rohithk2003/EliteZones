from datetime import datetime, timedelta
import random
import uuid
from django.shortcuts import get_object_or_404
from rest_framework.generics import CreateAPIView
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import *
from rest_framework import response, generics
from rest_framework.permissions import AllowAny
from rest_framework import response
from django.contrib.auth.models import Group
from django.http import JsonResponse
from rest_framework import status
from rest_framework.views import APIView
import resend
from django.utils import timezone
from datetime import timedelta
from apartment.models import RazorpayPayment
import os

resend.api_key = os.environ["RESEND_API_KEY"]


class ExampleTokenObtainPairView(TokenObtainPairView):
    serializer_class = ExampleTokenObtainPairSerializer

    def validate(self, attrs):
        data = super().validate(attrs)
        user = self.user

        if not user.email_verified:  # Assuming inactive users have unverified emails
            return response.Response(
                {"detail": {"status": "inactive", "message": "Email not verified."}},
                status=401,
            )

        data["email_verified"] = user.email_verified
        return data


class RegisterView(CreateAPIView):
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

    def create(self, request, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        user = serializer.instance
        payment_not_completed_group, created = Group.objects.get_or_create(
            name="payment not completed"
        )
        user.groups.add(payment_not_completed_group)
        otp = random.randint(100000, 999999)

        # Save OTP to EmailVerification model
        EmailVerification.objects.update_or_create(
            user=user,
            defaults={
                "otp": otp,
                "expires_at": now()
                + timedelta(minutes=10),  # OTP expires in 10 minutes
            },
        )

        # Send OTP via email
        try:
            resend.Emails.send(
                {
                    "from": "Elite Zones <support@elitezones.in>",
                    "to": user.email,
                    "subject": "Verify Your Email with OTP",
                    "html": f"""
                    <p>Hello {user.username},</p>
                    <p>Thank you for registering. Use the OTP below to verify your email:</p>
                    <h2>{otp}</h2>
                    <p>This OTP is valid for 10 minutes.</p>
                    """,
                }
            )
        except Exception as e:
            return response.Response(
                {"details": f"Failed to send verification email: {str(e)}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

        # Return success response
        headers = self.get_success_headers(serializer.data)
        return response.Response(
            {
                "details": "Registration successful. Please check your email for the OTP to verify your account."
            },
            headers=headers,
        )


class UpdateCredits(generics.UpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [AllowAny]
    queryset = User.objects.all()
    lookup_field = "id"


# # def TokenPlanView(request):
# #     if (request.method == "GET"):
# #         print(request.user)
# #         if (request.user.is_authenticated):
# #             return JsonResponse({"status": "active"})
# #         else:
# #             return JsonResponse({"status": "inactive"})
class TokenPlanView(generics.GenericAPIView):
    serializer_class = UserSerializer
    permission_classes = [AllowAny]
    queryset = User.objects.all()
    lookup_field = "id"

    def get(self, request, *args, **kwargs):
        user = self.request.user
        print(self.request.user)
        paymentsMade = RazorpayPayment.objects.filter(user_id=user).last()
        current_date = timezone.now().date()
        payment_date = paymentsMade.date.date()
        if payment_date + timedelta(days=90) > current_date:
            return JsonResponse({"status": "active"})
        return JsonResponse({"status": "inactive"})


# class PaymentView(generics.ListCreateAPIView):
#     serializer_class = PaymentSerializer
#     permission_classes = [AllowAny]
#     queryset = Payment.objects.all()

#     def perform_create(self, serializer):
#         user = self.request.user
#         serializer.save(user=user)
#         return super().perform_create(serializer)


# class TokenView(generics.ListCreateAPIView):
#     serializer_class = AddApartmentPaymentSerializer
#     permission_classes = [AllowAny]
#     queryset = AddApartmentPayment.objects.all()

#     def perform_create(self, serializer):
#         payment_id = self.request.data.get("payment_id")
#         payment = Payment.objects.get(id=payment_id)
#         payment_date = payment.payment_date.date()
#         current_date = timezone.now().date()
#         if payment_date + timedelta(days=90) > current_date:
#             serializer.save(payment_id=payment, payment_valid=True)
#             user = payment.user
#             user.token = 1
#             user.save()
#         else:
#             serializer.save(payment_id=payment, payment_valid=False)
#         return super().perform_create(serializer)


class SendVerificationEmail(APIView):
    def post(self, request):
        email = request.data.get("email")
        user = get_object_or_404(User, email=email)

        # Generate token and OTP
        token = uuid.uuid4()
        otp = str(random.randint(100000, 999999))

        # Save to DB
        verification, created = EmailVerification.objects.get_or_create(user=user)
        verification.token = token
        verification.otp = otp
        verification.save()

        # Send email using Resend
        try:
            resend.Emails.send(
                {
                    "from": "Elite Zones <support@elitezones.in>",
                    "to": email,
                    "subject": "Verify Your Email",
                    "html": f"""
                <p>Hello {user.username},</p>
                <p>Your OTP is: <strong>{otp}</strong></p>
                <p>Or click the link below to verify your email:</p>
                <a href="http://localhost:3000/verify?token={token}">Verify Email</a>
                <p>This link will expire in 1 hour.</p>
                """,
                }
            )
            return response.Response(
                {"message": "Verification email sent."}, status=status.HTTP_200_OK
            )
        except Exception as e:
            return response.Response(
                {"error": f"Failed to send email: {str(e)}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )


class VerifyEmail(APIView):
    def post(self, request):
        token = request.data.get("token")
        otp = request.data.get("otp")
        verification = None

        if token:
            verification = EmailVerification.objects.filter(token=token).first()
        elif otp:
            verification = EmailVerification.objects.filter(otp=otp).first()

        if verification and not verification.is_expired():
            verification.user.email_verified = True
            verification.user.save()
            verification.delete()
            return response.Response(
                {"message": "Email verified."}, status=status.HTTP_200_OK
            )

        return response.Response(
            {"error": "Invalid or expired token/OTP."},
            status=status.HTTP_400_BAD_REQUEST,
        )
