import React, { useState } from "react";

export default function RegisterForm({ onRegister, errorMsg, onGoToLogin }) {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!nombre || !email || !password) return;
    onRegister({ nombre, email, password });
    setNombre(""); setEmail(""); setPassword("");
  }

  return (
    <div className="form-container">
      <h2>Crear cuenta</h2>
      {errorMsg && <div className="error">{errorMsg}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit" style={{ marginTop: 16 }}>
          Registrarse
        </button>
      </form>
      <button
        onClick={onGoToLogin}
        type="button"
        style={{
          marginTop: 16,
          background: "none",
          color: "#2563eb",
          border: "none",
          cursor: "pointer",
          fontWeight: 700
        }}>
        ¿Ya tienes cuenta? Iniciar sesión
      </button>
    </div>
  );
}
