from django.shortcuts import render
from django.contrib.auth.models import User, Group
from rest_framework import viewsets
from rest_framework.generics import CreateAPIView
from rest_framework import permissions
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import *
from rest_framework.permissions import AllowAny
from rest_framework import response, status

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
        headers = self.get_success_headers(serializer.data)
        return response.Response(
            {"details": "success"},
            status=status.HTTP_201_CREATED,
            headers=headers,
        )
