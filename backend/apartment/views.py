import razorpay
from rest_framework import generics
from rest_framework import permissions
from .serializers import *
from rest_framework.exceptions import NotFound
from rest_framework import response
from rest_framework import response as rest_response

from django.core.paginator import Paginator, EmptyPage, PageNotAnInteger
from django.db.models import Q
from rest_framework import status
from rest_framework.views import APIView
from datetime import datetime
import json
from rest_framework.exceptions import ValidationError
import os
from django.utils import timezone

RAZOR_KEY_ID = os.getenv("RAZORPAY_API_KEY_ID", None)
RAZOR_KEY_SECRET = os.getenv("RAZORPAY_API_KEY_SECRET", None)
# Creating Razorpay Client instance.
razorpay_client = razorpay.Client(auth=(RAZOR_KEY_ID, RAZOR_KEY_SECRET))


def send_mail(toEmail, otp, url):
    subject = "Elite Zones - OTP Verification"
    message = f"Your OTP is: {otp}. Please verify it within 5 minutes. {url}"
    # send_mail_to_user(toEmail, subject, message)


class ApartmentCreateListView(generics.ListCreateAPIView):
    serializer_class = ApartmentSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Apartment.objects.all()

    def get_permissions(self):
        if self.request.method == "GET":
            self.permission_classes = [permissions.AllowAny]
        return super().get_permissions()

    def perform_create(self, serializer):
        user = self.request.user
        if not user.is_authenticated:
            user = User.objects.get(username="rohithk")
        if serializer.is_valid:
            serializer.save(sold_to=user)

    def list(self, request, *args, **kwargs):
        queryset = self.get_queryset()
        page = request.query_params.get("page", 1)
        paginator = Paginator(queryset, 15)
        try:
            apartments = paginator.page(page)
        except PageNotAnInteger:
            apartments = paginator.page(1)
        except EmptyPage:
            apartments = paginator.page(paginator.num_pages)

        serializer = self.get_serializer(apartments, many=True)
        return self.get_paginated_response(serializer.data, paginator, apartments)

    def get_queryset(self):
        queryset = Apartment.objects.all().order_by("-date_posted")
        search = self.request.query_params.get("search", None)
        bed = self.request.query_params.get("bed", None)
        city = self.request.query_params.get("city", None)
        cost_min = self.request.query_params.get("cost_min", None)
        cost_max = self.request.query_params.get("cost_max", None)
        property_type = self.request.query_params.get("property_type", None)
        price_range = self.request.query_params.get("price_range", None)
        if search:
            queryset = queryset.filter(
                Q(name__contains=search)
                | Q(location__contains=search)
                | Q(nearby__area__contains=search)
            ).distinct()
        try:
            if cost_max:
                cost_max = int(cost_max)
            if cost_min:
                cost_min = int(cost_min)
        except Exception as e:
            raise ValidationError({"Error": "Cost should be an integer"})
        if bed:
            queryset = queryset.filter(no_of_bedrooms=bed)
        if cost_min:
            queryset = queryset.filter(cost__gte=int(cost_min))
        if cost_max:
            queryset = queryset.filter(cost__lte=int(cost_max))
        if city:
            queryset = queryset.filter(city=city)
        if property_type:
            get_all_apartments = ApartmentFeatures.objects.filter(
                property_type=property_type.lower()
            ).values_list("apartment_id", flat=True)
            queryset = queryset.filter(id__in=get_all_apartments)
        if price_range:
            val = price_range.lower()
            if val == "high to low":
                print("dddddddddddddddddddd")
                queryset = queryset.order_by("-cost")
            else:
                queryset = queryset.order_by("cost")
        return queryset

    def get_paginated_response(self, data, paginator, page):
        return rest_response.Response(
            {
                "count": paginator.count,
                "total_pages": paginator.num_pages,
                "current_page": page.number,
                "apartments_on_current_page": len(page.object_list),
                "results": data,
            }
        )


class ApartmentView(generics.RetrieveAPIView):
    serializer_class = ApartmentSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Apartment.objects.all()

    def get_object(self):
        try:
            return super().get_object()
        except Apartment.DoesNotExist:
            raise NotFound("Apartment not found")


class ApartmentTrendingListView(generics.ListAPIView):
    serializer_class = ApartmentSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Apartment.objects.all().order_by("-date_posted")[:2]


class AppointmentListCreateView(generics.ListCreateAPIView):
    serializer_class = AppointmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Appointment.objects.all()

    def get_permissions(self):
        if self.request.method == "GET":
            self.permission_classes = [permissions.IsAdminUser]
        return super().get_permissions()

    def perform_create(self, serializer):
        apartment_id = self.request.data.get("apartment_id")
        serializer.save(
            user_id=self.request.user,
            apartment_id=Apartment.objects.get(id=apartment_id),
        )

    def get_queryset(self):
        return Appointment.objects.filter()


class ApartmentCreateView(generics.CreateAPIView):
    serializer_class = ApartmentSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Apartment.objects.all()

    def perform_create(self, serializer):
        images = self.request.FILES.getlist("images")
        nearby = self.request.data.get("nearby")
        if not nearby:
            raise ValidationError({"Error": "Nearby is required"})
        if not images:
            raise ValidationError({"Error": "Atleast one image is required"})
        if not self.request.user.is_authenticated:
            raise ValidationError({"Error": "User is not authenticated"})
        if serializer.is_valid(raise_exception=True):
            user = self.request.user
            nearbyObject = Nearby.objects.filter(area=nearby).first()
            if not nearbyObject:
                nearbyObject = Nearby.objects.create(area=nearby)
            if not user.is_authenticated:
                user = User.objects.get(username="rohithk")
            serializer.save(sold_to=user, nearby=[nearbyObject], owner=user)

            apartment = Apartment.objects.get(id=serializer.data.get("id"))
            for image in images:
                apartment_image = ApartmentImage.objects.create(image=image)
                apartment.images.add(apartment_image)
            if not user.is_staff:
                if user.token < 1:
                    raise ValidationError({"Error": "User does not have enough tokens"})
                else:
                    user.token -= 1
                    user.save()

            apartment.save()


class ApartmentUpdateView(generics.UpdateAPIView):
    serializer_class = ApartmentSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Apartment.objects.all()
    lookup_field = "id"

    def update(self, request, *args, **kwargs):
        amneties_data = request.data.get("amenities")
        nearby_data = request.data.get("nearby")
        instance: Apartment = self.get_object()
        delete_ids = request.data.get("deleteID", [])
        if delete_ids:
            delete_ids = json.loads(delete_ids)  # Ensure the input is a list
            for image_id in delete_ids:
                try:
                    image = instance.images.get(id=image_id)
                    image.delete()
                except ApartmentImage.DoesNotExist:
                    raise ValidationError(
                        f"Image with ID {image_id} does not exist in this apartment."
                    )
        if amneties_data:
            amneties_data = json.loads(amneties_data)
            instance.amenities.clear()
            for amnety_data in amneties_data:
                amnety, created = Amnety.objects.get_or_create(amnety=amnety_data)
                if not instance.amenities.filter(id=amnety.id).exists():
                    instance.amenities.add(amnety)
            instance.save()

        if nearby_data:
            nearby_data = json.loads(nearby_data)
            for nearby_info in nearby_data:
                nearby, created = Nearby.objects.get_or_create(area=nearby_info)
                if not instance.nearby.filter(id=nearby.id).exists():
                    instance.nearby.add(nearby)
            instance.save()

        images = request.FILES.getlist("images")
        if images:
            for image in images:
                apartment_image = ApartmentImage.objects.create(image=image)
                instance.images.add(apartment_image)
            instance.save()
        return super().update(request, *args, **kwargs)


class ApartmentFeaturesUpdateView(generics.UpdateAPIView):
    serializer_class = ApartmentFeaturesSerializer
    permission_classes = [permissions.AllowAny]
    queryset = ApartmentFeatures.objects.all()
    lookup_field = "id"

    def update(self, request, *args, **kwargs):
        preferred_tenant_data = request.data.get("preferred_tenant")
        possession_data = request.data.get("possession")
        instance = self.get_object()

        if preferred_tenant_data:
            preferred_tenant, created = Tenant.objects.get_or_create(
                tenant=preferred_tenant_data
            )
        if possession_data:
            possession_data, created = Possession.objects.get_or_create(
                possession=possession_data
            )
        instance.preferred_tenant = preferred_tenant
        instance.possession = possession_data
        instance.save()
        return super().update(request, *args, **kwargs)


class ApartmentOverviewUpdateView(generics.UpdateAPIView):
    serializer_class = ApartmentOverviewSerializer
    permission_classes = [permissions.AllowAny]
    queryset = ApartmentOverview.objects.all()
    lookup_field = "id"

    def update(self, request, *args, **kwargs):
        return super().update(request, *args, **kwargs)


class ApartmentFeaturesCreateView(generics.CreateAPIView):
    serializer_class = ApartmentFeaturesSerializer
    permission_classes = [permissions.AllowAny]
    queryset = ApartmentFeatures.objects.all()

    def perform_create(self, serializer):
        preferred_tenant_data = self.request.data.get("preferred_tenant", None)
        possession_data = self.request.data.get("possession", None)
        if preferred_tenant_data:
            preferred_tenant, created = Tenant.objects.get_or_create(
                tenant=preferred_tenant_data
            )
        else:
            raise ValidationError({"Error": "Preferred tenant is required"})
        if possession_data:
            possession_data, created = Possession.objects.get_or_create(
                possession=possession_data
            )
        else:
            raise ValidationError({"Error": "Possession is required"})
        if serializer.is_valid(raise_exception=True):
            serializer.save(
                preferred_tenant=preferred_tenant, possession=possession_data
            )


class ApartmentOverviewCreateView(generics.CreateAPIView):
    serializer_class = ApartmentOverviewSerializer
    permission_classes = [permissions.AllowAny]
    queryset = ApartmentOverview.objects.all()

    def perform_create(self, serializer):
        if serializer.is_valid(raise_exception=True):
            serializer.save()


class ListApartmentsView(generics.ListAPIView):
    serializer_class = ApartmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Apartment.objects.all()

    def get_queryset(self):
        return Apartment.objects.all().filter(owner=self.request.user)


class ApartmentDeleteView(generics.DestroyAPIView):
    serializer_class = ApartmentSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Apartment.objects.all()
    lookup_field = "id"


class AdminListApartmentsView(generics.ListAPIView):
    serializer_class = ApartmentSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Apartment.objects.all()

    def get_queryset(self):
        return Apartment.objects.all()


class RazorpayPaymentView(APIView):

    http_method_names = ("post",)

    @staticmethod
    def post(request, *args, **kwargs):
        request_data = request.data
        user = request.user
        if not user.is_authenticated:
            raise ValidationError({"Error": "User is not authenticated"})
        amount = request_data.get("amount")
        razorpay_order = razorpay_client.order.create(
            {"amount": int(amount) * 100, "currency": "INR", "payment_capture": "1"}
        )

        order = RazorpayPayment.objects.create(
            user_id=user, amount=amount, provider_order_id=razorpay_order["id"]
        )

        data = {
            "name": user.username,
            "merchantId": RAZOR_KEY_ID,
            "amount": amount,
            "currency": "INR",
            "orderId": razorpay_order["id"],
        }

        return rest_response.Response(data, status=status.HTTP_200_OK)


class RazorpayCallback(APIView):

    @staticmethod
    def post(request, *args, **kwargs):

        # geting data form request
        response = request.data
        user = request.user
        if not user.is_authenticated:
            raise ValidationError({"Error": "User is not authenticated"})
        if "razorpay_signature" in response:

            data = razorpay_client.utility.verify_payment_signature(response)

            if data:
                payment_object = RazorpayPayment.objects.get(
                    provider_order_id=response.get("razorpay_order_id")
                )
                payment_object.status = PaymentStatus.SUCCESS
                payment_object.payment_id = response["razorpay_payment_id"]
                payment_object.signature_id = response["razorpay_signature"]
                payment_object.date = timezone.now()
                user = request.user
                amount = payment_object.amount
                if int(amount) == 3000:
                    user.credits += 10
                elif int(amount) == 10000:
                    user.credits += 50
                else:
                    user.token = 1
                user.save()
                payment_object.save()

                return rest_response.Response(
                    {"status": "Payment Done"}, status=status.HTTP_200_OK
                )
            else:
                return rest_response.Response(
                    {"status": "Signature Mismatch!"},
                    status=status.HTTP_400_BAD_REQUEST,
                )

        else:
            error_code = response["error[code]"]
            error_description = response["error[description]"]
            error_source = response["error[source]"]
            error_reason = response["error[reason]"]
            error_metadata = json.loads(response["error[metadata]"])

            razorpay_payment = RazorpayPayment.objects.get(
                provider_order_id=error_metadata["order_id"]
            )
            razorpay_payment.payment_id = error_metadata["payment_id"]
            razorpay_payment.signature_id = "None"
            razorpay_payment.status = PaymentStatus.FAILURE
            razorpay_payment.save()

            error_status = {
                "error_code": error_code,
                "error_description": error_description,
                "error_source": error_source,
                "error_reason": error_reason,
            }

            return rest_response.Response(
                {"error_data": error_status}, status=status.HTTP_401_UNAUTHORIZED
            )
