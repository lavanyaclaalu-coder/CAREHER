from django.contrib import admin




from .models import  HairReport, MenstrualTracker, SkinCareHistory,  MealPlanner, PCOSGuidance, MoodEnergyLog, User, VitaminTracker, BMICalculator, MoodTracker, User  
  


admin.site.register(MealPlanner)
admin.site.register(User)
admin.site.register(PCOSGuidance)
admin.site.register(MoodEnergyLog)
admin.site.register(VitaminTracker)
admin.site.register(MenstrualTracker)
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
