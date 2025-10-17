
from django.db import models

class Student(models.Model):
    student_id = models.CharField(max_length=50, unique=True)
    name = models.CharField(max_length=200)
    gender= models.CharField(max_length=10)
    height_cm = models.FloatField(null=True, blank=True)
    weight_kg = models.FloatField(null=True, blank=True)
    bmi=models.FloatField(null=True, blank=True)
    def save(self, *args, **kwargs):
        if self.height and self.weight:
            height_m = self.height / 100  # convert cm to meters
            self.bmi = self.weight / (height_m ** 2)
        super().save(*args, **kwargs)
    def __str__(self):
        return self.name

class FoodItem(models.Model):
    name = models.CharField(max_length=200)
    calories = models.FloatField(default=0)
    protein_g = models.FloatField(default=0)
    carbs_g = models.FloatField(default=0)
    fats_g = models.FloatField(default=0)

    def __str__(self):
        return self.name

class Order(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order #{self.id} - {self.student.name}"

class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    food = models.ForeignKey(FoodItem, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)

    def get_total_calories(self):
        return self.food.calories * self.quantity

class HealthIndex(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE)
    date = models.DateField(auto_now_add=True)
    index_value = models.FloatField(default=100.0)
    notes = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.student.name} - {self.index_value}"
