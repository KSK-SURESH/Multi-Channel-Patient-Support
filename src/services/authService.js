import apiClient from './apiClient';

export const authService = {
  // Verify phone number
  verifyPhone: async (phoneNumber) => {
    // Fetch users from mock API
    const response = await apiClient.get(`/users?phoneNumber=${phoneNumber}`);
    const users = response.data;
    if (!users || users.length === 0) {
      const error = new Error('Phone number not found. Please enter a registered number.');
      error.isAuth = true;
      throw error;
    }
    // Simulate sessionId for demo
    return { data: { sessionId: `session-${users[0].id}`, patient: users[0] } };
  },

  // Verify OTP
  verifyOTP: async (sessionId, otp) => {
    // Extract userId from sessionId
    const userId = sessionId.replace('session-', '');
    // Fetch user by id from mock API
    const response = await apiClient.get(`/users?id=${userId}`);
    const users = response.data;
    if (!users || users.length === 0) {
      const error = new Error('Session expired or user not found.');
      error.isAuth = true;
      throw error;
    }
    const user = users[0];
    if (user.otp !== otp) {
      const error = new Error('Invalid OTP. Please try again.');
      error.isAuth = true;
      throw error;
    }
    // Store session data
    localStorage.setItem('sessionId', sessionId);
    localStorage.setItem('user', JSON.stringify(user));
    return { data: { sessionId, patient: user } };
  },

  // Resend OTP
  resendOTP: async (sessionId) => {
    const response = await apiClient.post('/api/whatsapp/resend-otp', {
      sessionId: sessionId
    });
    return response;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('sessionId');
    localStorage.removeItem('user');
  },

  // Get current user from localStorage
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('sessionId');
  }
};
