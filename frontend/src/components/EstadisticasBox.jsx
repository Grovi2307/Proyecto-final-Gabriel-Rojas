import React from "react";

// Componente para mostrar las estadísticas generales del usuario.
// Props: estadisticas (objeto con datos de resumen)
function EstadisticasBox({ estadisticas }) {
  if (!estadisticas)
    return <div className="empty">No hay estadísticas para mostrar.</div>;

  return (
    <div className="estadisticas-box">
      <h3>Resumen de productividad</h3>
      <div className="estadisticas-grid">
        <div>
          <strong>{estadisticas.tiempo_total_min || 0}</strong>
          <span>minutos de estudio</span>
        </div>
        <div>
          <strong>{estadisticas.sesiones_realizadas || 0}</strong>
          <span>sesiones realizadas</span>
        </div>
        <div>
          <strong>{estadisticas.tareas_completadas || 0}</strong>
          <span>tareas completadas</span>
        </div>
        <div>
          <strong>{estadisticas.sitios_bloqueados || 0}</strong>
          <span>sitios bloqueados</span>
        </div>
        <div>
          <strong>{estadisticas.registros_historial || 0}</strong>
          <span>bloqueos registrados</span>
        </div>
      </div>
    </div>
  );
}

export default EstadisticasBox;
