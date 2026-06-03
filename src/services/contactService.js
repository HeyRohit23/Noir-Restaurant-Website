import api from './api.js';

export const contactService = {
  send: (payload) => api.post('/contact', payload).then((r) => r.data),
  getAll: () => api.get('/contact').then((r) => r.data),
};
