/**
 * @module services/auth
 * @description Authentication service layer. Provides API calls for login, register, and profile operations through the configured Axios instance.
 */
import api from './api.js';

// Auth API calls — token is automatically attached via Axios interceptor
export const loginUser = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const registerUser = async (name, email, password) => {
  const response = await api.post('/auth/register', { name, email, password });
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get('/auth/profile');
  return response.data;
};
