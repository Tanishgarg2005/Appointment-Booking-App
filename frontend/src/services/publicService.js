import apiClient from './api';

const getAvailableSlots = (providerId, serviceId, date) => {
  // The date needs to be formatted as a string in 'YYYY-MM-DD' format for the API call.
  const formattedDate = date.toISOString().split('T')[0];
  
  // Make the GET request to our new endpoint
  return apiClient.get(`/public/providers/${providerId}/slots`, {
    params: {
      serviceId: serviceId,
      date: formattedDate
    }
  });
};

export default {
    getAvailableSlots,
};