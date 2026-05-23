import axios from 'axios';

const predictApi = axios.create({
  baseURL: '/api/v1',
  timeout: 5000,
});

predictApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default predictApi;
