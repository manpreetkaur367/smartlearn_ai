import axios from 'axios'

// Vite exposes env vars prefixed with VITE_ to import.meta.env
const base = (import.meta.env.VITE_API_BASE || '/api');

// If base is a relative path, call full backend URL on port 4000 to avoid proxy misconfiguration
const baseUrl = base.startsWith('/') ? `http://localhost:4000${base}` : base;

const api = axios.create({ baseURL: baseUrl, timeout: 120000 });

export default api;
