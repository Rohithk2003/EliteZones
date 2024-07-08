from django.core.management.base import BaseCommand
from apartment.models import Country, City

class Command(BaseCommand):
    help = 'Populates the database with 10 countries and their most famous cities'

    def handle(self, *args, **kwargs):
        countries_and_cities = [
            ("United States", ["New York", "Los Angeles", "Chicago", "Houston", "San Francisco", "Miami", "Seattle", "Boston", "Las Vegas", "Washington D.C."]),
            ("Canada", ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa", "Edmonton", "Quebec City", "Winnipeg", "Halifax", "Victoria"]),
            ("United Kingdom", ["London", "Manchester", "Birmingham", "Liverpool", "Glasgow", "Edinburgh", "Bristol", "Leeds", "Sheffield", "Cardiff"]),
            ("France", ["Paris", "Marseille", "Lyon", "Toulouse", "Nice", "Bordeaux", "Nantes", "Strasbourg", "Lille", "Montpellier"]),
            ("Germany", ["Berlin", "Hamburg", "Munich", "Cologne", "Frankfurt", "Stuttgart", "Düsseldorf", "Dresden", "Leipzig", "Hannover"]),
            ("Australia", ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast", "Canberra", "Newcastle", "Hobart", "Darwin"]),
            ("Japan", ["Tokyo", "Osaka", "Kyoto", "Yokohama", "Nagoya", "Sapporo", "Fukuoka", "Kobe", "Nara", "Hiroshima"]),
            ("China", ["Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Chengdu", "Hangzhou", "Xi'an", "Chongqing", "Suzhou", "Nanjing"]),
            ("India", ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune", "Ahmedabad", "Jaipur", "Surat"]),
            ("Brazil", ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador", "Fortaleza", "Manaus", "Recife", "Curitiba", "Porto Alegre", "Belém"]),
        ]

        for country_name, city_name in countries_and_cities:
            country, created = Country.objects.get_or_create(country=country_name)
            if created:
                self.stdout.write(self.style.SUCCESS(f'Created country: {country_name}'))
            city, created = City.objects.get_or_create(country=country, city=city_name)
            if created:
                self.stdout.write(self.style.SUCCESS(f'Created city: {city_name} in country: {country_name}'))
        self.stdout.write(self.style.SUCCESS('Countries and cities have been created successfully.'))
