import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getTareas, crearTarea, eliminarTarea, actualizarTarea,
  getSesiones, crearSesion, eliminarSesion,
  getSitios, crearSitio, eliminarSitio
} from "../services/api";
import TareaList from "../components/TareaList";
import TareaForm from "../components/TareaForm";
import SesionList from "../components/SesionList";
import SitioList from "../components/SitioList";
import PomodoroTimer from "../components/PomodoroTimer";


export default function Pomodoro({ usuario, token }) {
  const navigate = useNavigate();


  function handleLogout() {
    setIsAuth(false);
    setUsuario(null);
    setToken("");
  }


  const [isAuth, setIsAuth] = useState(false);

  // ---------- ESTADOS PRINCIPALES ----------
  // Tareas
  const [tareas, setTareas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tareaActual, setTareaActual] = useState(null);
  // Sesiones Pomodoro

  const [sesiones, setSesiones] = useState([]);
  const [sesionLoading, setSesionLoading] = useState(false);
  const [sesionError, setSesionError] = useState(null);
  // Sitios bloqueados
  const [sitios, setSitios] = useState([]);
  const [sitiosLoading, setSitiosLoading] = useState(true);
  const [sitiosError, setSitiosError] = useState(null);
  // Token copiado
  const [copiado, setCopiado] = useState(false);

  // ---------- CARGA DE DATOS (al entrar o cambiar usuario/token) ----------

  useEffect(() => {
    async function fetchSesiones() {
      setSesionLoading(true); setSesionError(null);
      try {
        const data = await getSesiones(token);
        setSesiones(data || []);
      } catch (err) { setSesionError(err.message); }
      finally { setSesionLoading(false); }
    }
    fetchSesiones();
  }, [token]);


  // ---------- HANDLERS SESIONES ----------
  async function handleAgregarSesion(nuevaSesion) {
    try {
      const created = await crearSesion(nuevaSesion, token);
      setSesiones(s => [...s, { ...nuevaSesion, ...created }]);
    } catch (err) { setSesionError(err.message); }
  }
  async function handleEliminarSesion(id) {
    try {
      await eliminarSesion(id, token);
      setSesiones(s => s.filter(sesion => sesion.id !== id));
    } catch (err) { setSesionError(err.message); }
  }
  // Handler Pomodoro: Guarda la sesión y refresca el historial
  async function handlePomodoroSesionCompletada(datosSesion) {
    setSesionLoading(true); setSesionError(null);
    try {
      await crearSesion(datosSesion, token);
      const sesionesActualizadas = await getSesiones(token);
      setSesiones(sesionesActualizadas || []);
      alert("¡Sesión Pomodoro completada y guardada!");
    } catch (err) { setSesionError(err.message); }
    finally { setSesionLoading(false); }
  }

 

  // ---------- RENDER ----------
  return (
    <div style={{
      width:"100%",
      margin: "auto",
      display: "flex",
      flexDirection: "column",
      gap: "70px"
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


      {/* --- Sección Funcional de Sesiones Pomodoro --- */}
      <div style={{ margin: "2.5em 0", textAlign:"center" }}>
        <h2 style={{ color: "#2563eb", marginBottom: "0.9em" }}>Sesiones Pomodoro</h2>
        <PomodoroTimer onSessionComplete={handlePomodoroSesionCompletada} />
        <SesionList sesiones={sesiones} onEliminar={handleEliminarSesion} />
        {sesionLoading && <div className="empty">Cargando sesiones...</div>}
        {sesionError && <div className="error">{sesionError}</div>}
      </div>

      
    </div>
   
  );
}
