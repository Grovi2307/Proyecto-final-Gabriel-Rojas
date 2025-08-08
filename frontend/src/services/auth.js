// src/services/auth.js

const TOKEN_KEY = "productividad_jwt";
const USER_KEY = "productividad_user";

// Guarda token y usuario en localStorage
export function guardarSesion({ token, usuario }) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(usuario));
}

// Obtiene token desde localStorage
export function obtenerToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// Obtiene usuario desde localStorage
export function obtenerUsuario() {
  const json = localStorage.getItem(USER_KEY);
  return json ? JSON.parse(json) : null;
}

// Borra los datos de la sesión
export function borrarSesion() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
