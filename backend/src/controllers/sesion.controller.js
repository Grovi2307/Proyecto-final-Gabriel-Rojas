const Sesion = require('../models/sesion.model');

exports.crear = async (req, res) => {
  try {
    const { tarea_id, inicio, fin, ciclos_pomodoro, duracion } = req.body;
    const usuario_id = req.usuario.id;
    if (!inicio || !fin) return res.status(400).json({ error: "Inicio y fin son obligatorios." });

    const id = await Sesion.crear({ usuario_id, tarea_id, inicio, fin, ciclos_pomodoro, duracion });
    res.status(201).json({ ok: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.listar = async (req, res) => {
  try {
    const usuario_id = req.usuario.id;
    const sesiones = await Sesion.listarPorUsuario(usuario_id);
    res.json(sesiones);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const id = req.params.id;
    const usuario_id = req.usuario.id;
    const sesion = await Sesion.buscarPorId(id);
    if (!sesion || sesion.usuario_id !== usuario_id) {
      return res.status(404).json({ error: "Sesión no encontrada." });
    }
    await Sesion.actualizar(id, req.body);
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const id = req.params.id;
    const usuario_id = req.usuario.id;
    const sesion = await Sesion.buscarPorId(id);
    if (!sesion || sesion.usuario_id !== usuario_id) {
      return res.status(404).json({ error: "Sesión no encontrada." });
    }
    await Sesion.eliminar(id);
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
