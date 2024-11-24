from django.urls import include, path
from rest_framework import routers
from rest_framework_simplejwt.views import (
    TokenRefreshView,
    TokenVerifyView,
)
from api import views
from api.views import *

urlpatterns = [
    path("token/", ExampleTokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("token/verify/", TokenVerifyView.as_view(), name="token_verify"),
    path("auth/register/", RegisterView.as_view(), name="auth_register"),
    path("update/credits/<int:id>/", UpdateCredits.as_view(), name="update_credits"),
    path("validity/<int:id>/", views.TokenPlanView.as_view(), name="tokenplan"),
    path(
        "send-verification-email/",
        SendVerificationEmail.as_view(),
        name="send_verification_email",
    ),
    path("verify-email/", VerifyEmail.as_view(), name="verify_email"),
    # path("payment/", views.PaymentView.as_view(), name="payment"),
    # path("token-add-apartment/", views.TokenView.as_view(), name="token"),
]
