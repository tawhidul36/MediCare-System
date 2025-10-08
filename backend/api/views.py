from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from rest_framework.pagination import PageNumberPagination
from .models import User, DoctorProfile, PatientProfile, Appointment, Admission, Bill, ChatMessage
from .serializers import (
    UserSerializer, DoctorProfileSerializer, PatientProfileSerializer,
    AppointmentSerializer, AdmissionSerializer, BillSerializer,
    ChatMessageSerializer, DoctorListSerializer
)
import logging

logger = logging.getLogger(__name__)

class StandardResultsSetPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 100

class IsDoctor(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'doctor'

class IsPatient(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'patient'

class IsAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'admin'

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    pagination_class = StandardResultsSetPagination
    
    def get_permissions(self):
        if self.action in ['create', 'login']:
            return [AllowAny()]
        return [IsAuthenticated()]
    
    @action(detail=False, methods=['post'], permission_classes=[AllowAny])
    def register(self, request):
        try:
            serializer = self.get_serializer(data=request.data)
            if serializer.is_valid():
                user = serializer.save()
                
                if user.role == 'doctor':
                    DoctorProfile.objects.create(
                        user=user,
                        specialty=request.data.get('specialty', 'general'),
                        qualification=request.data.get('qualification', ''),
                        experience_years=request.data.get('experience_years', 0),
                        consultation_fee=request.data.get('consultation_fee', 0)
                    )
                elif user.role == 'patient':
                    PatientProfile.objects.create(
                        user=user,
                        date_of_birth=request.data.get('date_of_birth'),
                        blood_group=request.data.get('blood_group', ''),
                        emergency_contact=request.data.get('emergency_contact', '')
                    )
                
                refresh = RefreshToken.for_user(user)
                logger.info(f"New user registered: {user.username}")
                
                return Response({
                    'user': serializer.data,
                    'refresh': str(refresh),
                    'access': str(refresh.access_token),
                }, status=status.HTTP_201_CREATED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            logger.error(f"Registration error: {str(e)}")
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    @action(detail=False, methods=['post'], permission_classes=[AllowAny])
    def login(self, request):
        try:
            username = request.data.get('username')
            password = request.data.get('password')
            
            user = authenticate(username=username, password=password)
            if user:
                refresh = RefreshToken.for_user(user)
                serializer = self.get_serializer(user)
                logger.info(f"User logged in: {user.username}")
                
                return Response({
                    'user': serializer.data,
                    'refresh': str(refresh),
                    'access': str(refresh.access_token),
                })
            return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
        except Exception as e:
            logger.error(f"Login error: {str(e)}")
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def me(self, request):
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)

class DoctorViewSet(viewsets.ModelViewSet):
    queryset = User.objects.filter(role='doctor')
    serializer_class = DoctorListSerializer
    pagination_class = StandardResultsSetPagination
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['doctor_profile__specialty', 'doctor_profile__available']
    search_fields = ['first_name', 'last_name', 'doctor_profile__specialty']
    ordering_fields = ['first_name', 'doctor_profile__consultation_fee']
    permission_classes = [IsAuthenticated]

class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    pagination_class = StandardResultsSetPagination
    filter_backends = [DjangoFilterBackend, OrderingFilter]
    filterset_fields = ['status', 'doctor', 'patient']
    ordering_fields = ['date', 'created_at']
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        if user.role == 'patient':
            return Appointment.objects.filter(patient=user)
        elif user.role == 'doctor':
            return Appointment.objects.filter(doctor=user)
        return Appointment.objects.all()
    
    @action(detail=True, methods=['post'], permission_classes=[IsAdmin])
    def approve(self, request, pk=None):
        try:
            appointment = self.get_object()
            appointment.status = 'approved'
            appointment.save()
            logger.info(f"Appointment {pk} approved by {request.user.username}")
            return Response({'status': 'approved'})
        except Exception as e:
            logger.error(f"Appointment approval error: {str(e)}")
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class AdmissionViewSet(viewsets.ModelViewSet):
    queryset = Admission.objects.all()
    serializer_class = AdmissionSerializer
    pagination_class = StandardResultsSetPagination
    filter_backends = [DjangoFilterBackend, OrderingFilter]
    filterset_fields = ['status', 'patient', 'doctor']
    ordering_fields = ['admission_date', 'created_at']
    permission_classes = [IsAuthenticated]
    
    @action(detail=True, methods=['post'], permission_classes=[IsAdmin])
    def discharge(self, request, pk=None):
        try:
            admission = self.get_object()
            admission.status = 'discharged'
            admission.discharge_date = request.data.get('discharge_date')
            admission.save()
            logger.info(f"Patient {admission.patient.username} discharged by {request.user.username}")
            return Response({'status': 'discharged'})
        except Exception as e:
            logger.error(f"Discharge error: {str(e)}")
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class BillViewSet(viewsets.ModelViewSet):
    queryset = Bill.objects.all()
    serializer_class = BillSerializer
    pagination_class = StandardResultsSetPagination
    filter_backends = [DjangoFilterBackend, OrderingFilter]
    filterset_fields = ['status', 'patient']
    ordering_fields = ['created_at', 'amount']
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        if user.role == 'patient':
            return Bill.objects.filter(patient=user)
        return Bill.objects.all()

class ChatMessageViewSet(viewsets.ModelViewSet):
    queryset = ChatMessage.objects.all()
    serializer_class = ChatMessageSerializer
    pagination_class = StandardResultsSetPagination
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        user = self.request.user
        return ChatMessage.objects.filter(sender=user) | ChatMessage.objects.filter(receiver=user)

class DashboardStatsViewSet(viewsets.ViewSet):
    permission_classes = [IsAuthenticated]
    
    @action(detail=False, methods=['get'])
    def stats(self, request):
        user = request.user
        
        if user.role == 'admin':
            stats = {
                'total_patients': User.objects.filter(role='patient').count(),
                'total_doctors': User.objects.filter(role='doctor').count(),
                'total_appointments': Appointment.objects.count(),
                'pending_appointments': Appointment.objects.filter(status='pending').count(),
                'total_admissions': Admission.objects.filter(status='admitted').count(),
                'total_bills': Bill.objects.count(),
                'pending_bills': Bill.objects.filter(status='pending').count(),
            }
        elif user.role == 'doctor':
            stats = {
                'total_appointments': Appointment.objects.filter(doctor=user).count(),
                'pending_appointments': Appointment.objects.filter(doctor=user, status='pending').count(),
                'total_patients': Appointment.objects.filter(doctor=user).values('patient').distinct().count(),
            }
        else:
            stats = {
                'total_appointments': Appointment.objects.filter(patient=user).count(),
                'upcoming_appointments': Appointment.objects.filter(patient=user, status='approved').count(),
                'total_bills': Bill.objects.filter(patient=user).count(),
                'pending_bills': Bill.objects.filter(patient=user, status='pending').count(),
            }
        
        return Response(stats)
