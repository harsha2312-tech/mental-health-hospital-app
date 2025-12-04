from django.db import models

class Appointment(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(blank=True, null=True)
    doctor = models.CharField(max_length=100)
    date = models.DateField()
    message = models.TextField()

    def _str_(self):
        return self.name

class ChatMessage(models.Model):
    user_message = models.TextField()
    bot_reply = models.TextField()
    time = models.DateTimeField(auto_now_add=True)

    def _str_(self):
        return self.user_message[:30]
