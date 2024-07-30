from rest_framework import generics
from rest_framework import permissions
from .serializers import *
from rest_framework.exceptions import NotFound
from rest_framework import response
from django.core.paginator import Paginator, EmptyPage, PageNotAnInteger
from django.db.models import Q
from rest_framework import status
import json
from rest_framework.exceptions import ValidationError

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
        page = request.query_params.get('page', 1)
        paginator = Paginator(queryset, 9) 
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
            search = self.request.query_params.get('search', None)
            bed = self.request.query_params.get('bed', None)
            city = self.request.query_params.get('city', None)
            cost_min = self.request.query_params.get('cost_min', None)
            cost_max = self.request.query_params.get('cost_max', None)
            if search:
                queryset = queryset.filter(
                    Q(name__contains=search) |
                    Q(location__contains=search) |
                    Q(nearby__area__contains=search)
                ).distinct()
            try:
                if cost_max:
                    cost_max = int(cost_max)
                if cost_min:
                    cost_min = int(cost_min)
            except Exception as e:
                raise ValidationError({"Error":"Cost should be an integer"})
            if bed:
                queryset = queryset.filter(no_of_bedrooms=bed)
                print("######################")
            if cost_min:
                queryset = queryset.filter(cost__gte=int(cost_min))
            if cost_max:
                queryset = queryset.filter(cost__lte=int(cost_max))
                print(queryset)
            if city:
                queryset = queryset.filter(city=city)
            return queryset
    def get_paginated_response(self, data, paginator, page):
        return response.Response({
           'count': paginator.count,
            'total_pages': paginator.num_pages,
            'current_page': page.number,
            'apartments_on_current_page': len(page.object_list),
            'results': data,
        })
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
    serializer_class=AppointmentSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Appointment.objects.all()
    def perform_create(self, serializer):
        serializer.save(user_id=self.request.user)
    def get_queryset(self):
        user = self.request.user
        return Appointment.objects.filter()
    
    
class ApartmentCreateView(generics.CreateAPIView):
    serializer_class = ApartmentSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Apartment.objects.all()
    def perform_create(self, serializer):
        serializer.save(sold_to=User.objects.get(username="rohithk"))
class ApartmentUpdateView(generics.UpdateAPIView):
    serializer_class = ApartmentSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Apartment.objects.all()
    lookup_field = "id"
    def update(self,request,*args,**kwargs):
        amneties_data = request.data.get("amenities")
        if (amneties_data):
            amneties_data = json.loads(amneties_data)
            instance : Apartment = self.get_object()
            instance.amenities.clear()
            for amnety_data in amneties_data:
                amnety, created = Amnety.objects.get_or_create(amnety=amnety_data)
                if not instance.amenities.filter(id=amnety.id).exists():
                    instance.amenities.add(amnety)
            instance.save()
            serializer = self.get_serializer(instance)
            return super().update(request,*args,**kwargs)
        elif request.data.get("nearby"):
            instance : Apartment = self.get_object()
            nearby_data  = json.loads(request.data.get("nearby"))
            for nearby_data in nearby_data:
                nearby, created = Nearby.objects.get_or_create(area=nearby_data)
                if not instance.nearby.filter(id=nearby.id).exists():
                    instance.nearby.add(nearby)
                instance.save()
            serializer = self.get_serializer(instance)
            return super().update(request,*args,**kwargs)
        else:
            return super().update(request,*args,**kwargs)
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
            preferred_tenant, created = Tenant.objects.get_or_create(tenant=preferred_tenant_data)
        if possession_data:
            possession_data,created = Possession.objects.get_or_create(possession=possession_data)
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
        preferred_tenant_data = self.request.data.get("preferred_tenant",None)
        possession_data = self.request.data.get("possession",None)
        if preferred_tenant_data:
            preferred_tenant, created = Tenant.objects.get_or_create(tenant=preferred_tenant_data)
        else:
            raise ValidationError({"Error":"Preferred tenant is required"})
        if possession_data:
            possession_data,created = Possession.objects.get_or_create(possession=possession_data)
        else:
            raise ValidationError({"Error":"Possession is required"})
        if serializer.is_valid(raise_exception=True):
            serializer.save(preferred_tenant=preferred_tenant,possession=possession_data)
class ApartmentOverviewCreateView(generics.CreateAPIView):
    serializer_class = ApartmentOverviewSerializer
    permission_classes = [permissions.AllowAny]
    queryset = ApartmentOverview.objects.all()
    def perform_create(self, serializer):
        if serializer.is_valid(raise_exception=True):
            serializer.save()