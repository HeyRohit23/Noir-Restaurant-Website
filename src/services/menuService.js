import api from './api.js';

export const menuService = {
  getAll: (params) => api.get('/menu', { params }).then((r) => r.data),
  create: (payload) => api.post('/menu', payload).then((r) => r.data),
  update: (id, payload) => api.put(`/menu/${id}`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/menu/${id}`).then((r) => r.data),
};
