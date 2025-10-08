import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (userData) => api.post('/users/register/', userData),
  login: (credentials) => api.post('/users/login/', credentials),
  getCurrentUser: () => api.get('/users/me/'),
};

export const userAPI = {
  list: () => api.get('/users/'),
  create: (userData) => api.post('/users/', userData),
  update: (id, userData) => api.patch(`/users/${id}/`, userData),
  delete: (id) => api.delete(`/users/${id}/`),
};

export const doctorAPI = {
  list: (params) => api.get('/doctors/', { params }),
};

export const appointmentAPI = {
  list: () => api.get('/appointments/'),
  create: (data) => api.post('/appointments/', data),
  approve: (id) => api.post(`/appointments/${id}/approve/`),
};

export const admissionAPI = {
  list: () => api.get('/admissions/'),
  create: (data) => api.post('/admissions/', data),
  discharge: (id, data) => api.post(`/admissions/${id}/discharge/`, data),
};

export const billAPI = {
  list: () => api.get('/bills/'),
  create: (data) => api.post('/bills/', data),
};

export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats/'),
};

export const chatAPI = {
  list: () => api.get('/chat/'),
  send: (data) => api.post('/chat/', data),
};

export default api;
