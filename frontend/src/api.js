import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
});

// Add token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const register = (email, password) => API.post('/auth/register', { email, password });
export const login = (email, password) => API.post('/auth/login', { email, password });

export const getTasks = () => API.get('/tasks');
export const createTask = (title, description) => API.post('/tasks', { title, description });
export const updateTask = (id, title, description) => API.put(`/tasks/${id}`, { title, description });
export const deleteTask = (id) => API.delete(`/tasks/${id}`);

export default API;
