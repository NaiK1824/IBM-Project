// API service layer for Migrant Mitra AI
// Replace /api calls with full URLs for production IBM Cloud deployment

import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.response.use(
  res => res.data,
  err => {
    console.error('[API Error]', err.response?.data || err.message);
    return Promise.reject(err.response?.data || { message: err.message });
  }
);

export const workersAPI = {
  getAll: (params?: Record<string, string>) => api.get('/workers', { params }),
  getStats: () => api.get('/workers/stats'),
  getById: (id: string) => api.get(`/workers/${id}`),
  register: (data: unknown) => api.post('/workers', data),
};

export const schemesAPI = {
  getAll: (params?: Record<string, string>) => api.get('/schemes', { params }),
  getById: (id: string) => api.get(`/schemes/${id}`),
  checkEligibility: (profile: unknown) => api.post('/schemes/check-eligibility', profile),
};

export const wagesAPI = {
  getAll: (params?: Record<string, string>) => api.get('/wages', { params }),
  getBenchmarks: () => api.get('/wages/benchmarks'),
  getStats: () => api.get('/wages/stats'),
  analyze: (data: unknown) => api.post('/wages/analyze', data),
};

export const grievancesAPI = {
  getAll: (params?: Record<string, string>) => api.get('/grievances', { params }),
  getStats: () => api.get('/grievances/stats'),
  getByTicket: (ticketId: string) => api.get(`/grievances/${ticketId}`),
  submit: (data: unknown) => api.post('/grievances', data),
  updateStatus: (ticketId: string, data: unknown) => api.patch(`/grievances/${ticketId}/status`, data),
};

export const dashboardAPI = {
  getSummary: () => api.get('/dashboard/summary'),
  askQuestion: (question: string) => api.post('/dashboard/ask', { question }),
};

export const healthAPI = {
  check: () => api.get('/health'),
};

export default api;
