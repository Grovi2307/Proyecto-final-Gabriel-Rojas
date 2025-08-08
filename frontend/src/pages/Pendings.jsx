import React, { useState, useEffect } from "react";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";


import {
  getTareas, crearTarea, eliminarTarea, actualizarTarea
} from "../services/api";
import TareaList from "../components/TareaList";
import TareaForm from "../components/TareaForm";

export default function Pendings({ usuario, token }) {

    const { logout } = useAuth();
    const navigate = useNavigate();
    

  // ---------- ESTADO TAREAS ----------
  const [tareas, setTareas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tareaActual, setTareaActual] = useState(null);

  // ---------- CARGAR TAREAS ----------
  useEffect(() => {
    async function fetchTareas() {
      setLoading(true);
      setError(null);
      try {
        const data = await getTareas(token);
        setTareas(data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchTareas();
  }, [token]);

  // ---------- HANDLERS TAREAS ----------
  async function handleGuardarTarea(tareaData) {
    try {
      if (tareaActual) {
        // Si hay tareaActual, es edición
        await actualizarTarea(tareaActual.id, tareaData, token);
        setTareas((ts) =>
          ts.map((t) =>
            t.id === tareaActual.id ? { ...t, ...tareaData } : t
          )
        );
        setTareaActual(null);
      } else {
        // Si no, es nueva
        const creada = await crearTarea(tareaData, token);
        setTareas((ts) => [...ts, { ...tareaData, ...creada }]);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleEliminarTarea(id) {
    try {
      await eliminarTarea(id, token);
      setTareas((t) => t.filter((tarea) => tarea.id !== id));
      if (tareaActual && tareaActual.id === id) setTareaActual(null);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEditarTarea(tarea) {
    setTareaActual(tarea);
  }
  function handleCancelarEdicion() {
    setTareaActual(null);
  }

    function handleLogout() {
    logout();
    window.location.href = "/";
  }

  return (
    <div style={{
      width: "100%",
      margin: "auto",
      display: "flex",
      flexDirection: "column",
      gap: "30px"
    }}>
      <header>
        <button
          style={{
            position: "absolute", left: 24, top: 20,
            background: "#4788ff", color: "#fff", border: "none",
            borderRadius: "8px", padding: "0.4em 1.1em",
            fontWeight: 700, cursor: "pointer"
          }}
          onClick={() => navigate("/dashboard")}
        >
          Volver
        </button>
        <div className="header-title">Asistproductivity</div>
        <button
          style={{
            position: "absolute", right: 24, top: 20,
            background: "#4788ff", color: "#fff", border: "none",
            borderRadius: "8px", padding: "0.4em 1.1em",
            fontWeight: 700, cursor: "pointer"
          }}
          onClick={handleLogout}
        >
          Cerrar sesión
        </button>
      </header>
      <div className="main-container"
                style={{
                  top: "80px",
                  width: "100%",
                  margin: "auto",
                  justifyContent: "center",
                  display: "flex",
                  flexDirection:"column",
                  alignItems: "center",
                  textAlign:"center"
                }}
              >

              
      <h2 style={{ textAlign: "center", color: "#2563eb" }}>Tus tareas pendientes</h2>
      <div style={{  }}>
        <TareaForm
          onGuardar={handleGuardarTarea}
          tareaActual={tareaActual}
          onCancelar={tareaActual ? handleCancelarEdicion : undefined}
        />
        <TareaList
          tareas={tareas}
          onEditar={handleEditarTarea}
          onEliminar={handleEliminarTarea}
        />
        {loading && <div className="empty">Cargando tareas...</div>}
        {error && <div className="error">{error}</div>}
      </div>
      </div>
    </div>
  );

}
