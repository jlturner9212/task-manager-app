import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8081/api/v1',
});

export const getProjects = () => api.get('/projects');
export const getProject = (id) => api.get(`/projects/${id}`);
export const createProject = (data) => api.post('/projects', { project: data });
export const updateProject = (id, data) => api.patch(`/projects/${id}`, { project: data });
export const deleteProject = (id) => api.delete(`/projects/${id}`);
