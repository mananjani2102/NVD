import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://nvd-3vkl.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('nvd_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);


api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('nvd_token');

      
      
      import('../redux/store.js').then(({ store }) => {
        import('../redux/slices/authSlice.js').then(({ logout }) => {
          store.dispatch(logout());
        });
      });

      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
