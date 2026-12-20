/*
 * Base de todas las URLs de la API.
 * Es relativa ("/api") porque frontend y backend se sirven desde el mismo origen:
 *   - en desarrollo, el proxy de vite.config.ts manda /api → localhost:8080
 *   - en producción, vercel.json manda /api → el servicio backend
 * Uso: fetch(`${API_URL}/topics`, { credentials: "include" })
 * `credentials: "include"` hace que se mande la cookie de sesión de Better Auth.
 */
export const API_URL = "/api";
