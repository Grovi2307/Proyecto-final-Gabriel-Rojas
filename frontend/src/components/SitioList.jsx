import React, { useState } from "react";

// Componente para mostrar y agregar sitios bloqueados.
// Props: sitios (array), onAgregar (función), onEliminar (función)
function SitioList({ sitios, onAgregar, onEliminar }) {
  const [url, setUrl] = useState("");
  const [descripcion, setDescripcion] = useState("");

  // Al enviar el formulario, llama a onAgregar con los datos.
  const handleAgregar = (e) => {
    e.preventDefault();
    if (url) {
      onAgregar({ url, descripcion });
      setUrl("");
      setDescripcion("");
    }
  };

  return (
    <div className="sitio-list">
      <h3>Sitios bloqueados</h3>
      {/* Formulario para agregar nuevo sitio */}
      <form onSubmit={handleAgregar} className="add-sitio-form">
        <input
          type="text"
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="URL a bloquear (ej: youtube.com)"
          required
        />
        <input
          type="text"
          value={descripcion}
          onChange={e => setDescripcion(e.target.value)}
          placeholder="Descripción (opcional)"
        />
        <button type="submit">Agregar</button>
      </form>

      {/* Tabla de sitios bloqueados */}
      <table>
        <thead>
          <tr>
            <th>URL</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {sitios && sitios.length > 0 ? (
            sitios.map((sitio) => (
              <tr key={sitio.id}>
                <td>{sitio.url}</td>
                <td>{sitio.descripcion || "—"}</td>
                <td>
                  <button
                    className="danger"
                    onClick={() => onEliminar(sitio.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3} className="empty">
                No tienes sitios bloqueados aún.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default SitioList;
