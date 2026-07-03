from datetime import date, timedelta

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


class PCOSGuidance(models.Model):
    age = models.CharField(max_length=100)
    weight = models.FloatField()
    cycleRegularity = models.CharField(max_length=100)
    acne = models.CharField(max_length=100)
    hairFall = models.CharField(max_length=100)
    stressLevel = models.CharField(max_length=100)
    sleepHours = models.CharField(max_length=100)
    physicalActivity = models.CharField(max_length=100)

    def __str__(self):
        return f"PCOS - {self.age}"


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


class MenstrualTracker(models.Model):
    cycleLength = models.CharField(max_length=100)
    periodDuration = models.CharField(max_length=100)
    flowType = models.CharField(max_length=100)
    crampsLevel = models.CharField(max_length=100)
    moodChanges = models.CharField(max_length=100)
    cravings = models.CharField(max_length=100)
    fatigueLevel = models.CharField(max_length=100)
    sleepPattern = models.CharField(max_length=100)

    def __str__(self):
        return f"Cycle - {self.cycleLength}"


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


# BMI Calculation
class BMICalculator(models.Model):
    height = models.FloatField()
    weight = models.FloatField()
    bmi_result = models.FloatField(blank=True, null=True)
    category = models.CharField(max_length=100, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)


class MoodTracker(models.Model):
    mood = models.CharField(max_length=100)
    exercise = models.TextField()
    diet_tip = models.TextField()
    sleep_advice = models.TextField()
    suggestion = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.mood


class MenstrualProfile(models.Model):
    """Stores the user's cycle basics — used to predict next period."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="menstrual_profile", null=True, blank=True)
    last_period_date = models.DateField()
    cycle_length = models.PositiveIntegerField(default=28)   # average days between periods
    period_length = models.PositiveIntegerField(default=5)   # average days period lasts
    updated_at = models.DateTimeField(auto_now=True)

    @property
    def next_period_date(self):
        return self.last_period_date + timedelta(days=self.cycle_length)

    @property
    def current_cycle_day(self):
        today = date.today()
        delta = (today - self.last_period_date).days
        return (delta % self.cycle_length) + 1

    def __str__(self):
        return f"Menstrual Profile #{self.id}"


class SymptomLog(models.Model):
    """Daily/periodic symptom entries, used both for tracking and PCOS pattern-matching."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="symptom_logs", null=True, blank=True)
    date_logged = models.DateField(auto_now_add=True)

    irregular_periods = models.BooleanField(default=False)
    heavy_bleeding = models.BooleanField(default=False)
    acne = models.BooleanField(default=False)
    excess_facial_hair = models.BooleanField(default=False)
    hair_thinning = models.BooleanField(default=False)
    weight_gain = models.BooleanField(default=False)
    fatigue = models.BooleanField(default=False)
    mood_swings = models.BooleanField(default=False)
    sugar_cravings = models.BooleanField(default=False)
    difficulty_conceiving = models.BooleanField(default=False)

    notes = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"Symptom Log #{self.id} — {self.date_logged}"


class PCOSAssessment(models.Model):
    """Stores each screening attempt with score + risk band. NOT a diagnosis."""
    RISK_CHOICES = [
        ("low", "Low likelihood"),
        ("moderate", "Moderate likelihood"),
        ("high", "High likelihood"),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="pcos_assessments", null=True, blank=True)
    taken_at = models.DateTimeField(auto_now_add=True)
    score = models.PositiveIntegerField()
    risk_level = models.CharField(max_length=10, choices=RISK_CHOICES)
    answers = models.JSONField()  # stores the raw answers for reference

    def __str__(self):
        return f"Assessment #{self.id} — {self.risk_level} ({self.taken_at.date()})"