import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { doctorAPI, userAPI } from '../utils/api'
import { FaUserMd, FaHeartbeat, FaHospital, FaUsers, FaUser, FaSignInAlt, FaHome, FaTimes } from 'react-icons/fa'

export default function Landing() {
  const [doctors, setDoctors] = useState([])
  const [patients, setPatients] = useState([])
  const [showLoginOptions, setShowLoginOptions] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)
  const [showUserModal, setShowUserModal] = useState(false)

  useEffect(() => {
    fetchDoctors()
    fetchPatients()
  }, [])

  const fetchDoctors = async () => {
    try {
      const response = await doctorAPI.list()
      setDoctors(response.data.results || response.data)
    } catch (error) {
      console.error('Error fetching doctors:', error)
    }
  }

  const fetchPatients = async () => {
    try {
      const response = await userAPI.list()
      setPatients(response.data.results ? response.data.results.filter(u => u.role === 'patient') : response.data.filter(u => u.role === 'patient'))
    } catch (error) {
      console.error('Error fetching patients:', error)
    }
  }

  const handleUserClick = (user) => {
    setSelectedUser(user)
    setShowUserModal(true)
  }

  const closeUserModal = () => {
    setShowUserModal(false)
    setSelectedUser(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                <FaHospital className="h-8 w-8 text-blue-600" />
                <span className="ml-2 text-xl font-bold text-gray-800">MediCare System</span>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                <FaHome className="mr-2" /> Home
              </Link>
              <button
                onClick={() => setShowLoginOptions(!showLoginOptions)}
                className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                <FaSignInAlt className="mr-2" /> Login
              </button>
              <Link to="/signup" className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
                Sign Up
              </Link>
            </div>
          </div>
          {showLoginOptions && (
            <div className="absolute top-16 right-4 bg-white shadow-lg rounded-md p-4 w-48">
              <Link to="/login" className="flex items-center text-gray-700 hover:text-blue-600 py-2">
                <FaUser className="mr-2" /> Patient Login
              </Link>
              <Link to="/login" className="flex items-center text-gray-700 hover:text-blue-600 py-2">
                <FaUserMd className="mr-2" /> Doctor Login
              </Link>
              <Link to="/login" className="flex items-center text-gray-700 hover:text-blue-600 py-2">
                <FaUsers className="mr-2" /> Admin Login
              </Link>
            </div>
          )}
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
            <p className="text-gray-600 text-center mb-4">
              Manage appointments, view patient records, and provide quality care
            </p>
            <Link to="/login" className="block bg-blue-600 text-white text-center py-2 rounded-md hover:bg-blue-700">
              Doctor Login
            </Link>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
            <FaHeartbeat className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-center mb-3">For Patients</h3>
            <p className="text-gray-600 text-center mb-4">
              Book appointments, access medical history, and track your health
            </p>
            <Link to="/login" className="block bg-green-600 text-white text-center py-2 rounded-md hover:bg-green-700">
              Patient Login
            </Link>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
            <FaHospital className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-center mb-3">For Admins</h3>
            <p className="text-gray-600 text-center mb-4">
              Manage admissions, billing, and hospital operations efficiently
            </p>
            <Link to="/login" className="block bg-purple-600 text-white text-center py-2 rounded-md hover:bg-purple-700">
              Admin Login
            </Link>
          </div>
        </div>

        {/* Doctor List Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Doctors</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.slice(0, 6).map(doctor => (
              <div key={doctor.id} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition cursor-pointer" onClick={() => handleUserClick(doctor)}>
                <div className="flex items-center mb-4">
                  <FaUserMd className="h-10 w-10 text-blue-600 mr-3" />
                  <div>
                    <h3 className="text-lg font-semibold">Dr. {doctor.first_name} {doctor.last_name}</h3>
                    <p className="text-gray-600">{doctor.doctor_profile?.specialty}</p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm mb-2">Experience: {doctor.doctor_profile?.experience_years} years</p>
                <p className="text-gray-500 text-sm mb-4">Fee: ${doctor.doctor_profile?.consultation_fee}</p>
                <div className="text-center">
                  <span className="text-blue-600 hover:text-blue-800 text-sm font-medium">Click to view details</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Patient List Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Patients</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {patients.slice(0, 8).map(patient => (
              <div key={patient.id} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition cursor-pointer" onClick={() => handleUserClick(patient)}>
                <div className="flex items-center mb-4">
                  <FaUser className="h-8 w-8 text-green-600 mr-3" />
                  <div>
                    <h3 className="text-lg font-semibold">{patient.first_name} {patient.last_name}</h3>
                    <p className="text-gray-600">{patient.email}</p>
                  </div>
                </div>
                <p className="text-gray-500 text-sm">Phone: {patient.phone}</p>
                <div className="text-center mt-2">
                  <span className="text-green-600 hover:text-green-800 text-sm font-medium">Click to view details</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Admin Access Section */}
        <div className="mt-20 bg-gray-50 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Administrative Access</h2>
            <p className="text-xl text-gray-600 mb-8">
              Hospital administrators can manage all operations from the admin dashboard
            </p>
            <Link to="/login" className="inline-flex items-center bg-purple-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-purple-700 transition">
              <FaUsers className="mr-2" /> Access Admin Panel
            </Link>
          </div>
        </div>
      </div>

      {/* User Details Modal */}
      {showUserModal && selectedUser && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {selectedUser.role === 'doctor' ? 'Dr.' : ''} {selectedUser.first_name} {selectedUser.last_name}
                </h3>
                <button
                  onClick={closeUserModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <FaTimes className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="font-medium w-24">Email:</span>
                  <span>{selectedUser.email}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-medium w-24">Phone:</span>
                  <span>{selectedUser.phone || 'Not provided'}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-medium w-24">Role:</span>
                  <span className="capitalize">{selectedUser.role}</span>
                </div>

                {selectedUser.role === 'doctor' && selectedUser.doctor_profile && (
                  <>
                    <div className="flex items-center">
                      <span className="font-medium w-24">Specialty:</span>
                      <span>{selectedUser.doctor_profile.specialty}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-medium w-24">Experience:</span>
                      <span>{selectedUser.doctor_profile.experience_years} years</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-medium w-24">Fee:</span>
                      <span>${selectedUser.doctor_profile.consultation_fee}</span>
                    </div>
                  </>
                )}

                {selectedUser.role === 'patient' && (
                  <>
                    <div className="flex items-center">
                      <span className="font-medium w-24">Blood Group:</span>
                      <span>{selectedUser.patient_profile?.blood_group || 'Not specified'}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-medium w-24">Emergency:</span>
                      <span>{selectedUser.patient_profile?.emergency_contact || 'Not provided'}</span>
                    </div>
                  </>
                )}
              </div>

              <div className="flex justify-end space-x-2 mt-6">
                <button
                  onClick={closeUserModal}
                  className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400"
                >
                  Close
                </button>
                {selectedUser.role === 'doctor' && (
                  <Link
                    to="/login"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Book Appointment
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
