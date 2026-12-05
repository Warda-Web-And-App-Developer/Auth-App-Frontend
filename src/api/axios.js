import axios from 'axios';

const rawApiUrl = import.meta.env.VITE_API_URL || 'https://aethervault325-backend.vercel.app';
const cleanBase = rawApiUrl.replace(/\/+$/, '').replace(/\/api$/, '');

const api = axios.create({
  baseURL: `${cleanBase}/api`,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('av_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
