from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    LoginView,
    RegisterUserView,
    SkinCareHistoryView,
    bmi_calculator,
    mood_tracker,
    HairReportView,
    MealPlannerView,
    MoodEnergyLogView,
    VitaminTrackerView,
    MenstrualProfileView,
    SymptomLogViewSet,
    PCOSAssessmentView,
)

router = DefaultRouter()
router.register(r"symptoms", SymptomLogViewSet, basename="symptoms")

urlpatterns = [
    path("register/", RegisterUserView.as_view(), name="register"),
    path("login/", LoginView.as_view(), name="login"),
    path("hairreport/", HairReportView.as_view(), name="hairreport"),
    path("meal-planner/", MealPlannerView.as_view()),
    path("mood-energy/", MoodEnergyLogView.as_view()),
    path("vitamin-tracker/", VitaminTrackerView.as_view()),
    path("skincare-history/", SkinCareHistoryView.as_view()),
    path("bmi/", bmi_calculator, name="bmi"),
    path("mood/", mood_tracker, name="mood"),
    path("menstrual-profile/", MenstrualProfileView.as_view(), name="menstrual-profile"),
    path("pcos-assessment/", PCOSAssessmentView.as_view(), name="pcos-assessment"),

    path("", include(router.urls)),
]