
from django.core.management.base import BaseCommand
from apartment.models import Apartment, ApartmentOverview
from faker import Faker
import random
class Command(BaseCommand):
    help = 'Generate random apartment overviews'

    def handle(self, *args, **kwargs):
        fake = Faker()
        apartments = Apartment.objects.all()
        for apartment in apartments:  # Create overview for each apartment
            overview = ApartmentOverview(
                apartment_id=apartment,
                furnishing_status=fake.word(),
                water_supply=fake.word(),
                facing=fake.word(),
                floor=f'{random.randint(1, 20)}',
                non_veg_allowed=random.choice(['Yes', 'No']),
                gated_security=random.choice(['Yes', 'No']),
            )
            overview.save()
        self.stdout.write(self.style.SUCCESS('Successfully generated random apartment overviews'))
