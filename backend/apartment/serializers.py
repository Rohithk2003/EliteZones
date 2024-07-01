from rest_framework import serializers
from .models import *
from api.serializers import UserSerializer


class ApartmentSerilizer(serializers.ModelSerializer):
    sold_to = UserSerializer(read_only=True)

    class Meta:
        model = Apartment
        fields = "__all__"
