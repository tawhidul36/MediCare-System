# Medical Management System

## Overview

A comprehensive medical management application built with Django REST Framework backend and React frontend. The system supports three user roles (doctors, patients, and admins) with dedicated dashboards for each. Key features include appointment scheduling, patient admissions, billing, and a chat messaging system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Backend Architecture

**Framework**: Django 5.0.6 with Django REST Framework
- **Authentication**: JWT-based authentication using djangorestframework-simplejwt for token generation and validation
- **API Design**: RESTful API with ViewSets and routers for resource management
- **Database**: Django ORM with SQLite (default Django database, can be switched to PostgreSQL or other databases)
- **Role-Based Access Control**: Custom permission classes (IsDoctor, IsPatient, IsAdmin) to enforce role-specific access to endpoints

**Key Design Decisions**:
- Custom User model extending AbstractUser with role-based fields (doctor/patient/admin)
- Separate profile models (DoctorProfile, PatientProfile) using OneToOne relationships with User
- Modular app structure with `api` app containing all business logic
- Media file handling with Pillow for profile images
- CORS enabled for cross-origin requests from frontend

**Security Implementation** (October 2025):
- All ViewSets enforce strict role-based permissions and queryset filtering
- UserViewSet: list/delete admin-only, users can only update their own profiles
- DoctorViewSet: create/update/delete admin-only, read access for all authenticated users
- AppointmentViewSet: update/delete admin-only, role-based queryset filtering (patients see only their appointments, doctors see their assigned appointments)
- AdmissionViewSet: create/update/delete admin-only, role-based queryset filtering
- BillViewSet: create/update/delete admin-only, role-based queryset filtering
- ChatMessageViewSet: users only see messages where they are sender or receiver
- No data leakage across roles - comprehensive privilege escalation prevention

### Frontend Architecture

**Framework**: React 19 with Vite as build tool
- **Routing**: React Router DOM v7 for client-side navigation
- **Styling**: Tailwind CSS for utility-first styling with PostCSS
- **State Management**: Local component state (no global state management library detected)
- **HTTP Client**: Axios with interceptors for automatic JWT token injection
- **Data Visualization**: Recharts library for dashboard analytics
- **Icons**: React Icons library

**Key Design Decisions**:
- Vite for fast development and optimized production builds
- Alias configuration (`@` for `/src`) for cleaner imports
- API utility layer abstracting backend communication
- Token-based authentication with localStorage persistence
- Development server configured for network access (0.0.0.0:5000)

### Data Models

**User System**:
- Base User model with role field (doctor/patient/admin)
- Common fields: username, email, phone, address, profile_image
- Extends Django's AbstractUser for authentication

**Doctor Management**:
- DoctorProfile with specialty, qualification, experience, consultation fee
- Availability status tracking
- OneToOne relationship with User

**Patient Management**:
- PatientProfile with medical history, blood group, emergency contact
- Date of birth tracking
- OneToOne relationship with User

**Core Entities** (referenced in serializers/views):
- Appointments: Links patients with doctors, includes scheduling and approval workflow
- Admissions: Hospital admission records with discharge functionality
- Bills: Financial records for services
- ChatMessages: Internal messaging system

### API Structure

**Endpoints** (via DefaultRouter):
- `/api/users/` - User management with registration and login
- `/api/doctors/` - Doctor listings and profiles
- `/api/appointments/` - Appointment CRUD with approval actions
- `/api/admissions/` - Admission management with discharge workflow
- `/api/bills/` - Billing operations
- `/api/chat/` - Messaging system
- `/api/dashboard/` - Analytics and statistics
- `/api/token/` - JWT token obtain/refresh

**Features**:
- Pagination with configurable page size (default 10, max 100)
- Django filters for querying
- Search and ordering capabilities
- Custom actions for workflow operations (approve, discharge)

## External Dependencies

### Backend Services
- **Django REST Framework**: API framework for building RESTful endpoints
- **SimpleJWT**: JWT token authentication
- **django-cors-headers**: CORS handling for frontend-backend communication
- **django-filter**: Advanced filtering for API queries
- **Pillow**: Image processing for profile pictures
- **WhiteNoise**: Static file serving for production

### Frontend Libraries
- **Axios**: HTTP client for API communication
- **React Router DOM**: Client-side routing
- **Recharts**: Chart and visualization library for dashboards
- **Tailwind CSS**: Utility-first CSS framework
- **React Icons**: Icon library

### Development Tools
- **Vite**: Frontend build tool and dev server
- **PostCSS with Autoprefixer**: CSS processing
- **Python decouple**: Environment configuration management (backend)

### Storage & Media
- Local filesystem for media uploads (profile images)
- Configured upload path: `profiles/` directory
- Static files served via WhiteNoise in production