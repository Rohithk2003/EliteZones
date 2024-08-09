from rest_framework import serializers
from .models import *
from api.serializers import UserSerializer

class ApartmentImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ApartmentImage
        fields = "__all__"

class TenantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tenant
        fields = ["tenant"]

class PossessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Possession
        fields = ["possession"]
class AparmtentNearbyArea(serializers.ModelSerializer):
    class Meta:
        model = Nearby
        fields = ["area"]

class ApartmentFeaturesSerializer(serializers.ModelSerializer):
    preferred_tenant = serializers.SerializerMethodField()
    possession = serializers.SerializerMethodField()
    apartment = serializers.StringRelatedField()  # To display the related apartment name

    class Meta:
        model = ApartmentFeatures
        fields = '__all__'

    def get_preferred_tenant(self, obj):
        tenant = obj.preferred_tenant
        return tenant.tenant

    def get_possession(self, obj):
        possession = obj.possession
        return possession.possession

class ApartmentOverviewSerializer(serializers.ModelSerializer):
    apartment = serializers.StringRelatedField()  # To display the related apartment name

    class Meta:
        model = ApartmentOverview
        fields = '__all__'

class AmnetySerializer(serializers.ModelSerializer):
    class Meta:
        model = Amnety
        fields = ['amnety']
class ApartmentNearbySerializer(serializers.ModelSerializer):
    class Meta:
        model = Nearby
        fields = ["area"]
class CitySerializer(serializers.ModelSerializer):
    class Meta:
        model = City
        fields = ["city"]

class ApartmentSerializer(serializers.ModelSerializer):
    owner = UserSerializer(read_only=True)
    sold_to = UserSerializer(read_only=True)
    cityObject=serializers.SerializerMethodField()
    images = ApartmentImageSerializer(many=True,read_only=True)
    apartmentfeatures = ApartmentFeaturesSerializer(read_only=True)
    apartmentoverview = ApartmentOverviewSerializer(read_only=True)
    amenities = serializers.SerializerMethodField(read_only=True)
    nearby = serializers.SerializerMethodField()
    class Meta:
        model = Apartment
        fields = "__all__"
    def get_nearby(self,obj):
        if not obj.nearby:
            return None
        nearbyareas = obj.nearby.all()
        return list(i.area for i in nearbyareas)
    def get_amenities(self, obj):
        amenities = obj.amenities.all()
        return list(amenity.amnety for amenity in amenities)
    def get_cityObject(self,obj):
        if obj.cityObject:
            return obj.cityObject.city
        return None

class AppointmentSerializer(serializers.ModelSerializer):
    
    apartment_id = serializers.SerializerMethodField()
    class Meta:
        model = Appointment
        fields = "__all__"
    def get_apartment_id(self,obj):
        return {
            "id":obj.apartment_id.id,
            "name":obj.apartment_id.name
        }
      
        
        