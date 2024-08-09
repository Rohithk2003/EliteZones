# api/management/commands/generate_apartments.py

from django.core.management.base import BaseCommand
from apartment.models import Apartment, User
from faker import Faker
import random


class Command(BaseCommand):
    help = 'Generate random apartments'

    def handle(self, *args, **kwargs):
        fake = Faker()
        users = User.objects.all()
        for _ in range(10):  # Create 10 random apartments
            apartment = Apartment(
                name=fake.company(),
                cost=fake.random_number(digits=6),
                location=fake.address(),
                no_of_bedrooms=random.randint(1, 5),
                no_of_toilets=random.randint(1, 3),
                square_feet=fake.random_number(digits=4),
                owner=random.choice(users) if users else None,
                sold_to=random.choice(users) if users else None,
            )
            apartment.save()
        self.stdout.write(self.style.SUCCESS(
            'Successfully generated random apartments'))
