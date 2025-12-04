from django.contrib import admin
from .models import Appointment, ChatMessage

admin.site.register(Appointment)
admin.site.register(ChatMessage)