import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { doctorAPI, appointmentAPI, dashboardAPI, billAPI, admissionAPI } from '../utils/api'
import { FaUserMd, FaCalendar, FaComments, FaSignOutAlt, FaPlus, FaHome } from 'react-icons/fa'

export default function PatientDashboard({ user, setUser }) {
  const [doctors, setDoctors] = useState([])
  const [appointments, setAppointments] = useState([])
  const [bills, setBills] = useState([])
  const [admissions, setAdmissions] = useState([])
  const [stats, setStats] = useState({})
  const [selectedSpecialty, setSelectedSpecialty] = useState('')
  const [showAppointmentModal, setShowAppointmentModal] = useState(false)
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [appointmentForm, setAppointmentForm] = useState({
    date: '',
    time: '',
    reason: ''
  })
  const navigate = useNavigate()

  useEffect(() => {
    fetchDoctors()
    fetchAppointments()
    fetchStats()
    fetchBills()
    fetchAdmissions()
  }, [selectedSpecialty])

  const fetchDoctors = async () => {
    try {
      const params = selectedSpecialty ? { doctor_profile__specialty: selectedSpecialty } : {}
      const response = await doctorAPI.list(params)
      setDoctors(response.data.results || response.data)
    } catch (error) {
      console.error('Error fetching doctors:', error)
    }
  }

  const fetchAppointments = async () => {
    try {
      const response = await appointmentAPI.list()
      setAppointments(response.data.results || response.data)
    } catch (error) {
      console.error('Error fetching appointments:', error)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await dashboardAPI.getStats()
      setStats(response.data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const fetchBills = async () => {
    try {
      const response = await billAPI.list()
      setBills(response.data.results || response.data)
    } catch (error) {
      console.error('Error fetching bills:', error)
    }
  }

  const fetchAdmissions = async () => {
    try {
      const response = await admissionAPI.list()
      setAdmissions(response.data.results || response.data)
    } catch (error) {
      console.error('Error fetching admissions:', error)
    }
  }

  const handleLogout = () => {
    localStorage.clear()
    setUser(null)
    navigate('/')
  }

  const openAppointmentModal = (doctor) => {
    setSelectedDoctor(doctor)
    setAppointmentForm({
      date: '',
      time: '',
      reason: ''
    })
    setShowAppointmentModal(true)
  }

  const handleAppointmentSubmit = async (e) => {
    e.preventDefault()
    try {
      const appointmentData = {
        patient: user.id,
        doctor: selectedDoctor.id,
        date: appointmentForm.date,
        time: appointmentForm.time,
        reason: appointmentForm.reason,
      }

      await appointmentAPI.create(appointmentData)
      setShowAppointmentModal(false)
      fetchAppointments()
      fetchStats()
    } catch (error) {
      console.error('Error booking appointment:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center text-gray-700 hover:text-blue-600 mr-6">
                <FaHome className="mr-2" /> Home
              </Link>
              <h1 className="text-xl font-bold text-gray-800">Patient Dashboard</h1>
            </div>
            <div className="flex items-center">
              <span className="mr-4 text-gray-700">Welcome, {user?.first_name}</span>
              <button onClick={handleLogout} className="flex items-center text-gray-700 hover:text-red-600">
                <FaSignOutAlt className="mr-2" /> Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Appointments</p>
                <p className="text-3xl font-bold">{stats.total_appointments || 0}</p>
              </div>
              <FaCalendar className="text-blue-500 text-3xl" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Upcoming</p>
                <p className="text-3xl font-bold">{stats.upcoming_appointments || 0}</p>
              </div>
              <FaUserMd className="text-green-500 text-3xl" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Pending Bills</p>
                <p className="text-3xl font-bold">{stats.pending_bills || 0}</p>
              </div>
              <FaComments className="text-purple-500 text-3xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Find a Doctor</h2>
          <select
            className="w-full md:w-1/3 px-3 py-2 border border-gray-300 rounded-md mb-4"
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
          >
            <option value="">All Specialties</option>
            <option value="cardiology">Cardiology</option>
            <option value="dermatology">Dermatology</option>
            <option value="neurology">Neurology</option>
            <option value="orthopedics">Orthopedics</option>
            <option value="pediatrics">Pediatrics</option>
            <option value="general">General Medicine</option>
          </select>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {doctors.map(doctor => (
              <div key={doctor.id} className="border border-gray-200 p-4 rounded-lg">
                <h3 className="font-semibold text-lg">Dr. {doctor.first_name} {doctor.last_name}</h3>
                <p className="text-gray-600">{doctor.doctor_profile?.specialty}</p>
                <p className="text-gray-500 text-sm">{doctor.email}</p>
                <button onClick={() => openAppointmentModal(doctor)} className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
                  Book Appointment
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-4">My Appointments</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doctor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {appointments.map(appointment => (
                  <tr key={appointment.id}>
                    <td className="px-6 py-4">{appointment.doctor_name}</td>
                    <td className="px-6 py-4">{appointment.date}</td>
                    <td className="px-6 py-4">{appointment.time}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        appointment.status === 'approved' ? 'bg-green-100 text-green-800' :
                        appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {appointment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">My Bills</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {bills.slice(0, 5).map(bill => (
                    <tr key={bill.id}>
                      <td className="px-4 py-2 text-sm">${bill.amount}</td>
                      <td className="px-4 py-2 text-sm">{bill.description}</td>
                      <td className="px-4 py-2 text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          bill.status === 'paid' ? 'bg-green-100 text-green-800' :
                          bill.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {bill.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">My Admissions</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Room</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Diagnosis</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {admissions.slice(0, 5).map(admission => (
                    <tr key={admission.id}>
                      <td className="px-4 py-2 text-sm">{admission.room_number}</td>
                      <td className="px-4 py-2 text-sm">{admission.diagnosis}</td>
                      <td className="px-4 py-2 text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          admission.status === 'admitted' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {admission.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Appointment Booking Modal */}
      {showAppointmentModal && selectedDoctor && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Book Appointment with Dr. {selectedDoctor.first_name} {selectedDoctor.last_name}
              </h3>
              <form onSubmit={handleAppointmentSubmit}>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">Date</label>
                  <input
                    type="date"
                    value={appointmentForm.date}
                    onChange={(e) => setAppointmentForm({...appointmentForm, date: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">Time</label>
                  <input
                    type="time"
                    value={appointmentForm.time}
                    onChange={(e) => setAppointmentForm({...appointmentForm, time: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">Reason</label>
                  <textarea
                    value={appointmentForm.reason}
                    onChange={(e) => setAppointmentForm({...appointmentForm, reason: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    rows="3"
                    placeholder="Please describe your symptoms or reason for visit"
                    required
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowAppointmentModal(false)}
                    className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                  >
                    Book Appointment
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
