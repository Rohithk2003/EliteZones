from django.db import models
from django.contrib.auth.models import User
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    is_payment_completed = models.BooleanField(default=False)
    def __str__(self):
        return self.username
class Apartment(models.Model):
    name = models.CharField(max_length=300)
    cost = models.CharField(max_length=300)
    location = models.CharField(max_length=300)
    no_of_bedrooms = models.IntegerField()
    no_of_toilets = models.IntegerField()
    square_feet = models.IntegerField()
    sold_to = models.ForeignKey(to=User,on_delete=models.CASCADE,related_name="soldto",null=True,blank=True)
    def __str__(self) -> str:
        return self.name