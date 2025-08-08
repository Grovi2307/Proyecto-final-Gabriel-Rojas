// src/components/SesionList.jsx
import React from "react";

// sesiones: array de objetos { id, inicio, fin, duracion, estado }
// onEliminar: función opcional para eliminar una sesión

export default function SesionList({ sesiones, onEliminar }) {
  if (!sesiones || sesiones.length === 0)
    return <div className="empty" style={{ textAlign: "center", margin: "1.2em 0" }}>
      No tienes sesiones registradas.
    </div>;

  return (
    <div style={{
      maxWidth: 620,
      margin: "1em auto 0 auto",
      background: "#fff",
      borderRadius: 14,
      boxShadow: "0 2px 12px #2563eb11",
      padding: "1.2em 1em"
    }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "1.06em" }}>
        <thead>
          <tr style={{ color: "#2563eb", fontWeight: 700 }}>
            <th style={{ padding: "7px" }}>Fecha</th>
            <th>Inicio</th>
            <th>Fin</th>
            <th>Duración</th>
            <th>Estado</th>
            {onEliminar && <th>Acción</th>}
          </tr>
        </thead>
        <tbody>
          {sesiones.map(s => (
            <tr key={s.id} style={{ textAlign: "center" }}>
              <td>{s.inicio ? s.inicio.slice(0, 10) : "—"}</td>
              <td>{s.inicio ? s.inicio.slice(11, 16) : "—"}</td>
              <td>{s.fin ? s.fin.slice(11, 16) : "—"}</td>
              <td>{s.duracion ? `${s.duracion} min` : "—"}</td>
              <td>
                <span style={{
                  color: s.estado === "completada" ? "#22c55e" : "#f59e42",
                  fontWeight: 700
                }}>
                  {s.estado === "completada" ? "Completada" : "Pendiente"}
                </span>
              </td>
              {onEliminar &&
                <td>
                  <button
                    onClick={() => onEliminar(s.id)}
                    style={{
                      background: "#ef4444",
                      color: "#fff",
                      border: "none",
                      borderRadius: 7,
                      padding: "0.25em 1em",
                      fontWeight: 700,
                      cursor: "pointer"
                    }}>
                    Eliminar
                  </button>
                </td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
