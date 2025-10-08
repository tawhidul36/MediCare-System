# Medical Management System - Setup Instructions

## Overview
A comprehensive medical management application with Django REST Framework backend and React frontend, featuring doctor, patient, and admin dashboards.

## Prerequisites
- Python 3.11+
- Node.js 20+
- pip (Python package manager)
- npm (Node package manager)

## Backend Setup

### 1. Navigate to backend directory
```bash
cd backend
```

### 2. Create and activate virtual environment
```bash
# On Windows
python -m venv venv
venv\Scripts\activate

# On macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Python dependencies
```bash
pip install -r requirements.txt
```

### 4. Run database migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Create a superuser (admin)
```bash
python manage.py createsuperuser
```

### 6. Start the backend server
```bash
python manage.py runserver 0.0.0.0:8000
```

Backend will be running at: http://localhost:8000

## Frontend Setup

### 1. Navigate to frontend directory (in a new terminal)
```bash
cd frontend
```

### 2. Install Node dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

Frontend will be running at: http://localhost:5000

## Features

### User Roles
1. **Patient**
   - Browse doctors by specialty
   - Book appointments
   - View medical records and bills
   - Access chat interface

2. **Doctor**
   - View appointments
   - Access patient lists
   - Manage medical records

3. **Admin**
   - Patient admission and discharge
   - Billing management
   - Appointment approval
   - View statistics with charts
   - Manage all system data

### Technology Stack

**Backend:**
- Django 5.0.6
- Django REST Framework
- JWT Authentication
- CORS enabled
- Pagination and filtering
- Logging configured
- SQLite database (can be changed to PostgreSQL)

**Frontend:**
- React 18+
- Vite
- React Router DOM
- Tailwind CSS
- Recharts (for data visualization)
- Axios (for API calls)
- React Icons

## API Endpoints

### Authentication
- POST `/api/users/register/` - Register new user
- POST `/api/users/login/` - Login
- GET `/api/users/me/` - Get current user

### Doctors
- GET `/api/doctors/` - List all doctors
- Supports filtering by specialty

### Appointments
- GET `/api/appointments/` - List appointments
- POST `/api/appointments/` - Create appointment
- POST `/api/appointments/{id}/approve/` - Approve appointment (Admin only)

### Admissions
- GET `/api/admissions/` - List admissions
- POST `/api/admissions/` - Create admission
- POST `/api/admissions/{id}/discharge/` - Discharge patient (Admin only)

### Bills
- GET `/api/bills/` - List bills
- POST `/api/bills/` - Create bill

### Dashboard
- GET `/api/dashboard/stats/` - Get dashboard statistics

### Chat
- GET `/api/chat/` - List messages
- POST `/api/chat/` - Send message

## Default Ports
- Backend: 8000
- Frontend: 5000

## Production Deployment
For production, make sure to:
1. Set `DEBUG = False` in Django settings
2. Configure proper database (PostgreSQL recommended)
3. Set up proper CORS origins
4. Use environment variables for secrets
5. Build frontend with `npm run build`
6. Configure proper web server (Gunicorn for Django, Nginx for static files)

## Troubleshooting
- If port 5000 or 8000 is already in use, change the ports in the respective configuration files
- Make sure both backend and frontend are running simultaneously
- Check console logs for any errors
- Ensure all dependencies are properly installed
