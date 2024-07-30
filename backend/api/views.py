from rest_framework.generics import CreateAPIView
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import *
from rest_framework import response,generics
from rest_framework.permissions import AllowAny
from rest_framework import response
from django.contrib.auth.models import Group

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
        payment_not_completed_group, created = Group.objects.get_or_create(name='payment not completed')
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
    lookup_field=   "id"