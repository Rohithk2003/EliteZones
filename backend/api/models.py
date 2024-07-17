from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    is_payment_completed = models.BooleanField(default=False)
    gender = models.CharField(default="Male",max_length=30)
    credits = models.IntegerField(default=0)
    def __str__(self):
        return self.username
