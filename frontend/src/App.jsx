import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import LandingPage from "./pages/LandingPage";
import { apiFetch } from "./services/api";
import BlockedSites from "./pages/BlockedSites"
import Pendings from "./pages/Pendings"
import Pomodoro from "./pages/Pomodoro";
import { useNavigate } from "react-router-dom";


export default function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState("");
  const [error, setError] = useState(null);

  // LOGIN REAL (llama tu backend)
  async function handleLogin({ email, password }) {
    setError(null);
    try {
      const data = await apiFetch("/usuarios/login", {
        method: "POST",
        body: {  email, password }
      });
      setIsAuth(true);
      setUsuario(data.usuario);
      setToken(data.token);
    } catch (err) {
      setError(err.message || "Usuario o contraseña incorrectos");
    }
  }

  // REGISTRO REAL (llama tu backend)
  async function handleRegister({  nombre, email, password }) {
    setError(null);
    const navigate = useNavigate();
    try {
      await apiFetch("/usuarios/register", {
        method: "POST",
        body: {  nombre, email, password }
      });
      // Luego del registro exitoso, lleva al login
    navigate("/login");
    } catch (err) {
      setError(err.message || "No se pudo registrar.");
    }
  }

  function handleLogout() {
    setIsAuth(false);
    setUsuario(null);
    setToken("");
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage onStart={() => window.location.href = "/login"} />} />

        <Route path="/login" element={
          isAuth
            ? <Navigate to="/dashboard" />
            : <LoginForm onLogin={handleLogin} errorMsg={error} />
        } />

        <Route path="/register" element={
          <RegisterForm onRegister={handleRegister} errorMsg={error} />
        } />

        <Route path="/dashboard" element={
          isAuth
            ? <Dashboard usuario={usuario} token={token} onLogout={handleLogout} />
            : <Navigate to="/login" />
        } />

        <Route path="/pendings" element={
          isAuth ? <Pendings usuario={usuario} token={token} onLogout={handleLogout} /> : <Navigate to="/login" />
        } /> 

        <Route path="/blockedSites" element={
          isAuth ? <BlockedSites usuario={usuario} token={token} onLogout={handleLogout} /> : <Navigate to="/login" />
        } /> 

        <Route path="/pomodoro" element={
          isAuth ? <Pomodoro usuario={usuario} token={token} onLogout={handleLogout} /> : <Navigate to="/login" />
        } /> 




        <Route path="*" element={
          <div style={{ textAlign: "center", marginTop: "4em" }}>
            <h2 style={{ color: "#2563eb", display: "inline-block" }}>
              Página no encontrada.
              <button
                onClick={() => window.location.href = "/"}
                style={{
                  background: "#2563eb", color: "#fff",
                  border: "none", borderRadius: "6px",
                  padding: "0.3em 1em", marginLeft: "1em"
                }}>
                Volver al inicio
              </button>
            </h2>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}
