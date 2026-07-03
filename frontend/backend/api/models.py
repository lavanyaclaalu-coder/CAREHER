
from django.db import models


class User(models.Model):
    username = models.CharField(max_length=100)
    email = models.EmailField()
    password = models.CharField(max_length=100)
    mobile = models.CharField(max_length=15)

    def __str__(self):
        return self.username

class HairReport(models.Model):
    hair_type = models.CharField(max_length=100)
    scalp_type = models.CharField(max_length=100)
    hair_fall_level = models.CharField(max_length=100)
    damage_symptoms = models.CharField(max_length=200)
    stress_level = models.CharField(max_length=100)
    water_intake = models.IntegerField()
    sleep_hours = models.IntegerField()
    diet_type = models.CharField(max_length=100)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.hair_type} - {self.scalp_type}"
    
    from django.db import models

class NutritionReport(models.Model):
    GOAL_CHOICES = [
        ('Weight Loss', 'Weight Loss'),
        ('Weight Gain', 'Weight Gain'),
        ('Maintain Weight', 'Maintain Weight'),
    ]

    FOOD_CHOICES = [
        ('Veg', 'Veg'),
        ('Non-Veg', 'Non-Veg'),
    ]

    name = models.CharField(max_length=100)
    age = models.IntegerField()
    height = models.FloatField()
    weight = models.FloatField()
    gender = models.CharField(max_length=20)
    activity_level = models.CharField(max_length=50)
    goal = models.CharField(max_length=50, choices=GOAL_CHOICES)
    food_preference = models.CharField(max_length=20, choices=FOOD_CHOICES)
    medical_condition = models.CharField(max_length=100, blank=True, null=True)
    symptoms = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
    
    # models.py

from django.db import models


class MealPlanner(models.Model):
    age = models.CharField(max_length=100)
    weight = models.FloatField()
    height = models.FloatField()
    goal = models.CharField(max_length=100)
    dietType = models.CharField(max_length=100)
    allergies = models.CharField(max_length=255, blank=True, null=True)
    waterIntake = models.CharField(max_length=100)
    mealsPerDay = models.CharField(max_length=100)

    def __str__(self):
        return f"Meal Planner - {self.goal}"




class MoodEnergyLog(models.Model):
    moodLevel = models.CharField(max_length=100)
    energyLevel = models.CharField(max_length=100)
    sleepQuality = models.CharField(max_length=100)
    breakfastTaken = models.CharField(max_length=100)
    stressLevel = models.CharField(max_length=100)
    waterIntake = models.CharField(max_length=100)
    exerciseDone = models.CharField(max_length=100)
    screenTime = models.CharField(max_length=100)

    def __str__(self):
        return f"Mood - {self.moodLevel}"


class VitaminTracker(models.Model):
    sunlightExposure = models.CharField(max_length=100)
    dairyIntake = models.CharField(max_length=100)
    fruitsIntake = models.CharField(max_length=100)
    leafyVeggies = models.CharField(max_length=100)
    tirednessLevel = models.CharField(max_length=100)
    hairFall = models.CharField(max_length=100)
    immunityLevel = models.CharField(max_length=100)
    supplementUsage = models.CharField(max_length=100)

    def __str__(self):
        return f"Vitamin - {self.immunityLevel}"


    

class SkinCareHistory(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    category = models.CharField(max_length=100)
    skin_problem = models.CharField(max_length=200)
    symptoms = models.TextField(blank=True, null=True)
    morning_routine = models.TextField(blank=True, null=True)
    night_routine = models.TextField(blank=True, null=True)
    home_remedies = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.skin_problem
    
from django.db import models


# BMI Calculation
class BMICalculator(models.Model):
    height = models.FloatField()
    weight = models.FloatField()
    bmi_result = models.FloatField(blank=True, null=True)
    category = models.CharField(max_length=100, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

from django.db import models

class MoodTracker(models.Model):
    mood = models.CharField(max_length=100)
    exercise = models.TextField()
    diet_tip = models.TextField()
    sleep_advice = models.TextField()
    suggestion = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.mood