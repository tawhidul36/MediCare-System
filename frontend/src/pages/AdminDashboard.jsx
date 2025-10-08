import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { dashboardAPI, admissionAPI, billAPI, appointmentAPI, userAPI, doctorAPI, authAPI } from '../utils/api'
import { FaUsers, FaUserMd, FaHospital, FaMoneyBillWave, FaSignOutAlt, FaPlus, FaEdit, FaTrash, FaCheck, FaTimes, FaHome } from 'react-icons/fa'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function AdminDashboard({ user, setUser }) {
  const [stats, setStats] = useState({})
  const [admissions, setAdmissions] = useState([])
  const [bills, setBills] = useState([])
  const [doctors, setDoctors] = useState([])
  const [patients, setPatients] = useState([])
  const [appointments, setAppointments] = useState([])
  const [showDoctorModal, setShowDoctorModal] = useState(false)
  const [showPatientModal, setShowPatientModal] = useState(false)
  const [showAdmissionModal, setShowAdmissionModal] = useState(false)
  const [showBillModal, setShowBillModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    fetchStats()
    fetchAdmissions()
    fetchBills()
    fetchDoctors()
    fetchPatients()
    fetchAppointments()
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

  const fetchAppointments = async () => {
    try {
      const response = await appointmentAPI.list()
      setAppointments(response.data.results || response.data)
    } catch (error) {
      console.error('Error fetching appointments:', error)
    }
  }

  const handleLogout = () => {
    localStorage.clear()
    setUser(null)
    navigate('/')
  }

  const openDoctorModal = (doctor = null) => {
    setEditingItem(doctor)
    setFormData(doctor ? {
      username: doctor.username,
      email: doctor.email,
      first_name: doctor.first_name,
      last_name: doctor.last_name,
      phone: doctor.phone,
      specialty: doctor.doctor_profile?.specialty || '',
      qualification: doctor.doctor_profile?.qualification || '',
      experience_years: doctor.doctor_profile?.experience_years || 0,
      consultation_fee: doctor.doctor_profile?.consultation_fee || 0,
    } : {
      username: '',
      email: '',
      first_name: '',
      last_name: '',
      phone: '',
      password: '',
      specialty: '',
      qualification: '',
      experience_years: 0,
      consultation_fee: 0,
    })
    setShowDoctorModal(true)
  }

  const openPatientModal = (patient = null) => {
    setEditingItem(patient)
    setFormData(patient ? {
      username: patient.username,
      email: patient.email,
      first_name: patient.first_name,
      last_name: patient.last_name,
      phone: patient.phone,
      date_of_birth: patient.patient_profile?.date_of_birth || '',
      blood_group: patient.patient_profile?.blood_group || '',
      emergency_contact: patient.patient_profile?.emergency_contact || '',
    } : {
      username: '',
      email: '',
      first_name: '',
      last_name: '',
      phone: '',
      password: '',
      date_of_birth: '',
      blood_group: '',
      emergency_contact: '',
    })
    setShowPatientModal(true)
  }

  const openAdmissionModal = (admission = null) => {
    setEditingItem(admission)
    setFormData(admission ? {
      patient: admission.patient,
      doctor: admission.doctor,
      room_number: admission.room_number,
      diagnosis: admission.diagnosis,
    } : {
      patient: '',
      doctor: '',
      room_number: '',
      diagnosis: '',
    })
    setShowAdmissionModal(true)
  }

  const openBillModal = (bill = null) => {
    setEditingItem(bill)
    setFormData(bill ? {
      patient: bill.patient,
      admission: bill.admission,
      amount: bill.amount,
      description: bill.description,
    } : {
      patient: '',
      admission: '',
      amount: '',
      description: '',
    })
    setShowBillModal(true)
  }

  const handleDoctorSubmit = async (e) => {
    e.preventDefault()
    try {
      const doctorData = {
        username: formData.username,
        email: formData.email,
        first_name: formData.first_name,
        last_name: formData.last_name,
        phone: formData.phone,
        password: formData.password,
        role: 'doctor',
        specialty: formData.specialty,
        qualification: formData.qualification,
        experience_years: formData.experience_years,
        consultation_fee: formData.consultation_fee,
      }

      if (editingItem) {
        await userAPI.update(editingItem.id, doctorData)
      } else {
        await authAPI.register(doctorData)
      }
      setShowDoctorModal(false)
      fetchDoctors()
      fetchStats()
    } catch (error) {
      console.error('Error saving doctor:', error)
    }
  }

  const handlePatientSubmit = async (e) => {
    e.preventDefault()
    try {
      const patientData = {
        username: formData.username,
        email: formData.email,
        first_name: formData.first_name,
        last_name: formData.last_name,
        phone: formData.phone,
        password: formData.password,
        role: 'patient',
        date_of_birth: formData.date_of_birth,
        blood_group: formData.blood_group,
        emergency_contact: formData.emergency_contact,
      }

      if (editingItem) {
        await userAPI.update(editingItem.id, patientData)
      } else {
        await authAPI.register(patientData)
      }
      setShowPatientModal(false)
      fetchPatients()
      fetchStats()
    } catch (error) {
      console.error('Error saving patient:', error)
    }
  }

  const handleAdmissionSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingItem) {
        // For now, only create new admissions
      } else {
        await admissionAPI.create(formData)
      }
      setShowAdmissionModal(false)
      fetchAdmissions()
      fetchStats()
    } catch (error) {
      console.error('Error saving admission:', error)
    }
  }

  const handleBillSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingItem) {
        // For now, only create new bills
      } else {
        await billAPI.create(formData)
      }
      setShowBillModal(false)
      fetchBills()
      fetchStats()
    } catch (error) {
      console.error('Error saving bill:', error)
    }
  }

  const handleDischarge = async (admissionId) => {
    try {
      await admissionAPI.discharge(admissionId, { discharge_date: new Date().toISOString() })
      fetchAdmissions()
      fetchStats()
    } catch (error) {
      console.error('Error discharging patient:', error)
    }
  }

  const handleApproveAppointment = async (appointmentId) => {
    try {
      await appointmentAPI.approve(appointmentId)
      fetchAppointments()
      fetchStats()
    } catch (error) {
      console.error('Error approving appointment:', error)
    }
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
              <Link to="/" className="flex items-center text-gray-700 hover:text-blue-600 mr-6">
                <FaHome className="mr-2" /> Home
              </Link>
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

      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-4 py-4">
            <button onClick={() => openDoctorModal()} className="flex items-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              <FaPlus className="mr-2" /> Add Doctor
            </button>
            <button onClick={() => openPatientModal()} className="flex items-center bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
              <FaPlus className="mr-2" /> Add Patient
            </button>
            <button onClick={() => openAdmissionModal()} className="flex items-center bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600">
              <FaPlus className="mr-2" /> Admit Patient
            </button>
            <button onClick={() => openBillModal()} className="flex items-center bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">
              <FaPlus className="mr-2" /> Create Bill
            </button>
          </div>
        </div>
      </div>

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
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Doctors</h2>
              <button onClick={() => openDoctorModal()} className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">
                <FaPlus className="inline mr-1" /> Add
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Specialty</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {doctors.slice(0, 5).map(doctor => (
                    <tr key={doctor.id}>
                      <td className="px-4 py-2 text-sm">{doctor.first_name} {doctor.last_name}</td>
                      <td className="px-4 py-2 text-sm">{doctor.doctor_profile?.specialty}</td>
                      <td className="px-4 py-2 text-sm">
                        <button onClick={() => openDoctorModal(doctor)} className="text-blue-600 hover:text-blue-800 mr-2">
                          <FaEdit />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Patients</h2>
              <button onClick={() => openPatientModal()} className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600">
                <FaPlus className="inline mr-1" /> Add
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {patients.slice(0, 5).map(patient => (
                    <tr key={patient.id}>
                      <td className="px-4 py-2 text-sm">{patient.first_name} {patient.last_name}</td>
                      <td className="px-4 py-2 text-sm">{patient.phone}</td>
                      <td className="px-4 py-2 text-sm">
                        <button onClick={() => openPatientModal(patient)} className="text-blue-600 hover:text-blue-800 mr-2">
                          <FaEdit />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Admissions</h2>
              <button onClick={() => openAdmissionModal()} className="bg-purple-500 text-white px-3 py-1 rounded text-sm hover:bg-purple-600">
                <FaPlus className="inline mr-1" /> Admit
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Room</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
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
                      <td className="px-4 py-2 text-sm">
                        {admission.status === 'admitted' && (
                          <button onClick={() => handleDischarge(admission.id)} className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600">
                            Discharge
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Bills</h2>
              <button onClick={() => openBillModal()} className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600">
                <FaPlus className="inline mr-1" /> Create Bill
              </button>
            </div>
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

        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Pending Appointments</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Doctor</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {appointments.filter(app => app.status === 'pending').slice(0, 5).map(appointment => (
                  <tr key={appointment.id}>
                    <td className="px-4 py-2 text-sm">{appointment.patient_name}</td>
                    <td className="px-4 py-2 text-sm">{appointment.doctor_name}</td>
                    <td className="px-4 py-2 text-sm">{appointment.date} {appointment.time}</td>
                    <td className="px-4 py-2 text-sm">
                      <span className="px-2 py-1 rounded text-xs font-semibold bg-yellow-100 text-yellow-800">
                        {appointment.status}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-sm">
                      <button onClick={() => handleApproveAppointment(appointment.id)} className="bg-green-500 text-white px-2 py-1 rounded text-xs hover:bg-green-600 mr-2">
                        <FaCheck className="inline mr-1" /> Approve
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Doctor Modal */}
      {showDoctorModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingItem ? 'Edit Doctor' : 'Add Doctor'}
              </h3>
              <form onSubmit={handleDoctorSubmit}>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Username"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    value={formData.first_name}
                    onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={formData.last_name}
                    onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>
                {!editingItem && (
                  <div className="mb-4">
                    <input
                      type="password"
                      placeholder="Password"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full px-3 py-2 border rounded-md"
                      required
                    />
                  </div>
                )}
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Specialty"
                    value={formData.specialty}
                    onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Qualification"
                    value={formData.qualification}
                    onChange={(e) => setFormData({...formData, qualification: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="number"
                    placeholder="Experience Years"
                    value={formData.experience_years}
                    onChange={(e) => setFormData({...formData, experience_years: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Consultation Fee"
                    value={formData.consultation_fee}
                    onChange={(e) => setFormData({...formData, consultation_fee: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowDoctorModal(false)}
                    className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                  >
                    {editingItem ? 'Update' : 'Add'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Patient Modal */}
      {showPatientModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingItem ? 'Edit Patient' : 'Add Patient'}
              </h3>
              <form onSubmit={handlePatientSubmit}>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Username"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    value={formData.first_name}
                    onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={formData.last_name}
                    onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>
                {!editingItem && (
                  <div className="mb-4">
                    <input
                      type="password"
                      placeholder="Password"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full px-3 py-2 border rounded-md"
                      required
                    />
                  </div>
                )}
                <div className="mb-4">
                  <input
                    type="date"
                    placeholder="Date of Birth"
                    value={formData.date_of_birth}
                    onChange={(e) => setFormData({...formData, date_of_birth: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Blood Group"
                    value={formData.blood_group}
                    onChange={(e) => setFormData({...formData, blood_group: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Emergency Contact"
                    value={formData.emergency_contact}
                    onChange={(e) => setFormData({...formData, emergency_contact: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowPatientModal(false)}
                    className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
                  >
                    {editingItem ? 'Update' : 'Add'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Admission Modal */}
      {showAdmissionModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Admit Patient</h3>
              <form onSubmit={handleAdmissionSubmit}>
                <div className="mb-4">
                  <select
                    value={formData.patient}
                    onChange={(e) => setFormData({...formData, patient: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  >
                    <option value="">Select Patient</option>
                    {patients.map(patient => (
                      <option key={patient.id} value={patient.id}>
                        {patient.first_name} {patient.last_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-4">
                  <select
                    value={formData.doctor}
                    onChange={(e) => setFormData({...formData, doctor: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  >
                    <option value="">Select Doctor</option>
                    {doctors.map(doctor => (
                      <option key={doctor.id} value={doctor.id}>
                        Dr. {doctor.first_name} {doctor.last_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    placeholder="Room Number"
                    value={formData.room_number}
                    onChange={(e) => setFormData({...formData, room_number: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div className="mb-4">
                  <textarea
                    placeholder="Diagnosis"
                    value={formData.diagnosis}
                    onChange={(e) => setFormData({...formData, diagnosis: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    rows="3"
                    required
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowAdmissionModal(false)}
                    className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600"
                  >
                    Admit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Bill Modal */}
      {showBillModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Create Bill</h3>
              <form onSubmit={handleBillSubmit}>
                <div className="mb-4">
                  <select
                    value={formData.patient}
                    onChange={(e) => setFormData({...formData, patient: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  >
                    <option value="">Select Patient</option>
                    {patients.map(patient => (
                      <option key={patient.id} value={patient.id}>
                        {patient.first_name} {patient.last_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-4">
                  <select
                    value={formData.admission}
                    onChange={(e) => setFormData({...formData, admission: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    <option value="">Select Admission (Optional)</option>
                    {admissions.filter(a => a.status === 'admitted').map(admission => (
                      <option key={admission.id} value={admission.id}>
                        {admission.patient_name} - Room {admission.room_number}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-4">
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Amount"
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                <div className="mb-4">
                  <textarea
                    placeholder="Description"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full px-3 py-2 border rounded-md"
                    rows="3"
                    required
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowBillModal(false)}
                    className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
                  >
                    Create Bill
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
