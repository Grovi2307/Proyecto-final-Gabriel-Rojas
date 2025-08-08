import React from "react";

// Componente para mostrar el historial de bloqueos de sitios
// Props: historial (array de registros)
function HistorialList({ historial }) {
  if (!historial || historial.length === 0)
    return <div className="empty">No hay registros de bloqueo aún.</div>;

  return (
    <div className="historial-list">
      <h3>Historial de bloqueo de sitios</h3>
      <table>
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Sitio</th>
            <th>Sesión</th>
          </tr>
        </thead>
        <tbody>
          {historial.map((item) => (
            <tr key={item.id}>
              <td>{item.fecha_bloqueo ? item.fecha_bloqueo.replace("T", " ").substring(0, 16) : "—"}</td>
              <td>{item.sitio_url || item.sitio_id || "—"}</td>
              <td>{item.sesion_inicio ? item.sesion_inicio.replace("T", " ").substring(0, 16) : item.sesion_id || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default HistorialList;
