from django.shortcuts import render
from rest_framework.generics import CreateAPIView
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import *
from rest_framework.permissions import AllowAny
from rest_framework import response, status
from django.contrib.auth.models import Group,Permission
# Create your views here.


class ExampleTokenObtainPairView(TokenObtainPairView):
    # Replace the serializer with your custom
    serializer_class = ExampleTokenObtainPairSerializer


class RegisterView(CreateAPIView):
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

    def create(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        print(serializer.data)
        user = serializer.instance
        payment_not_completed_group, created = Group.objects.get_or_create(name='payment not completed')
        user.groups.add(payment_not_completed_group)
        headers = self.get_success_headers(serializer.data)
        return response.Response(
            {"details": "success"},
            status=status.HTTP_201_CREATED,
            headers=headers,
        )
