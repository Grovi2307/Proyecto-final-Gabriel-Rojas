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


export default function Dashboard({ usuario, token, onLogout  }) {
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
    async function fetchTareas() {
      setLoading(true); setError(null);
      try {
        const data = await getTareas(token);
        setTareas(data || []);
      } catch (err) { setError(err.message); }
      finally { setLoading(false); }
    }
    fetchTareas();
  }, [token]);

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

  useEffect(() => {
    async function fetchSitios() {
      setSitiosLoading(true); setSitiosError(null);
      try {
        const data = await getSitios(token);
        setSitios(data || []);
      } catch (err) { setSitiosError(err.message); }
      finally { setSitiosLoading(false); }
    }
    fetchSitios();
  }, [token]);

  // ---------- HANDLERS TAREAS ----------
  async function handleGuardarTarea(tareaData) {
    try {
      if (tareaActual) {
        await actualizarTarea(tareaActual.id, tareaData, token);
        setTareas(ts => ts.map(t => t.id === tareaActual.id ? { ...t, ...tareaData } : t));
        setTareaActual(null);
      } else {
        const creada = await crearTarea(tareaData, token);
        setTareas(ts => [...ts, { ...tareaData, ...creada }]);
      }
    } catch (err) { setError(err.message); }
  }
  async function handleEliminarTarea(id) {
    try {
      await eliminarTarea(id, token);
      setTareas(t => t.filter(tarea => tarea.id !== id));
      if (tareaActual && tareaActual.id === id) setTareaActual(null);
    } catch (err) { setError(err.message); }
  }
  function handleEditarTarea(tarea) { setTareaActual(tarea); }
  function handleCancelarEdicion() { setTareaActual(null); }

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

  // ---------- HANDLERS SITIOS ----------
  async function handleAgregarSitio(nuevoSitio) {
    try {
      const created = await crearSitio(nuevoSitio, token);
      setSitios(s => [...s, { ...nuevoSitio, ...created }]);
    } catch (err) { setSitiosError(err.message); }
  }
  async function handleEliminarSitio(id) {
    try {
      await eliminarSitio(id, token);
      setSitios(s => s.filter(sitio => sitio.id !== id));
    } catch (err) { setSitiosError(err.message); }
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
        
        <div className="header-title">ASISTPRODUCTIVITY</div>
        <button style={{
          position: "absolute", right: 24, top: 20,
          background: "#4788ff", color: "#fff", border: "none",
          borderRadius: "8px", padding: "0.4em 1.1em",
          fontWeight: 700, cursor: "pointer"
        }} onClick={onLogout}>Cerrar sesión</button>
      </header>
      {/* --- Sección Visual --- */}
      <div style={{
        width: "90%",
        marginTop: "120px",
        marginLeft:"auto",
        marginRight:"auto",
        background: "#fff",
        borderRadius: "14px",
        boxShadow: "0 2px 24px #4788ff22",
        padding: "2em 2em 2em 2em",
        textAlign: "center"
      }}>
        <h1 style={{
          color: "#2563eb",
          fontWeight: 900,
          fontSize: "2.1em",
          marginBottom: "0.4em"
        }}>
          ¡Bienvenido, {usuario?.nombre || "Usuario"}!
        </h1>
        {/* --- TOKEN Y BOTÓN COPIAR --- */}
        <div style={{ marginBottom: "1em" }}>
          <button
            onClick={() => {
              navigator.clipboard.writeText(token);
              setCopiado(true);
              setTimeout(() => setCopiado(false), 2000);
            }}
            style={{
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: 7,
              padding: "0.5em 1.2em",
              fontWeight: 700,
              cursor: "pointer",
              marginBottom: 6
            }}>
            Copiar token para la extensión
          </button>
          <div style={{ fontSize: 14, color: copiado ? "#22c55e" : "#2563eb" }}>
            {copiado
              ? "¡Token copiado! Pégalo en la extensión de Google para bloquear los sitios."
              : "Pega el token en la extensión para activar el bloqueo Pomodoro."}
          </div>
        </div>

        <h2 style={{
          color: "#4788ff",
          fontWeight: 600,
          fontSize: "1.3em",
          marginBottom: "1.6em"
        }}>
          Tu panel de productividad está listo 🚀
        </h2>
        <div style={{
          color: "#4c5c7a",
          fontSize: "1.15em",
          marginBottom: "1.5em"
        }}>
          Desde aquí podrás gestionar tus tareas, controlar tus sesiones de estudio Pomodoro,<br />
          bloquear sitios distractores, visualizar estadísticas y más.<br />
          <br />
          <span style={{ color: "#2563eb", fontWeight: 700 }}>
            ¡Comienza a organizar tu día y maximiza tu enfoque!
          </span>
        </div>

        <div style={{
          display: "flex", gap: "1.6em", flexWrap: "wrap", justifyContent: "center"
        }}>
          <div
            style={{
              minWidth: 180, background: "#f5f9ff", borderRadius: 12, padding: "1.1em 1.2em", boxShadow: "0 1px 6px #2563eb14"
            }}
            onClick={() => navigate("/pendings")}
          >
            <span role="img" aria-label="Tareas" style={{ fontSize: 28 }}>📝</span>
            <div style={{ fontWeight: 700, color: "#2563eb" }}>Tareas</div>
            <div style={{ color: "#4c5c7a", fontSize: "0.98em" }}>Agrega, edita y marca tus pendientes</div>
          </div>
          <div style={{
            minWidth: 180, background: "#f5f9ff", borderRadius: 12, padding: "1.1em 1.2em", boxShadow: "0 1px 6px #2563eb14"
          }}
           onClick={() => navigate("/pomodoro")}
           >
            <span role="img" aria-label="Sesiones" style={{ fontSize: 28 }}>⏳</span>
            <div style={{ fontWeight: 700, color: "#2563eb" }}>Sesiones Pomodoro</div>
            <div style={{ color: "#4c5c7a", fontSize: "0.98em" }}>Controla tu tiempo y tu enfoque</div>
          </div>
          <div style={{
            minWidth: 180, background: "#f5f9ff", borderRadius: 12, padding: "1.1em 1.2em", boxShadow: "0 1px 6px #2563eb14"
          }}
          onClick={() => navigate("/blockedSites")}
          >
            <span role="img" aria-label="Sitios" style={{ fontSize: 28 }}>🚫</span>
            <div style={{ fontWeight: 700, color: "#2563eb", justifyContent: "center" }}>Sitios bloqueados</div>
            <div style={{ color: "#4c5c7a", fontSize: "0.98em" }}>Evita distracciones con 1 clic</div>
          </div>
        </div>
        <div style={{
          marginTop: "2.7em", color: "#4c5c7a", fontSize: "0.97em", opacity: 0.75
        }}>
          Próximamente: <b>historial</b> y <b>estadísticas</b> visuales de tu avance.
        </div>
      </div>

      
    </div>
   
  );
}
