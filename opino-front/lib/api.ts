import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
};

// Surveys API
export const surveysAPI = {
  getAll: () => api.get('/surveys'),
  getAllPublic: () => api.get('/surveys/public/all'),
  getOne: (id: string) => api.get(`/surveys/${id}`),
  getOnePublic: (id: string) => api.get(`/surveys/${id}/public`),
  getResults: (id: string) => api.get(`/surveys/${id}/results`),
  getResultsPublic: (id: string) => api.get(`/surveys/${id}/results/public`),
  create: (data: any) => api.post('/surveys', data),
  update: (id: string, data: any) => api.patch(`/surveys/${id}`, data),
  delete: (id: string) => api.delete(`/surveys/${id}`),
};

// Responses API
export const responsesAPI = {
  submit: (data: any) => api.post('/responses', data),
};
