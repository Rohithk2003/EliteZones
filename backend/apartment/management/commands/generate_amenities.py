# api/management/commands/generate_amenities.py

from django.core.management.base import BaseCommand
from apartment.models import Amnety
from faker import Faker

class Command(BaseCommand):
    help = 'Generate random amenities'

    def handle(self, *args, **kwargs):
        fake = Faker()
        for _ in range(10):  # Create 10 random amenities
            amenity = Amnety(amnety=fake.word())
            amenity.save()
        self.stdout.write(self.style.SUCCESS('Successfully generated random amenities'))
