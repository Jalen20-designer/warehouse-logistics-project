// Centralized backend API base URL
// Override via frontend/.env with VITE_API_URL=http://localhost:8080/backend
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:8080/backend';
