from django.db import models
from api.models import User
from apartment.constants import PaymentStatus
from elitezones.storage_backends import PublicMediaStorage
from django.utils.timezone import now


class Country(models.Model):
    country = models.CharField(max_length=300)

    def __str__(self):
        return self.country


class City(models.Model):
    id = models.AutoField(primary_key=True)
    city = models.CharField(max_length=1000)

    def __str__(self):
        return self.city


class Possession(models.Model):
    possession = models.CharField(max_length=300)

    def __str__(self) -> str:
        return self.possession


class Tenant(models.Model):
    tenant = models.CharField(max_length=300)

    def __str__(self) -> str:
        return self.tenant


class Amnety(models.Model):
    amnety = models.CharField(max_length=400)

    def __str__(self) -> str:
        return self.amnety


class Nearby(models.Model):
    area = models.CharField(max_length=500)

    def __str__(self):
        return self.area


class ApartmentImage(models.Model):
    image = models.ImageField(upload_to="apartment/")


class Apartment(models.Model):
    name = models.CharField(max_length=300)
    cost = models.IntegerField()
    location = models.CharField(max_length=300)
    no_of_bedrooms = models.IntegerField(null=True, blank=True)
    city = models.CharField(max_length=500)
    cityObject = models.ForeignKey(
        to=City,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="apartmentcity",
    )
    no_of_toilets = models.IntegerField()
    square_feet = models.IntegerField()
    images = models.ManyToManyField(to=ApartmentImage, related_name="apartmentimages")
    sold_to = models.ForeignKey(
        to=User, on_delete=models.CASCADE, related_name="soldto", null=True, blank=True
    )
    amenities = models.ManyToManyField(Amnety, related_name="apartmentsamneties")
    date_posted = models.DateField(auto_created=True, auto_now=True)
    posted_on = models.DateField(auto_created=True, auto_now=True)
    description = models.CharField(max_length=10000, null=True, blank=True)
    inside = models.CharField(max_length=300, null=True, blank=True)
    deposit = models.IntegerField(null=True, blank=True)
    per_month = models.IntegerField(null=True, blank=True)
    negotiable = models.BooleanField(default=False, null=True, blank=True)
    nearby = models.ManyToManyField(
        to=Nearby, default=None, null=True, blank=True, related_name="apartmentnearby"
    )
    contact_no = models.CharField(max_length=300, null=True, blank=True)
    email = models.EmailField(null=True, blank=True)
    owner = models.ForeignKey(
        to=User, on_delete=models.CASCADE, related_name="owner", null=True, blank=True
    )

    def __str__(self) -> str:
        return self.name


class ApartmentFeatures(models.Model):
    apartment_id = models.OneToOneField(
        to=Apartment, on_delete=models.CASCADE, related_name="apartmentfeatures"
    )
    age_of_building = models.CharField(max_length=200)
    balcony = models.IntegerField()
    parking = models.CharField(max_length=300)
    possession = models.ForeignKey(
        to=Possession, on_delete=models.CASCADE, related_name="apartmentpossession"
    )
    preferred_tenant = models.ForeignKey(
        to=Tenant, on_delete=models.CASCADE, related_name="apartmenttenant"
    )
    posted_on = models.DateField(auto_now_add=True, auto_created=True)
    property_type = models.CharField(max_length=400)

    def __str__(self) -> str:
        return f"{self.possession} : {self.age_of_building}"


class ApartmentOverview(models.Model):
    apartment_id = models.OneToOneField(
        to=Apartment, on_delete=models.CASCADE, related_name="apartmentoverview"
    )
    furnishing_status = models.CharField(max_length=500)
    water_supply = models.CharField(max_length=500)
    facing = models.CharField(max_length=500)
    floor = models.CharField(max_length=500)
    non_veg_allowed = models.CharField(max_length=500)
    gated_security = models.CharField(max_length=500)

    def __str__(self) -> str:
        return self.furnishing_status


class Appointment(models.Model):
    apartment_id = models.ForeignKey(
        to=Apartment, on_delete=models.CASCADE, related_name="appointment"
    )
    user_id = models.ForeignKey(
        to=User, on_delete=models.CASCADE, related_name="appointment"
    )
    name = models.CharField(max_length=300)
    email = models.EmailField()
    phone = models.CharField(max_length=300)
    message = models.CharField(max_length=10000)

    def __str__(self) -> str:
        return f"{self.apartment_id} : {self.user_id}"


class RazorpayPayment(models.Model):
    user_id = models.ForeignKey(User, on_delete=models.CASCADE)
    amount = models.FloatField(("Amount"), null=False, blank=False)
    status = models.CharField(
        ("Payment Status"),
        default=PaymentStatus.PENDING,
        max_length=254,
        blank=False,
        null=False,
    )
    provider_order_id = models.CharField(
        ("Order ID"), max_length=40, null=False, blank=False
    )
    payment_id = models.CharField(
        ("Payment ID"), max_length=36, null=False, blank=False
    )
    signature_id = models.CharField(
        ("Signature ID"), max_length=128, null=False, blank=False
    )
    date = models.DateTimeField(auto_now_add=True, auto_created=True)
