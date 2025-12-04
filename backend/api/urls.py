from django.urls import path
from .views import save_appointment, save_chat

urlpatterns = [
    path('appointment/', save_appointment),
    path('chat/', save_chat),
]