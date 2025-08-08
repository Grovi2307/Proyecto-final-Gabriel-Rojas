const db = require('../config/db');

const Historial = {
  async crear({ usuario_id, sesion_id, sitio_id }) {
    const [result] = await db.query(
      'INSERT INTO historial_bloqueo (usuario_id, sesion_id, sitio_id) VALUES (?, ?, ?)',
      [usuario_id, sesion_id, sitio_id]
    );
    return result.insertId;
  },

  async listarPorUsuario(usuario_id) {
    const [rows] = await db.query(
      `SELECT h.*, s.url AS sitio_url, se.inicio AS sesion_inicio
       FROM historial_bloqueo h
       JOIN sitios_bloqueados s ON h.sitio_id = s.id
       JOIN sesiones se ON h.sesion_id = se.id
       WHERE h.usuario_id = ?
       ORDER BY h.fecha_bloqueo DESC`,
      [usuario_id]
    );
    return rows;
  }
};

module.exports = Historial;
