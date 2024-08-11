from django.contrib.auth.models import Group
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import *


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["username", "email", "password", "id",
                  "groups", "credits"]
        extra_kwargs = {"password": {"write_only": True}}

    def create(self, validated_data):
        user = User(
            username=validated_data['username'],
            email=validated_data["email"],
            is_payment_completed=validated_data.get(
                'is_payment_completed', False)
        )
        user.set_password(validated_data['password'])
        user.save()
        return user


class GroupSerializer(serializers.HyperlinkedModelSerializer):
    class Meta:
        model = Group
        fields = ["name"]


class ExampleTokenObtainPairSerializer(TokenObtainPairSerializer):
    """Customizes JWT default Serializer to add more information about user"""

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token["id"] = user.id
        token["username"] = user.username
        token["email"] = user.email
        token["gender"] = user.gender
        token["credits"] = user.credits
        token["is_admin"] = user.is_staff
        token["token"] = user.token
        return token


class PaymentSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Payment
        fields = "__all__"


class AddApartmentPaymentSerializer(serializers.ModelSerializer):
    payment_id = PaymentSerializer(read_only=True)
    payment_valid = serializers.BooleanField(read_only=True)
    user = UserSerializer(read_only=True)

    class Meta:
        model = AddApartmentPayment
        fields = "__all__"
