from rest_framework import generics
from rest_framework import permissions
from .serializers import *
from rest_framework.exceptions import NotFound
from rest_framework import response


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