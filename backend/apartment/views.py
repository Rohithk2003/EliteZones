from rest_framework import generics
from rest_framework import permissions
from .serializers import *
from rest_framework.permissions import AllowAny


class ApartmentCreateListView(generics.ListCreateAPIView):
    serializer_class = ApartmentSerilizer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Apartment.objects.all()

    def get_permissions(self):
        if self.request.method == "GET":
            self.permission_classes = [AllowAny]
        return super().get_permissions()

    def perform_create(self, serializer):
        user = self.request.user
        if serializer.is_valid:
            serializer.save(sold_to=user)
