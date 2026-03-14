import axios from 'axios';
import { store } from '../redux/store';
import { logout } from '../redux/slices/authSlice';

const axiosInstance = axios.create({
    baseURL: '/api',
    timeout: 30000,
});

// Request interceptor — attach JWT token
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('ltm_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor — handle 401 auto-logout
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('ltm_token');
            store.dispatch(logout());
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;