import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api/v1',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getTransactions = (params) => api.get('/transactions', { params });
export const createTransaction = (data) => api.post('/transactions', data);
export const updateTransaction = (id, data) => api.put(`/transactions/${id}`, data);
export const deleteTransaction = (id) => api.delete(`/transactions/${id}`);

export const getDashboardStats = () => api.get('/dashboard/stats');
export const getCategoryStats = () => api.get('/dashboard/category-stats');
export const getTrends = () => api.get('/dashboard/trends');
export const getRecentTransactions = () => api.get('/dashboard/recent');

export default api;
