from django.shortcuts import render

# core/views.py
from rest_framework import viewsets
from .models import FoodItem, Order, HealthIndex,Student
from .serializers import OrderSerializer, OrderItemSerializer,HealthIndexSerializer
from rest_framework.permissions import AllowAny
from rest_framework import viewsets, filters
from .serializers import StudentSerializer, OrderSerializer, HealthIndexSerializer

class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ['id', 'name']

class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [AllowAny]

class HealthIndexViewSet(viewsets.ModelViewSet):
    queryset = HealthIndex.objects.all()
    serializer_class = HealthIndexSerializer
    permission_classes = [AllowAny]
