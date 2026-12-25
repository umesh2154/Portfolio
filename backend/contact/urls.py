from django.urls import path

from . import views

urlpatterns = [
    path("csrf/", views.csrf_cookie, name="csrf_cookie"),
    path("contact/", views.send_contact_email, name="send_contact_email"),
]
