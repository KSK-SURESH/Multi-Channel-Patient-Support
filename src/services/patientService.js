import apiClient from './apiClient';

export const patientService = {
  // Get patient appointments
  getAppointments: async (patientId) => {
    const response = await apiClient.get(`/api/patients/${patientId}/appointments`);
    return response;
  },

  // Book new appointment
  bookAppointment: async (patientId, appointmentData) => {
    const response = await apiClient.post(`/api/patients/${patientId}/appointments`, appointmentData);
    return response;
  },

  // Cancel appointment
  cancelAppointment: async (patientId, appointmentId) => {
    const response = await apiClient.delete(`/api/patients/${patientId}/appointments/${appointmentId}`);
    return response;
  },

  // Reschedule appointment
  rescheduleAppointment: async (patientId, appointmentId, newDateTime) => {
    const response = await apiClient.put(`/api/patients/${patientId}/appointments/${appointmentId}`, {
      appointmentDate: newDateTime
    });
    return response;
  },

  // Get patient prescriptions
  getPrescriptions: async (patientId) => {
    const response = await apiClient.get(`/api/patients/${patientId}/prescriptions`);
    return response;
  },

  // Request prescription refill
  requestRefill: async (patientId, prescriptionId) => {
    const response = await apiClient.post(`/api/patients/${patientId}/prescriptions/${prescriptionId}/refill`);
    return response;
  },

  // Get patient orders
  getOrders: async (patientId) => {
    const response = await apiClient.get(`/api/patients/${patientId}/orders`);
    return response;
  },

  // Get order details
  getOrderDetails: async (patientId, orderId) => {
    const response = await apiClient.get(`/api/patients/${patientId}/orders/${orderId}`);
    return response;
  },

  // Track delivery
  trackDelivery: async (orderId) => {
    const response = await apiClient.get(`/api/orders/${orderId}/tracking`);
    return response;
  },

  // Get doctors list
  getDoctors: async (specialty = null) => {
    const params = specialty ? { specialty } : {};
    const response = await apiClient.get('/api/doctors', { params });
    return response;
  },

  // Search doctors by name
  searchDoctors: async (searchTerm) => {
    const response = await apiClient.get('/api/doctors/search', {
      params: { q: searchTerm }
    });
    return response;
  },

  // Get available time slots for doctor
  getAvailableSlots: async (doctorId, date) => {
    const response = await apiClient.get(`/api/doctors/${doctorId}/available-slots`, {
      params: { date }
    });
    return response;
  },

  // Update patient language preference
  updateLanguage: async (patientId, language) => {
    const response = await apiClient.put(`/api/patients/${patientId}/language`, {
      preferredLanguage: language
    });
    return response;
  },

  // Request callback
  requestCallback: async (patientId) => {
    const response = await apiClient.post(`/api/patients/${patientId}/callback`);
    return response;
  }
};
