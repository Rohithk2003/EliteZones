# api/management/commands/generate_apartment_features.py

from django.core.management.base import BaseCommand
from apartment.models import Apartment, ApartmentFeatures, Possession, Tenant
from faker import Faker
import random

class Command(BaseCommand):
    help = 'Generate random apartment features'

    def handle(self, *args, **kwargs):
        fake = Faker()
        apartments = Apartment.objects.all()
        possessions = Possession.objects.all()
        tenants = Tenant.objects.all()
        for apartment in apartments:  # Create features for each apartment
            feature = ApartmentFeatures(
                apartment_id=apartment,
                age_of_building=f'{random.randint(1, 50)} years',
                balcony=random.randint(0, 2),
                parking=fake.word(),
                possession=random.choice(possessions),
                preferred_tenant=random.choice(tenants),
                property_type=fake.word(),
            )
            feature.save()
        self.stdout.write(self.style.SUCCESS('Successfully generated random apartment features'))
