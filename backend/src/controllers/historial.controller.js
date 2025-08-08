const Historial = require('../models/historial.model');

exports.crear = async (req, res) => {
  try {
    const { sesion_id, sitio_id } = req.body;
    const usuario_id = req.usuario.id;
    if (!sesion_id || !sitio_id) return res.status(400).json({ error: "Faltan datos obligatorios." });

    const id = await Historial.crear({ usuario_id, sesion_id, sitio_id });
    res.status(201).json({ ok: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.listar = async (req, res) => {
  try {
    const usuario_id = req.usuario.id;
    const historial = await Historial.listarPorUsuario(usuario_id);
    res.json(historial);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
