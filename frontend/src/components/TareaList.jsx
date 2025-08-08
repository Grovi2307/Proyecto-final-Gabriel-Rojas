import React from "react";

// Componente para mostrar la lista de tareas.
// Recibe por props: tareas (array), onEditar (función), onEliminar (función)
function TareaList({ tareas, onEditar, onEliminar }) {
  // Si no hay tareas, muestra mensaje vacío.
  if (!tareas || tareas.length === 0)
    return <div className="empty">No tienes tareas registradas.</div>;

  return (
    <div className="tarea-list">
      <h3>Tus Tareas</h3>
      <table>
        <thead>
          <tr>
            <th>Título</th>
            <th>Materia</th>
            <th>Entrega</th>
            <th>Prioridad</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {/* Recorre las tareas y genera una fila por cada una */}
          {tareas.map((tarea) => (
            <tr key={tarea.id}>
              <td>{tarea.titulo}</td>
              <td>{tarea.materia || "—"}</td>
              <td>{tarea.fecha_entrega || "—"}</td>
              <td>
                <span className={`prio prio-${tarea.prioridad}`}>{tarea.prioridad}</span>
              </td>
              <td>
                <span className={`estado est-${tarea.estado}`}>{tarea.estado}</span>
              </td>
              <td>
                <button onClick={() => onEditar(tarea)}>Editar</button>
                <button onClick={() => onEliminar(tarea.id)} className="danger">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TareaList;
