// src/services/api.js
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

// Función base para cualquier request a tu API
export async function apiFetch(path, { method = "GET", body, token } = {}) {
  const headers = {
    "Content-Type": "application/json"
  };
  if (token) headers.Authorization = "Bearer " + token;

  const res = await fetch(API_URL + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  if (!res.ok) {
    let error = "Error de conexión";
    try {
      const data = await res.json();
      error = data.error || error;
    } catch { /* ignore */ }
    throw new Error(error);
  }

  if (res.status === 204) return null;
  return res.json();
}

// =====================
// FUNCIONES DE TAREAS
// =====================

// Lista todas las tareas del usuario actual
export function getTareas(token) {
  return apiFetch("/tareas", { token });
}

// Crea una tarea nueva
export function crearTarea(body, token) {
  return apiFetch("/tareas", { method: "POST", body, token });
}

// Actualiza una tarea existente (editar título, descripción, etc)
export function actualizarTarea(id, body, token) {
  return apiFetch(`/tareas/${id}`, { method: "PUT", body, token });
}



// Elimina una tarea
export function eliminarTarea(id, token) {
  return apiFetch(`/tareas/${id}`, { method: "DELETE", token });
}

// =====================
// FUNCIONES DE SESIONES
// =====================

// Listar sesiones del usuario actual
export function getSesiones(token) {
  return apiFetch("/sesiones", { token });
}

// Crear nueva sesión Pomodoro
export function crearSesion(body, token) {
  return apiFetch("/sesiones", { method: "POST", body, token });
}

// (Opcional) Eliminar sesión
export function eliminarSesion(id, token) {
  return apiFetch(`/sesiones/${id}`, { method: "DELETE", token });
}

// =====================
// FUNCIONES DE SITIOS BLOQUEADOS
// =====================

// Listar sitios bloqueados
export function getSitios(token) {
  return apiFetch("/sitios", { token });
}

// Agregar un sitio bloqueado
export function crearSitio(body, token) {
  return apiFetch("/sitios", { method: "POST", body, token });
}

// Eliminar un sitio bloqueado
export function eliminarSitio(id, token) {
  return apiFetch(`/sitios/${id}`, { method: "DELETE", token });
}
