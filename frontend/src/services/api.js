import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


export const getMesas = () => api.get('/mesas/');
export const getMesa = (id) => api.get(`/mesas/${id}/`);
export const createMesa = (data) => api.post('/mesas/', data);
export const updateMesa = (id, data) => api.put(`/mesas/${id}/`, data);
export const deleteMesa = (id) => api.delete(`/mesas/${id}/`);


export const getReservas = () => api.get('/reservas/');
export const getReserva = (id) => api.get(`/reservas/${id}/`);
export const createReserva = (data) => api.post('/reservas/', data);
export const updateReserva = (id, data) => api.put(`/reservas/${id}/`, data);
export const deleteReserva = (id) => api.delete(`/reservas/${id}/`);

export default api;