// URL base del servidor.
export const API_URL = import.meta.env.VITE_API_URL;

// Rutas de nuestra API.
export const API_ENDPOINTS = {
    users: `${API_URL}/api/v1/users`,
    productos: `${API_URL}/api/v1/productos`,
    servicios: `${API_URL}/api/v1/servicios`
};