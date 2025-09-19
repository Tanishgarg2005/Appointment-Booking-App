import apiClient from './api';

// --- Profile Endpoints ---
const getMyProfile = () => {
  return apiClient.get('/provider/profile/me');
};

const createOrUpdateProfile = (profileData) => {
  return apiClient.post('/provider/profile/me', profileData);
};


// --- Service Endpoints ---
const getMyServices = () => {
  return apiClient.get('/provider/services');
};

const addService = (serviceData) => {
  return apiClient.post('/provider/services', serviceData);
};

const updateService = (serviceId, serviceData) => {
  return apiClient.put(`/provider/services/${serviceId}`, serviceData);
};

const deleteService = (serviceId) => {
  return apiClient.delete(`/provider/services/${serviceId}`);
};


// --- Availability Endpoints ---
const getMyAvailability = () => {
  return apiClient.get('/provider/availability');
};

const saveMyAvailability = (availabilityData) => {
  return apiClient.post('/provider/availability', availabilityData);
};

// --- NEW APPOINTMENT FUNCTIONS TO ADD ---

const getProviderAppointments = () => {
  return apiClient.get('/provider/appointments');
};

const updateAppointmentStatus = (appointmentId, newStatus) => {
  // Use a PATCH request for partial updates
  return apiClient.patch(`/provider/appointments/${appointmentId}/status`, { newStatus });
};


export default {
  getMyProfile,
  createOrUpdateProfile,
  getMyServices,
  addService,
  updateService,
  deleteService,
  getMyAvailability,
  saveMyAvailability,
  // ADD THE NEW FUNCTIONS TO THE EXPORT
  getProviderAppointments,
  updateAppointmentStatus,
};