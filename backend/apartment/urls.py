from django.urls import include, path
from . import views

urlpatterns = [
    path("all/", views.ApartmentCreateListView.as_view(), name="apartmentall")
]
