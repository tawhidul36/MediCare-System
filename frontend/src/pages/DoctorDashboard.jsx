import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { appointmentAPI, dashboardAPI } from '../utils/api'
import { FaCalendar, FaUsers, FaSignOutAlt, FaHome } from 'react-icons/fa'

export default function DoctorDashboard({ user, setUser }) {
  const [appointments, setAppointments] = useState([])
  const [stats, setStats] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    fetchAppointments()
    fetchStats()
  }, [])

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

  const handleLogout = () => {
    localStorage.clear()
    setUser(null)
    navigate('/')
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
              <h1 className="text-xl font-bold text-gray-800">Doctor Dashboard</h1>
            </div>
            <div className="flex items-center">
              <span className="mr-4 text-gray-700">Dr. {user?.first_name} {user?.last_name}</span>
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
                <p className="text-gray-500 text-sm">Pending</p>
                <p className="text-3xl font-bold">{stats.pending_appointments || 0}</p>
              </div>
              <FaCalendar className="text-yellow-500 text-3xl" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Patients</p>
                <p className="text-3xl font-bold">{stats.total_patients || 0}</p>
              </div>
              <FaUsers className="text-green-500 text-3xl" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-4">Appointments</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {appointments.map(appointment => (
                  <tr key={appointment.id}>
                    <td className="px-6 py-4">{appointment.patient_name}</td>
                    <td className="px-6 py-4">{appointment.date}</td>
                    <td className="px-6 py-4">{appointment.time}</td>
                    <td className="px-6 py-4">{appointment.reason}</td>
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
      </div>
    </div>
  )
}
