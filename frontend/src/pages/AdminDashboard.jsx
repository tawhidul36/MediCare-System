import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { dashboardAPI, admissionAPI, billAPI, appointmentAPI } from '../utils/api'
import { FaUsers, FaUserMd, FaHospital, FaMoneyBillWave, FaSignOutAlt } from 'react-icons/fa'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function AdminDashboard({ user, setUser }) {
  const [stats, setStats] = useState({})
  const [admissions, setAdmissions] = useState([])
  const [bills, setBills] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    fetchStats()
    fetchAdmissions()
    fetchBills()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await dashboardAPI.getStats()
      setStats(response.data)
    } catch (error) {
      console.error('Error fetching stats:', error)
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

  const fetchBills = async () => {
    try {
      const response = await billAPI.list()
      setBills(response.data.results || response.data)
    } catch (error) {
      console.error('Error fetching bills:', error)
    }
  }

  const handleLogout = () => {
    localStorage.clear()
    setUser(null)
    navigate('/')
  }

  const chartData = [
    { name: 'Patients', value: stats.total_patients || 0 },
    { name: 'Doctors', value: stats.total_doctors || 0 },
  ]

  const COLORS = ['#3B82F6', '#10B981']

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-800">Admin Dashboard</h1>
            </div>
            <div className="flex items-center">
              <span className="mr-4 text-gray-700">Admin: {user?.first_name}</span>
              <button onClick={handleLogout} className="flex items-center text-gray-700 hover:text-red-600">
                <FaSignOutAlt className="mr-2" /> Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Patients</p>
                <p className="text-3xl font-bold">{stats.total_patients || 0}</p>
              </div>
              <FaUsers className="text-blue-500 text-3xl" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Doctors</p>
                <p className="text-3xl font-bold">{stats.total_doctors || 0}</p>
              </div>
              <FaUserMd className="text-green-500 text-3xl" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Admissions</p>
                <p className="text-3xl font-bold">{stats.total_admissions || 0}</p>
              </div>
              <FaHospital className="text-purple-500 text-3xl" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Pending Bills</p>
                <p className="text-3xl font-bold">{stats.pending_bills || 0}</p>
              </div>
              <FaMoneyBillWave className="text-yellow-500 text-3xl" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">User Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Statistics Overview</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={[
                { name: 'Appointments', value: stats.total_appointments || 0 },
                { name: 'Admissions', value: stats.total_admissions || 0 },
                { name: 'Bills', value: stats.total_bills || 0 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">Recent Admissions</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Room</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {admissions.slice(0, 5).map(admission => (
                    <tr key={admission.id}>
                      <td className="px-4 py-2 text-sm">{admission.patient_name}</td>
                      <td className="px-4 py-2 text-sm">{admission.room_number}</td>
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

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">Recent Bills</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {bills.slice(0, 5).map(bill => (
                    <tr key={bill.id}>
                      <td className="px-4 py-2 text-sm">{bill.patient_name}</td>
                      <td className="px-4 py-2 text-sm">${bill.amount}</td>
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
        </div>
      </div>
    </div>
  )
}
