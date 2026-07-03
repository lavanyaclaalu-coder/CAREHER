from rest_framework import serializers
from .models import BMICalculator,  SkinCareHistory, User, HairReport, MealPlanner, MoodEnergyLog, VitaminTracker


        # api/serializers.py
class HairReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = HairReport# api/serializers.py


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = "__all__"
      
# serializers.py

class MealPlannerSerializer(serializers.ModelSerializer):
    class Meta:
        model = MealPlanner
        fields = "__all__"


class MoodEnergyLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = MoodEnergyLog
        fields = "__all__"


class VitaminTrackerSerializer(serializers.ModelSerializer):
    class Meta:
        model = VitaminTracker
        fields = "__all__"


        

class SkinCareHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = SkinCareHistory
        fields = '__all__'  

from rest_framework import serializers
from .models import BMICalculator


class BMICalculatorSerializer(serializers.ModelSerializer):
    class Meta:
        model = BMICalculator
        fields = '__all__'

from rest_framework import serializers
from .models import MoodTracker

class MoodTrackerSerializer(serializers.ModelSerializer):
    class Meta:
        model = MoodTracker
        fields = '__all__'