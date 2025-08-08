// src/pages/LandingPage.jsx
import React from "react";

function LandingPage({ onStart }) {
  return (
    <div className="landing-container">
      {/* Logo difuminado de fondo */}
      <img src="/logo.png" alt="" className="landing-logo-bg" />
      <div className="landing-content">
        <div className="landing-title">Asistproductivity</div>
        <div className="landing-desc">
          Organiza tus tareas, <span style={{ color: "#2563eb" }}>enfócate en lo importante</span> y maximiza tu productividad.<br />
          Bloquea distracciones, mide tu progreso y convierte cada día en un avance real.<br />
          <span style={{ color: "#4788ff" }}>Tu asistente Pomodoro</span> &nbsp;|&nbsp; Productividad académica moderna.
        </div>
        <button className="landing-btn" onClick={onStart}>
          Iniciar sesión
        </button>
      </div>
    </div>
  );
}

export default LandingPage;
