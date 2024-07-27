from django.urls import include, path
from . import views

urlpatterns = [
    path("all/", views.ApartmentCreateListView.as_view(), name="apartmentall"),    path("all/", views.ApartmentCreateListView.as_view(), name="apartmentall"),
    path("trending/", views.ApartmentTrendingListView.as_view(), name="apartmenttrending"),    path("all/", views.ApartmentCreateListView.as_view(), name="apartmentall"),
    path("<int:pk>/",views.ApartmentView.as_view(),name="apartmentindividual"),
    path("appointment/",views.AppointmentListCreateView.as_view(),name="appointment")
]
