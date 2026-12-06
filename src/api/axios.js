import axios from 'axios';

const api = axios.create({
  baseURL: 'https://sahulat-platform-rosy.vercel.app/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sahulat_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('sahulat_token');
    }
    return Promise.reject(error);
  }
);

export default api;
