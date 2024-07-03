# api/management/commands/generate_tenants.py

from django.core.management.base import BaseCommand
from apartment.models import Tenant
from faker import Faker

class Command(BaseCommand):
    help = 'Generate random tenants'

    def handle(self, *args, **kwargs):
        fake = Faker()
        for _ in range(10):  # Create 10 random tenants
            tenant = Tenant(tenant=fake.name())
            tenant.save()
        self.stdout.write(self.style.SUCCESS('Successfully generated random tenants'))
