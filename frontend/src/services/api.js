import axios from 'axios';

// Get the backend URL from the environment variable.
// import.meta.env.VITE_API_BASE_URL is how Vite gives us access to the .env file.
const API_URL = import.meta.env.VITE_API_BASE_URL;

const apiClient = axios.create({
  baseURL: API_URL, 
  headers: {
    'Content-Type': 'application/json'
  }
});

export default apiClient;