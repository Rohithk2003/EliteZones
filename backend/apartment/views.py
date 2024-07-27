from rest_framework import generics
from rest_framework import permissions
from .serializers import *
from rest_framework.exceptions import NotFound
from rest_framework import response
from django.core.paginator import Paginator, EmptyPage, PageNotAnInteger
from django.db.models import Q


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
            queryset = Apartment.objects.all()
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
            
            if bed:
                queryset = queryset.filter(no_of_bedrooms=bed)
            if cost_min:
                        queryset = queryset.filter(cost__gte=cost_min)
            if cost_max:
                queryset = queryset.filter(cost__lte=cost_max)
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
    permission_classes = [permissions.IsAuthenticated]
    queryset = Appointment.objects.all()
    def perform_create(self, serializer):
        serializer.save(user_id=self.request.user)
    def get_queryset(self):
        user = self.request.user
        return Appointment.objects.filter(user_id=user.id)