from django.urls import path
from .views import RegisterUserView, SkinCareHistoryView, bmi_calculator, mood_tracker, HairReportView,  MealPlannerView, MoodEnergyLogView, VitaminTrackerView,  SkinCareHistoryView
 

    
urlpatterns = [
    path("register/", RegisterUserView.as_view(), name="register"),
    path('hair-report/', HairReportView.as_view(), name='hair_report'),
    path("meal-planner/", MealPlannerView.as_view()),
    path("mood-energy/", MoodEnergyLogView.as_view()),
    path("vitamin-tracker/", VitaminTrackerView.as_view()),
    path("skincare-history/", SkinCareHistoryView.as_view()),
    path("bmi/", bmi_calculator, name="bmi"),
    path("mood/", mood_tracker, name="mood"),
    
]