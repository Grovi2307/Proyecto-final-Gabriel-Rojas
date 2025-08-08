import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getSitios, crearSitio, eliminarSitio
} from "../services/api";
import SitioList from "../components/SitioList";
import useAuth from "../hooks/useAuth";

export default function BlockedSites({ usuario, token }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [sitios, setSitios] = useState([]);
  const [sitiosLoading, setSitiosLoading] = useState(true);
  const [sitiosError, setSitiosError] = useState(null);

  // Cargar sitios al iniciar
  useEffect(() => {
    async function fetchSitios() {
      setSitiosLoading(true);
      setSitiosError(null);
      try {
        const data = await getSitios(token);
        setSitios(data || []);
      } catch (err) {
        setSitiosError(err.message);
      } finally {
        setSitiosLoading(false);
      }
    }
    fetchSitios();
  }, [token]);

  // Handlers
  async function handleAgregarSitio(nuevoSitio) {
    try {
      const created = await crearSitio(nuevoSitio, token);
      setSitios((s) => [...s, { ...nuevoSitio, ...created }]);
    } catch (err) {
      setSitiosError(err.message);
    }
  }
  async function handleEliminarSitio(id) {
    try {
      await eliminarSitio(id, token);
      setSitios((s) => s.filter((sitio) => sitio.id !== id));
    } catch (err) {
      setSitiosError(err.message);
    }
  }
  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div style={{
      width: "100%", margin: "auto",
      display: "flex", flexDirection: "column", gap: "30px"
    }}>
      <header>
        <button style={{
          position: "absolute", left: 24, top: 20,
          background: "#4788ff", color: "#fff", border: "none",
          borderRadius: "8px", padding: "0.4em 1.1em",
          fontWeight: 700, cursor: "pointer"
        }} onClick={() => navigate("/dashboard")}>Volver</button>
        <div className="header-title">Asistproductivity</div>
        <button style={{
          position: "absolute", right: 24, top: 20,
          background: "#4788ff", color: "#fff", border: "none",
          borderRadius: "8px", padding: "0.4em 1.1em",
          fontWeight: 700, cursor: "pointer"
        }} onClick={handleLogout}>Cerrar sesión</button>
      </header>
      <div className="main-container"
        style={{
          top: "80px", width: "100%", margin: "auto",
          justifyContent: "center", display: "flex",
          flexDirection: "column", alignItems: "center", textAlign: "center"
        }}>
        <div style={{ margin: "2.5em 0", textAlign:"center" }}>
          <h2 style={{ color: "#2563eb", marginBottom: "0.9em" }}>Sitios bloqueados</h2>
          {!sitiosLoading && sitios.length === 0 && (
            <div style={{ color: "#aaa", fontStyle: "italic", margin: "1em 0" }}>
              No tienes sitios bloqueados aún.
            </div>
          )}
          <SitioList sitios={sitios} onAgregar={handleAgregarSitio} onEliminar={handleEliminarSitio} />
          {sitiosLoading && <div className="empty">Cargando sitios...</div>}
          {sitiosError && <div className="error">{sitiosError}</div>}
        </div>
      </div>
    </div>
  );
}
