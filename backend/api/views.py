from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Appointment, ChatMessage
from .serializers import AppointmentSerializer, ChatMessageSerializer


@api_view(['POST'])
def save_appointment(request):
    serializer = AppointmentSerializer(data=request.data)
    if serializer.is_valid():
         serializer.save()
         return Response({"message": "Appointment Saved Successfully!"})
    return Response(serializer.errors, status=400)


@api_view(['POST'])
def save_chat(request):
    serializer = ChatMessageSerializer(data=request.data)
    if serializer.is_valid():
         serializer.save()
         return Response({"message": "Chat Saved Successfully!"})
    return Response(serializer.errors, status=400)