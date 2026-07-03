from django.contrib import admin




from .models import  HairReport, MenstrualProfile, PCOSAssessment, SkinCareHistory,  MealPlanner,  MoodEnergyLog, SymptomLog, User, VitaminTracker, BMICalculator, MoodTracker, User  
  


admin.site.register(MealPlanner)
admin.site.register(User)
admin.site.register(MoodEnergyLog)
admin.site.register(VitaminTracker)
admin.site.register(SkinCareHistory)
admin.site.register(BMICalculator)
admin.site.register(MoodTracker) 



@admin.register(HairReport)
class HairReportAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'hair_type',
        'scalp_type',
        'hair_fall_level',
        'stress_level',
        'diet_type',
       
    )

    search_fields = (
        'hair_type',
        'scalp_type',
        'diet_type'
    )

    list_filter = (
        'hair_type',
        'scalp_type',
        'diet_type'
    )
    
@admin.register(MenstrualProfile)
class MenstrualProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "last_period_date", "cycle_length", "next_period_date")
 
 
@admin.register(SymptomLog)
class SymptomLogAdmin(admin.ModelAdmin):
    list_display = ("user", "date_logged", "irregular_periods", "acne", "fatigue")
 
 
@admin.register(    PCOSAssessment)
class PCOSAssessmentAdmin(admin.ModelAdmin):
    list_display = ("user", "taken_at", "score", "risk_level")
 