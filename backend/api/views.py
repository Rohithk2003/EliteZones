from datetime import datetime, timedelta
from rest_framework.generics import CreateAPIView
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import *
from rest_framework import response, generics
from rest_framework.permissions import AllowAny
from rest_framework import response
from django.contrib.auth.models import Group
from django.http import JsonResponse
from django.db.models import F
from django.utils import timezone
from datetime import timedelta


class ExampleTokenObtainPairView(TokenObtainPairView):
    serializer_class = ExampleTokenObtainPairSerializer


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
        headers = self.get_success_headers(serializer.data)
        return response.Response(
            {"details": "success"},
            headers=headers,
        )


class UpdateCredits(generics.UpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [AllowAny]
    queryset = User.objects.all()
    lookup_field = "id"


# def TokenPlanView(request):
#     if (request.method == "GET"):
#         print(request.user)
#         if (request.user.is_authenticated):
#             return JsonResponse({"status": "active"})
#         else:
#             return JsonResponse({"status": "inactive"})
class TokenPlanView(generics.GenericAPIView):
    serializer_class = UserSerializer
    permission_classes = [AllowAny]
    queryset = User.objects.all()
    lookup_field = "id"

    def get(self, request, *args, **kwargs):
        user = self.request.user
        print(self.request.user)
        paymentsMade = Payment.objects.filter(user=user)
        addApartmentsValidity = AddApartmentPayment.objects.filter(
            payment_id__in=paymentsMade
        ).last()
        current_date = timezone.now().date()
        print(paymentsMade)
        if addApartmentsValidity:
            payment_date = addApartmentsValidity.payment_id.payment_date.date()
            if payment_date + timedelta(days=90) > current_date:
                return JsonResponse({"status": "active"})
        return JsonResponse({"status": "inactive"})


class PaymentView(generics.ListCreateAPIView):
    serializer_class = PaymentSerializer
    permission_classes = [AllowAny]
    queryset = Payment.objects.all()

    def perform_create(self, serializer):
        user = self.request.user
        serializer.save(user=user)
        return super().perform_create(serializer)


class TokenView(generics.ListCreateAPIView):
    serializer_class = AddApartmentPaymentSerializer
    permission_classes = [AllowAny]
    queryset = AddApartmentPayment.objects.all()

    def perform_create(self, serializer):
        payment_id = self.request.data.get("payment_id")
        payment = Payment.objects.get(id=payment_id)
        payment_date = payment.payment_date.date()
        current_date = timezone.now().date()
        if payment_date + timedelta(days=90) > current_date:
            serializer.save(payment_id=payment, payment_valid=True)
            user = payment.user
            user.token = 1
            user.save()
        else:
            serializer.save(payment_id=payment, payment_valid=False)
        return super().perform_create(serializer)
