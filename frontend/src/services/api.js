import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const predictSingleText = async (text) => {
  const response = await api.post('/predict/single', { text });
  return response.data;
};

export const predictBatchTexts = async (texts) => {
  const response = await api.post('/predict/batch', { texts });
  return response.data;
};

export const searchTwitterPredict = async (query, limit = 5) => {
  const response = await api.get(`/predict/twitter-search?query=${encodeURIComponent(query)}&limit=${limit}`);
  return response.data;
};

export const getAnalyticsSummary = async () => {
  const response = await api.get('/analytics/summary');
  return response.data;
};

export const getPredictionHistory = async (skip = 0, limit = 50) => {
  const response = await api.get(`/analytics/history?skip=${skip}&limit=${limit}`);
  return response.data;
};

export const deleteHistoryItem = async (id) => {
  const response = await api.delete(`/analytics/history/${id}`);
  return response.data;
};

export const loginUser = async (username, password) => {
  const response = await api.post('/auth/login', { username, password });
  return response.data;
};

export const registerUser = async (username, email, password) => {
  const response = await api.post('/auth/register', { username, email, password });
  return response.data;
};

export default api;
