// api/objects.ts
import { api } from './client';

export const getObjects = () => api.get('/objects');

export const getObjectById = (id: string) => api.get(`/objects/${id}`);

export const createObject = (data: FormData) => 
  api.post('/objects', data, {
    headers: { 
      'Content-Type': 'multipart/form-data',
    },
  });

export const updateObject = (id: string, data: FormData) =>
  api.put(`/objects/${id}`, data, {
    headers: { 
      'Content-Type': 'multipart/form-data',
    },
  });

export const deleteObject = (id: string) => api.delete(`/objects/${id}`);