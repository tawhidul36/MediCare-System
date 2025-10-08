from django.contrib import admin
from .models import User, DoctorProfile, PatientProfile, Appointment, Admission, Bill, ChatMessage

# Register your models here.
admin.site.register(User)
admin.site.register(DoctorProfile)
admin.site.register(PatientProfile)
admin.site.register(Appointment)
admin.site.register(Admission)
admin.site.register(Bill)
admin.site.register(ChatMessage)
