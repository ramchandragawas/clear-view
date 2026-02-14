// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const API_ENDPOINTS = {
  // Appointments
  createAppointment: `${API_BASE_URL}/api/appointments`,
  getAllAppointments: `${API_BASE_URL}/api/appointments`,
  getAppointment: (id) => `${API_BASE_URL}/api/appointments/${id}`,
  updateAppointment: (id) => `${API_BASE_URL}/api/appointments/${id}`,
  deleteAppointment: (id) => `${API_BASE_URL}/api/appointments/${id}`,
  
  // Newsletter
  subscribeNewsletter: `${API_BASE_URL}/api/newsletter/subscribe`,
  unsubscribeNewsletter: `${API_BASE_URL}/api/newsletter/unsubscribe`,
  getSubscribers: `${API_BASE_URL}/api/newsletter/subscribers`,
  getNewsletterStats: `${API_BASE_URL}/api/newsletter/stats`,
};

export default API_BASE_URL;
