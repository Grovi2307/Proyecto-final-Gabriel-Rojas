const Sitio = require('../models/sitio.model');

exports.crear = async (req, res) => {
  try {
    const { url, descripcion } = req.body;
    const usuario_id = req.usuario.id;
    if (!url) return res.status(400).json({ error: "La URL es obligatoria." });

    const id = await Sitio.crear({ usuario_id, url, descripcion });
    res.status(201).json({ ok: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.listar = async (req, res) => {
  try {
    const usuario_id = req.usuario.id;
    const sitios = await Sitio.listarPorUsuario(usuario_id);
    res.json(sitios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const id = req.params.id;
    const usuario_id = req.usuario.id;
    const sitio = await Sitio.buscarPorId(id);

    if (!sitio || sitio.usuario_id !== usuario_id) {
      return res.status(404).json({ error: "Sitio no encontrado." });
    }
    await Sitio.actualizar(id, req.body);
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminar = async (req, res) => {
  try {
    const id = req.params.id;
    const usuario_id = req.usuario.id;
    const sitio = await Sitio.buscarPorId(id);

    if (!sitio || sitio.usuario_id !== usuario_id) {
      return res.status(404).json({ error: "Sitio no encontrado." });
    }
    await Sitio.eliminar(id);
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
