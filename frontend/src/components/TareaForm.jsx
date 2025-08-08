import React, { useState, useEffect } from "react";

// Formulario para agregar o editar una tarea.
function TareaForm({ onGuardar, tareaActual, onCancelar }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [materia, setMateria] = useState("");
  const [fechaEntrega, setFechaEntrega] = useState("");
  const [prioridad, setPrioridad] = useState("media");

  useEffect(() => {
    if (tareaActual) {
      setTitulo(tareaActual.titulo || "");
      setDescripcion(tareaActual.descripcion || "");
      setMateria(tareaActual.materia || "");
      setFechaEntrega(tareaActual.fecha_entrega || "");
      setPrioridad(tareaActual.prioridad || "media");
    } else {
      setTitulo("");
      setDescripcion("");
      setMateria("");
      setFechaEntrega("");
      setPrioridad("media");
    }
  }, [tareaActual]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar({
      titulo,
      descripcion,
      materia,
      fecha_entrega: fechaEntrega,
      prioridad,
    });
  };

  // ---- ESTILOS ----
  const flexCenter = {
    minHeight: "70vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "transparent"
  };
  const formBox = {
    background: "#f9fafc",
    borderRadius: 16,
    padding: "2.3em 1.7em 1.7em 1.7em",
    boxShadow: "0 3px 24px #2563eb16",
    maxWidth: 460,
    minWidth: 330,
    width: "100%",
    margin: "2em auto",
    border: "1.5px solid #dbeafe",
    position: "relative"
  };
  const label = {
    color: "#2563eb",
    fontWeight: 700,
    marginBottom: 6,
    display: "block"
  };
  const input = {
    width: "90%",
    padding: "0.8em",
    marginBottom: "1.2em",
    borderRadius: 9,
    border: "1.2px solid #e0e7ef",
    outline: "none",
    fontSize: "1em",
    background: "#fff"
  };
  const textarea = {
    ...input,
    minHeight: 60,
    resize: "vertical"
  };
  const select = {
    ...input,
    width: "100%"
  };
  const button = {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 9,
    padding: "0.8em 1.5em",
    fontWeight: 700,
    fontSize: "1.08em",
    marginTop: "0.5em",
    cursor: "pointer",
    transition: "background 0.2s",
    boxShadow: "0 2px 8px #2563eb14"
  };
  const cancelBtn = {
    ...button,
    background: "#eee",
    color: "#2563eb",
    marginLeft: "1em",
    border: "1.3px solid #2563eb"
  };

  // --- AQUÍ el centrado ---
  return (
    <div style={flexCenter}>
      <div style={formBox}>
        <h3 style={{
          textAlign: "center",
          color: "#2563eb",
          fontWeight: 900,
          marginBottom: 24
        }}>
          {tareaActual ? "Editar tarea" : "Agregar nueva tarea"}
        </h3>
        <form onSubmit={handleSubmit} autoComplete="off">
          <div>
            <label style={label}>Título:</label>
            <input
              style={input}
              type="text"
              value={titulo}
              onChange={e => setTitulo(e.target.value)}
              required
              placeholder="Título de la tarea"
            />
          </div>
          <div>
            <label style={label}>Descripción:</label>
            <textarea
              style={textarea}
              value={descripcion}
              onChange={e => setDescripcion(e.target.value)}
              placeholder="Detalles o instrucciones"
            />
          </div>
          <div>
            <label style={label}>Materia:</label>
            <input
              style={input}
              type="text"
              value={materia}
              onChange={e => setMateria(e.target.value)}
              placeholder="Nombre de la materia"
            />
          </div>
          <div>
            <label style={label}>Fecha de entrega:</label>
            <input
              style={input}
              type="date"
              value={fechaEntrega}
              onChange={e => setFechaEntrega(e.target.value)}
            />
          </div>
          <div>
            <label style={label}>Prioridad:</label>
            <select
              style={select}
              value={prioridad}
              onChange={e => setPrioridad(e.target.value)}
            >
              <option value="baja">Baja</option>
              <option value="media">Media</option>
              <option value="alta">Alta</option>
            </select>
          </div>
          <div style={{ textAlign: "center" }}>
            <button type="submit" style={button}>
              {tareaActual ? "Actualizar" : "Agregar"}
            </button>
            {onCancelar && (
              <button
                type="button"
                onClick={onCancelar}
                style={cancelBtn}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default TareaForm;
