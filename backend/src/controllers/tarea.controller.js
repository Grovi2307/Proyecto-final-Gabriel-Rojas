const Tarea = require('../models/tarea.model');

exports.crear = async (req, res) => {
  try {
    const { titulo, descripcion, materia, fecha_entrega, prioridad } = req.body;
    const usuario_id = req.usuario.id;

    if (!titulo) return res.status(400).json({ error: "El título es obligatorio." });

    const id = await Tarea.crear({ usuario_id, titulo, descripcion, materia, fecha_entrega, prioridad });
    res.status(201).json({ ok: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.listar = async (req, res) => {
  try {
    const usuario_id = req.usuario.id;
    const tareas = await Tarea.listarPorUsuario(usuario_id);
    res.json(tareas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const id = req.params.id;
    const usuario_id = req.usuario.id;
    const tarea = await Tarea.buscarPorId(id);

    if (!tarea || tarea.usuario_id !== usuario_id) {
      return res.status(404).json({ error: "Tarea no encontrada." });
    }
    await Tarea.actualizar(id, req.body);
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const id = req.params.id;
    const usuario_id = req.usuario.id;
    const tarea = await Tarea.buscarPorId(id);

    if (!tarea || tarea.usuario_id !== usuario_id) {
      return res.status(404).json({ error: "Tarea no encontrada." });
    }
    await Tarea.eliminar(id);
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
