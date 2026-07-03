from unittest import result
from urllib import request


import requests
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import UserSerializer, HairReportSerializer, MealPlannerSerializer, PCOSGuidanceSerializer, MoodEnergyLogSerializer,VitaminTrackerSerializer, MenstrualTrackerSerializer, SkinCareHistorySerializer, BMICalculatorSerializer, MoodTrackerSerializer
from rest_framework.views import APIView  
from rest_framework import viewsets, status


from rest_framework import generics
from .models import MenstrualProfile, User
from .serializers import UserSerializer


class RegisterUserView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer# api/views.py





class HairReportView(APIView):

    def post(self, request):
        serializer = HairReportSerializer(data=request.data)

        if serializer.is_valid():
            saved_data = serializer.save()

            hair_score = 70

            if saved_data.water_intake >= 3:
                hair_score += 10

            if saved_data.sleep_hours >= 7:
                hair_score += 10

            if saved_data.stress_level.lower() == "low":
                hair_score += 10

            if saved_data.hair_fall_level.lower() == "high":
                hair_score -= 15

            if saved_data.scalp_type.lower() == "dandruff":
                hair_score -= 10

            hair_score = max(0, min(100, hair_score))

            if saved_data.hair_fall_level.lower() == "high":
                hair_fall_result = "Severe Hair Fall"
            elif saved_data.hair_fall_level.lower() == "medium":
                hair_fall_result = "Moderate Hair Fall"
            else:
                hair_fall_result = "Mild Hair Fall"

            if "split ends" in saved_data.damage_symptoms.lower():
                damage_result = "Moderate Hair Damage"
            elif "breakage" in saved_data.damage_symptoms.lower():
                damage_result = "Mild Hair Damage"
            else:
                damage_result = "Low Hair Damage"

            product_recommendation = {
                "shampoo": "Anti Hair Fall Shampoo",
                "oil": "Coconut + Rosemary Oil",
                "serum": "Vitamin E Hair Serum",
                "mask": "Keratin Repair Hair Mask"
            }

            if saved_data.diet_type == "Vegetarian":
                diet_plan = [
                    "Spinach",
                    "Paneer",
                    "Almonds",
                    "Milk",
                    "Lentils"
                ]
            else:
                diet_plan = [
                    "Eggs",
                    "Fish",
                    "Chicken",
                    "Yogurt",
                    "Nuts"
                ]

            return Response({
                "message": "Hair Report Generated Successfully",
                "hair_score": hair_score,
                "hair_fall_prediction": hair_fall_result,
                "damage_analysis": damage_result,
                "product_recommendation": product_recommendation,
                "diet_plan": diet_plan
            }, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# views.py
class MealPlannerView(APIView):
    def post(self, request):
        serializer = MealPlannerSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()

            return Response({
                "calories": "1800 kcal/day",
                "protein": "90g/day",
                "carbs": "200g/day",
                "fats": "55g/day",
                "recommendation": "Focus on balanced meals with more protein and fiber."
            }, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class PCOSGuidanceView(APIView):
    def post(self, request):
        serializer = PCOSGuidanceSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()

            return Response({
                "score": "78/100",
                "risk_level": "Moderate",
                "diet_plan": "Low GI foods, more fiber, less sugar",
                "exercise": "30 mins walk + strength training",
                "recommendation": "Maintain sleep cycle and reduce stress."
            }, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class MoodEnergyLogView(APIView):
    def post(self, request):
        serializer = MoodEnergyLogSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()

            return Response({
                "mood_score": "82/100",
                "energy_score": "75/100",
                "stress_analysis": "Moderate stress observed",
                "food_suggestion": "Add fruits, nuts and hydration",
                "recommendation": "Improve sleep and reduce screen time."
            }, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class VitaminTrackerView(APIView):
    def post(self, request):
        serializer = VitaminTrackerSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()

            return Response({
                "deficiency_risk": "Vitamin D & Iron",
                "priority_vitamin": "Vitamin D",
                "food_suggestions": "Milk, eggs, spinach, citrus fruits",
                "supplement_advice": "Vitamin D tablets after doctor advice",
                "recommendation": "Increase sunlight exposure."
            }, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class MenstrualTrackerView(APIView):
    def post(self, request):
        serializer = MenstrualTrackerSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()

            return Response({
                "cycle_score": "85/100",
                "hormonal_status": "Mostly Balanced",
                "food_suggestions": "Iron-rich foods, seeds, fruits",
                "supplement_suggestions": "Magnesium + Iron support",
                "recommendation": "Track cycle regularly and improve hydration."
            }, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
from .models import SkinCareHistory


class SkinCareHistoryView(APIView):

    def post(self, request):
        serializer = SkinCareHistorySerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response({
                "message": "Saved Successfully",
                "data": serializer.data
            }, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
  

from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(["POST"])
def bmi_calculator(request):
    weight = float(request.data.get("weight"))
    height = float(request.data.get("height")) / 100  # cm to meter
    age = request.data.get("age")
    goal = request.data.get("goal")

    bmi = round(weight / (height * height), 2)

    if bmi < 18.5:
        category = "Underweight"
        suggestion = "You should focus on healthy weight gain."
        diet_tip = "Add protein, milk, nuts, and healthy carbs."
        exercise = "Light strength training and stretching."

    elif bmi < 24.9:
        category = "Normal Weight"
        suggestion = "Your BMI is healthy. Maintain your lifestyle."
        diet_tip = "Balanced diet with fruits and vegetables."
        exercise = "Walking, yoga, and regular exercise."

    elif bmi < 29.9:
        category = "Overweight"
        suggestion = "Focus on weight management and daily activity."
        diet_tip = "Reduce sugar, junk food, and oily foods."
        exercise = "Cardio, walking, and home workouts."

    else:
        category = "Obese"
        suggestion = "Work on gradual weight loss with healthy habits."
        diet_tip = "Low-calorie balanced diet and proper hydration."
        exercise = "Walking, light cardio, and consistency."

    return Response({
        "bmi": bmi,
        "category": category,
        "suggestion": suggestion,
        "diet_tip": diet_tip,
        "exercise": exercise,
        "age": age,
        "goal": goal
    })



# views.py
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import MoodTracker

@api_view(["POST"])
def mood_tracker(request):
    mood = request.data.get("mood")

    # Manual AI-style suggestions for each mood
    if mood == "Happy":
        exercise = "Morning walk for 15 minutes"
        diet_tip = "Eat fruits, stay hydrated, and enjoy healthy meals"
        sleep_advice = "Maintain 7–8 hours of proper sleep"
        suggestion = "Keep spreading positivity and do what makes you smile"

    elif mood == "Sad":
        exercise = "Deep breathing for 5 minutes and light stretching"
        diet_tip = "Drink warm water and eat light healthy food"
        sleep_advice = "Take proper rest and avoid late-night stress"
        suggestion = "Talk to someone you trust and listen to calming music"

    elif mood == "Anxious":
        exercise = "Practice slow breathing and simple yoga stretches"
        diet_tip = "Avoid caffeine and drink more water"
        sleep_advice = "Sleep early and reduce screen time before bed"
        suggestion = "Try meditation and focus on one task at a time"

    elif mood == "Calm":
        exercise = "Light walking and stretching to maintain balance"
        diet_tip = "Continue healthy eating with fresh fruits and vegetables"
        sleep_advice = "Keep a regular sleep schedule"
        suggestion = "Use this peaceful time to plan your goals"

    elif mood == "Stressed":
        exercise = "5-minute meditation and shoulder relaxation exercises"
        diet_tip = "Drink water and avoid junk food"
        sleep_advice = "Take short breaks and sleep 7–8 hours"
        suggestion = "Write your thoughts down and take small breaks"

    elif mood == "Angry":
        exercise = "Walk for 10 minutes and practice deep breathing"
        diet_tip = "Drink cold water and eat something light"
        sleep_advice = "Rest properly and avoid overthinking"
        suggestion = "Pause before reacting and give yourself quiet time"

    elif mood == "Tired":
        exercise = "Simple body stretching and short fresh-air walk"
        diet_tip = "Eat energy-rich healthy foods like banana and nuts"
        sleep_advice = "Take enough rest and avoid skipping sleep"
        suggestion = "Listen to relaxing music and recharge yourself"

    elif mood == "Excited":
        exercise = "Channel your energy into dancing or quick exercise"
        diet_tip = "Stay hydrated and eat balanced meals"
        sleep_advice = "Do not skip sleep even when excited"
        suggestion = "Use your energy for something productive"

    else:
        exercise = "Take a short walk"
        diet_tip = "Drink enough water and eat healthy food"
        sleep_advice = "Maintain proper sleep"
        suggestion = "Take care of yourself"

    # Save in database
    saved = MoodTracker.objects.create(
        mood=mood,
        exercise=exercise,
        diet_tip=diet_tip,
        sleep_advice=sleep_advice,
        suggestion=suggestion
    )

    # Send response to frontend
    return Response({
        "mood": saved.mood,
        "exercise": saved.exercise,
        "diet_tip": saved.diet_tip,
        "sleep_advice": saved.sleep_advice,
        "suggestion": saved.suggestion
    })
    
    
    import requests
from rest_framework.views import APIView
from rest_framework.response import Response

class ChatbotView(APIView):

    def post(self, request):
        message = request.data.get("message")

        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": "llama3",
                "prompt": message,
                "stream": False
            }
        )

        data = response.json()

        return Response({
            "reply": data.get("response")
        })
    
    
    from rest_framework import viewsets, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import MenstrualProfile, SymptomLog, PCOSAssessment
from .serializers import (
    MenstrualProfileSerializer,
    SymptomLogSerializer,
    PCOSAssessmentSerializer,
)
 
 
class MenstrualProfileView(APIView):
    """GET the most recent profile, POST to create/update one. No login required (matches rest of app)."""
 
    def get(self, request):
        profile = MenstrualProfile.objects.last()
        if not profile:
            return Response({"detail": "No profile set yet."}, status=status.HTTP_404_NOT_FOUND)
        return Response(MenstrualProfileSerializer(profile).data)
 
    def post(self, request):
        # Always create a fresh entry — simplest approach without user accounts wired up yet
        serializer = MenstrualProfileSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
 
 
class SymptomLogViewSet(viewsets.ModelViewSet):
    """Standard CRUD for symptom logs — open access for now."""
    queryset = SymptomLog.objects.all().order_by("-date_logged")
    serializer_class = SymptomLogSerializer
 
 
# ---- PCOS / PCOD SCREENING LOGIC ----
# Each answer contributes points. This is a simple pattern-matcher,
# NOT a medical diagnosis — always frame results as "consult a doctor."
 
QUESTION_WEIGHTS = {
    "irregular_periods": 3,
    "heavy_bleeding": 1,
    "acne": 2,
    "excess_facial_hair": 3,
    "hair_thinning": 2,
    "weight_gain": 2,
    "fatigue": 1,
    "mood_swings": 1,
    "sugar_cravings": 1,
    "difficulty_conceiving": 3,
}
 
 
def calculate_risk(answers: dict):
    score = sum(QUESTION_WEIGHTS[key] for key, value in answers.items() if value and key in QUESTION_WEIGHTS)
    max_score = sum(QUESTION_WEIGHTS.values())
 
    if score <= max_score * 0.25:
        risk = "low"
    elif score <= max_score * 0.55:
        risk = "moderate"
    else:
        risk = "high"
 
    return score, risk
 
 
DIET_GUIDANCE = {
    "low": {
        "summary": "Your answers don't show strong signs linked to PCOS/PCOD patterns. Keep up balanced habits.",
        "diet": [
            "Maintain a balanced diet with whole grains, vegetables, and lean protein.",
            "Stay hydrated and keep regular meal timings.",
            "Continue regular light exercise like walking or yoga.",
        ],
    },
    "moderate": {
        "summary": "Some of your answers match symptoms commonly seen in PCOS/PCOD. This isn't a diagnosis — consider getting checked by a gynecologist.",
        "diet": [
            "Reduce refined sugar and processed carbs — opt for low glycemic-index foods.",
            "Add more fiber: leafy greens, oats, legumes.",
            "Include protein in every meal to help balance blood sugar.",
            "Aim for 30 minutes of movement most days — walking, cycling, or strength training.",
        ],
    },
    "high": {
        "summary": "Several of your answers align closely with common PCOS/PCOD symptom patterns. Please consult a gynecologist or endocrinologist for proper testing (hormone panel, ultrasound) — only a doctor can confirm a diagnosis.",
        "diet": [
            "Focus on anti-inflammatory foods: leafy greens, berries, nuts, fatty fish.",
            "Minimize sugar, refined flour, and fried foods.",
            "Prioritize consistent sleep and stress management — cortisol affects hormone balance.",
            "Strength training 2–3x/week can help improve insulin sensitivity.",
            "Track your symptoms and bring this log to your doctor's appointment.",
        ],
    },
}
 
 
class PCOSAssessmentView(APIView):
    """POST answers, get back score + risk level + diet guidance. Open access for now."""
 
    def post(self, request):
        answers = request.data.get("answers", {})
        if not answers:
            return Response({"detail": "No answers provided."}, status=status.HTTP_400_BAD_REQUEST)
 
        score, risk = calculate_risk(answers)
        guidance = DIET_GUIDANCE[risk]
 
        assessment = PCOSAssessment.objects.create(
            score=score,
            risk_level=risk,
            answers=answers,
        )
 
        return Response({
            "id": assessment.id,
            "score": score,
            "risk_level": risk,
            "summary": guidance["summary"],
            "diet_recommendations": guidance["diet"],
            "disclaimer": "This is a self-screening tool, not a medical diagnosis. Please consult a certified doctor for confirmation and treatment.",
        }, status=status.HTTP_201_CREATED)
 
    def get(self, request):
        history = PCOSAssessment.objects.all().order_by("-taken_at")
        return Response(PCOSAssessmentSerializer(history, many=True).data)

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import User


class LoginView(APIView):
    def post(self, request):
        login_id = request.data.get("loginId", "").strip()
        password = request.data.get("password", "").strip()

        if not login_id or not password:
            return Response({"detail": "Missing credentials."}, status=status.HTTP_400_BAD_REQUEST)

        # Use the most recently created matching account, in case of duplicates from testing
        user = (
            User.objects.filter(username=login_id).order_by("-id").first()
            or User.objects.filter(email=login_id).order_by("-id").first()
        )

        if not user:
            return Response({"detail": "No account found with that username/email."}, status=status.HTTP_404_NOT_FOUND)

        stored_password = (user.password or "").strip()

        if stored_password != password:
            return Response({
                "detail": "Incorrect password.",
                "debug_stored_length": len(stored_password),
                "debug_entered_length": len(password),
            }, status=status.HTTP_401_UNAUTHORIZED)

        return Response({
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "detail": "Login successful",
        }, status=status.HTTP_200_OK)