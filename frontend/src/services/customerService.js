import apiClient from './api';

// This function fetches all bookings for the logged-in customer.
const getMyBookings = () => {
  return apiClient.get('/customer/appointments/my-bookings');
};

// --- THIS IS THE NEW FUNCTION ---
// It sends a DELETE request to the same endpoint to clear the history.
const clearMyHistory = () => {
  return apiClient.delete('/customer/appointments/my-bookings');
};

export default {
  getMyBookings,
  clearMyHistory, // <-- Add the new function to the export
};