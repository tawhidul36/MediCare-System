import { Link } from 'react-router-dom'
import { FaUserMd, FaHeartbeat, FaHospital } from 'react-icons/fa'

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <FaHospital className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-800">MediCare System</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                Login
              </Link>
              <Link to="/signup" className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to MediCare System
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            Comprehensive healthcare management for patients, doctors, and administrators
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
            <FaUserMd className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-center mb-3">For Doctors</h3>
            <p className="text-gray-600 text-center">
              Manage appointments, view patient records, and provide quality care
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
            <FaHeartbeat className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-center mb-3">For Patients</h3>
            <p className="text-gray-600 text-center">
              Book appointments, access medical history, and track your health
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
            <FaHospital className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-center mb-3">For Admins</h3>
            <p className="text-gray-600 text-center">
              Manage admissions, billing, and hospital operations efficiently
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
