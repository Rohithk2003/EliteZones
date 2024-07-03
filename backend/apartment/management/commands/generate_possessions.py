# api/management/commands/generate_possessions.py

from django.core.management.base import BaseCommand
from apartment.models import Possession
from faker import Faker

class Command(BaseCommand):
    help = 'Generate random possessions'

    def handle(self, *args, **kwargs):
        fake = Faker()
        for _ in range(10):  # Create 10 random possessions
            possession = Possession(possession=fake.word())
            possession.save()
        self.stdout.write(self.style.SUCCESS('Successfully generated random possessions'))
