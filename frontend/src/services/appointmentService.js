import apiClient from './api';

// This function will send the booking request to the backend.
// Our AuthContext automatically adds the necessary JWT for the logged-in customer.
const bookAppointment = (bookingData) => {
  return apiClient.post('/appointments/book', bookingData);
};

export default {
  bookAppointment,
};
