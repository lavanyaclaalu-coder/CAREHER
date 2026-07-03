from rest_framework import serializers
from .models import BMICalculator, PCOSAssessment,  SkinCareHistory, SymptomLog, User, HairReport, MealPlanner, PCOSGuidance, MoodEnergyLog, VitaminTracker, MenstrualTracker, MenstrualProfile 


        # api/serializers.py
class HairReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = HairReport
        fields = "__all__"
        #api/serializers.py


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = "__all__"
      
# serializers.py

class MealPlannerSerializer(serializers.ModelSerializer):
    class Meta:
        model = MealPlanner
        fields = "__all__"


class PCOSGuidanceSerializer(serializers.ModelSerializer):
    class Meta:
        model = PCOSGuidance
        fields = "__all__"


class MoodEnergyLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = MoodEnergyLog
        fields = "__all__"


class VitaminTrackerSerializer(serializers.ModelSerializer):
    class Meta:
        model = VitaminTracker
        fields = "__all__"


class MenstrualTrackerSerializer(serializers.ModelSerializer):
    class Meta:
        model = MenstrualTracker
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
        
       
 
 
class MenstrualProfileSerializer(serializers.ModelSerializer):
    next_period_date = serializers.ReadOnlyField()
    current_cycle_day = serializers.ReadOnlyField()
 
    class Meta:
        model = MenstrualProfile
        fields = [
            "id", "last_period_date", "cycle_length", "period_length",
            "next_period_date", "current_cycle_day", "updated_at",
        ]
        read_only_fields = ["id", "updated_at"]
 
 
class SymptomLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = SymptomLog
        fields = [
            "id", "date_logged", "irregular_periods", "heavy_bleeding",
            "acne", "excess_facial_hair", "hair_thinning", "weight_gain",
            "fatigue", "mood_swings", "sugar_cravings",
            "difficulty_conceiving", "notes",
        ]
        read_only_fields = ["id", "date_logged"]
 
 
class PCOSAssessmentSerializer(serializers.ModelSerializer):
    class Meta:
        model =    PCOSAssessment
        fields = ["id", "taken_at", "score", "risk_level", "answers"]
        read_only_fields = ["id", "taken_at", "score", "risk_level"]
    