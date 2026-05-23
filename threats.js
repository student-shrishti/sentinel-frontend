import axios from 'axios';

// Create a configured axios instance
const threatsApi = axios.create({
  baseURL: '/api/v1',
  timeout: 5000,
});

// Add interceptor to include auth token if available
threatsApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default threatsApi;
