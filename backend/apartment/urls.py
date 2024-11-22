from django.urls import include, path
from . import views

urlpatterns = [
    path("all/", views.ApartmentCreateListView.as_view(), name="apartmentall"),
    path(
        "trending/", views.ApartmentTrendingListView.as_view(), name="apartmenttrending"
    ),
    path("all/", views.ApartmentCreateListView.as_view(), name="apartmentall"),
    path("<int:pk>/", views.ApartmentView.as_view(), name="apartmentindividual"),
    path("appointment/", views.AppointmentListCreateView.as_view(), name="appointment"),
    path("add/", views.ApartmentCreateView.as_view(), name="apartmentcreate"),
    path(
        "update/<int:id>/", views.ApartmentUpdateView.as_view(), name="apartmentupdate"
    ),
    path(
        "add/features/",
        views.ApartmentFeaturesCreateView.as_view(),
        name="apartmentfeaturesupdate",
    ),
    path(
        "update/features/<int:id>/",
        views.ApartmentFeaturesUpdateView.as_view(),
        name="apartmentfeaturesupdate",
    ),
    path(
        "update/overview/<int:id>/",
        views.ApartmentOverviewUpdateView.as_view(),
        name="apartmentoverviewupdate",
    ),
    path(
        "add/overview/",
        views.ApartmentOverviewCreateView.as_view(),
        name="apartmentfeaturesupdate",
    ),
    path("list/", views.ListApartmentsView.as_view(), name="listapartments"),
    path(
        "admin/list/",
        views.AdminListApartmentsView.as_view(),
        name="adminlistapartments",
    ),
    path(
        "delete/<int:id>/", views.ApartmentDeleteView.as_view(), name="apartmentdelete"
    ),
    path("razorpay_order", views.RazorpayPaymentView.as_view(), name="razorpay_order"),
    path(
        "razorpay_callback", views.RazorpayCallback.as_view(), name="razorpay_callback"
    ),
]
