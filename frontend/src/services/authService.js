import apiClient from './api';

const register = (userData) => {
  return apiClient.post('/auth/register', userData);
};

const login = (credentials) => {
  return apiClient.post('/auth/login', credentials);
};

export default {
  register,
  login,
};

