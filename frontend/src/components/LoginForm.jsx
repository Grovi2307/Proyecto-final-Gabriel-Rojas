import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm({ onLogin, errorMsg }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); 

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) return;
    onLogin({ email, password });
  }

  return (
    <div className="login-box">
      <h2>Iniciar Sesión</h2>
      {errorMsg && <div className="error">{errorMsg}</div>}
      <form onSubmit={handleSubmit} className="login-form">
        <div>
          <label>Email:</label>
          <input
            type="email"
            autoComplete="username"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            placeholder="correo@ejemplo.com"
          />
        </div>
        <div>
          <label>Contraseña:</label>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            placeholder="Contraseña"
          />
        </div>
        <button type="submit" style={{ marginTop: 16 }}>
          Entrar
        </button>
      </form>
      <button
        type="button"
        onClick={() => navigate("/register")}  
        style={{
          marginTop: 16,
          background: "none",
          color: "#2563eb",
          border: "none",
          cursor: "pointer",
          fontWeight: 700
        }}>
        ¿No tienes cuenta? Regístrate aquí
      </button>
    </div>
  );
}
