import axios from 'axios'

// Vite exposes env vars prefixed with VITE_ to import.meta.env
// In production, this will use the deployed backend URL from .env.production
// In development, this will use localhost from .env.development
const baseUrl = import.meta.env.VITE_API_BASE || 'http://localhost:7777/api';

const api = axios.create({ baseURL: baseUrl, timeout: 120000 });

export default api;
