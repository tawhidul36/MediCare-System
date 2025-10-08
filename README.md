# MediConnect Pro

A comprehensive medical management system built with React frontend and Django REST API backend.

## Features

- **User Management**: Admin, Doctor, and Patient roles
- **Appointment Scheduling**: Book and manage appointments
- **Patient Admissions**: Hospital admission management
- **Billing System**: Generate and manage bills
- **Dashboard Analytics**: Real-time statistics and charts
- **Chat Interface**: Communication between users

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- Recharts for data visualization
- Axios for API calls

### Backend
- Django 4.x
- Django REST Framework
- PostgreSQL (recommended) or SQLite
- JWT Authentication

## Installation

### Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- Git

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run migrations:
   ```bash
   python manage.py migrate
   ```

5. Create a superuser:
   ```bash
   python manage.py createsuperuser
   ```

6. Start the development server:
   ```bash
   python manage.py runserver
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

1. Access the application at `http://localhost:5173` (frontend)
2. Backend API is available at `http://localhost:8000`
3. Login with admin credentials to access the admin dashboard
4. Register as a patient or doctor to access respective dashboards

## API Documentation

The API endpoints are documented using Django REST Framework's built-in browsable API. Access it at `http://localhost:8000/api/` when the backend is running.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.