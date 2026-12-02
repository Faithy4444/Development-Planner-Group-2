const API_BASE = import.meta.env.DEV
  ? ""
  : import.meta.env.VITE_API_URL;

export const apiUrl = (endpoint) => `${API_BASE}${endpoint}`;
