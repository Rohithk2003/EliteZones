from django.core.management.base import BaseCommand
from apartment.models import Apartment
from api.models import User


class Command(BaseCommand):
    help = 'Manage apartments: list and create'

    def add_arguments(self, parser):
        parser.add_argument(
            '--create',
            action='store_true',
            help='Create a new apartment with sold_to username "rohithk"'
        )

    def handle(self, *args, **kwargs):
        if kwargs['create']:
            self.create_apartment()
        else:
            self.list_apartments()

    def list_apartments(self):
        apartments = Apartment.objects.all()
        if apartments.exists():
            for apt in apartments:
                self.stdout.write(self.style.SUCCESS(
                    f'Name: {apt.name}\n'
                    f'Cost: {apt.cost}\n'
                    f'Location: {apt.location}\n'
                    f'No of Bedrooms: {apt.no_of_bedrooms}\n'
                    f'No of Toilets: {apt.no_of_toilets}\n'
                    f'Square Feet: {apt.square_feet}\n'
                    f'Sold To: {apt.sold_to.username if apt.sold_to else "None"}\n'
                    '-------------------------'
                ))
        else:
            self.stdout.write(self.style.WARNING('No apartments found'))

    def create_apartment(self):
        try:
            user = User.objects.get(username='rohithk')
            apartment = Apartment.objects.create(
                name='Sample Apartment',
                cost='1000',
                location='Sample Location',
                no_of_bedrooms=2,
                no_of_toilets=2,
                square_feet=800,
                sold_to=user
            )
            apartment.save()
            self.stdout.write(self.style.SUCCESS(f'Apartment "{apartment.name}" created successfully'))
        except User.DoesNotExist:
            self.stdout.write(self.style.ERROR('User with username "rohithk" does not exist'))
