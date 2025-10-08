from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    UserViewSet, DoctorViewSet, AppointmentViewSet,
    AdmissionViewSet, BillViewSet, ChatMessageViewSet, DashboardStatsViewSet
)

router = DefaultRouter()
router.register(r'users', UserViewSet, basename='user')
router.register(r'doctors', DoctorViewSet, basename='doctor')
router.register(r'appointments', AppointmentViewSet, basename='appointment')
router.register(r'admissions', AdmissionViewSet, basename='admission')
router.register(r'bills', BillViewSet, basename='bill')
router.register(r'chat', ChatMessageViewSet, basename='chat')
router.register(r'dashboard', DashboardStatsViewSet, basename='dashboard')

urlpatterns = [
    path('', include(router.urls)),
]
