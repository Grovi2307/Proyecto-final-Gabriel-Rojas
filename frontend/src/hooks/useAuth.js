import { useState } from "react";
import {
  obtenerToken,
  obtenerUsuario,
  guardarSesion,
  borrarSesion,
} from "../services/auth";

// Hook personalizado para manejar autenticación de usuario en la app.
export default function useAuth() {
  const [usuario, setUsuario] = useState(obtenerUsuario());
  const [token, setToken] = useState(obtenerToken());

  function login({ token, usuario }) {
    setUsuario(usuario);
    setToken(token);
    guardarSesion({ token, usuario });
  }

  function logout() {
    setUsuario(null);
    setToken(null);
    borrarSesion();
  }

  return { usuario, token, login, logout, isAuth: !!token };
}
