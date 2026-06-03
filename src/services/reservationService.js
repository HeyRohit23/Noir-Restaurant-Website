import api from './api.js';

export const reservationService = {
  create: (payload) => api.post('/reservations', payload).then((r) => r.data),
  getAll: () => api.get('/reservations').then((r) => r.data),
};
