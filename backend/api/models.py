from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    gender = models.CharField(default="Male", max_length=30)
    credits = models.IntegerField(default=0)
    token = models.IntegerField(default=0)

    def __str__(self):
        return self.username


# class Payment(models.Model):
#     id = models.AutoField(primary_key=True)
#     user = models.ForeignKey(User, on_delete=models.CASCADE)
#     amount = models.IntegerField()
#     payment_status = models.CharField(max_length=100)
#     payment_date = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return self.user.username


# class AddApartmentPayment(models.Model):
#     payment_id = models.ForeignKey(Payment, on_delete=models.CASCADE)
#     payment_valid = models.BooleanField(default=True)

#     def __str__(self):
#         return self.payment_id.user.username
