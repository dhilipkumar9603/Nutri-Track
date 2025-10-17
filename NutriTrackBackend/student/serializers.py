# core/serializers.py
from rest_framework import serializers
from .models import Student, FoodItem, Order, OrderItem, HealthIndex
from .utils import calculate_health_index

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = '__all__'

class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['food', 'quantity']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = ['id', 'student', 'created_at', 'items']

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        order = Order.objects.create(**validated_data)

        total_calories = 0
        for item_data in items_data:
            food = item_data['food']
            qty = item_data['quantity']
            OrderItem.objects.create(order=order, **item_data)
            total_calories += food.calories * qty

        student = order.student
        health_index_value = calculate_health_index(student, total_calories)

        # Save/update HealthIndex record
        HealthIndex.objects.create(student=student, index_value=health_index_value)

        return order

class HealthIndexSerializer(serializers.ModelSerializer):
    class Meta:
        model = HealthIndex
        fields = '__all__'