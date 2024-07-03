
from django.core.management.base import BaseCommand
from apartment.models import Apartment, Amnety

class Command(BaseCommand):
    help = 'Add an amenity to an apartment'

    def add_arguments(self, parser):
        parser.add_argument('apartment_id', type=int, help='ID of the apartment')
        parser.add_argument('amenity_id', type=int, help='ID of the amenity')

    def handle(self, *args, **kwargs):
        apartment_id = kwargs['apartment_id']
        amenity_id = kwargs['amenity_id']

        try:
            apartment = Apartment.objects.get(id=apartment_id)
            amenity = Amnety.objects.get(id=amenity_id)
            apartment.amenities.add(amenity)
            self.stdout.write(self.style.SUCCESS(f'Successfully added amenity to apartment {apartment.name}'))
        except Apartment.DoesNotExist:
            self.stdout.write(self.style.ERROR('Apartment does not exist'))
        except Amnety.DoesNotExist:
            self.stdout.write(self.style.ERROR('Amenity does not exist'))
