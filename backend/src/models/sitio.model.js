const db = require('../config/db');

const Sitio = {
  async crear({ usuario_id, url, descripcion }) {
    const [result] = await db.query(
      'INSERT INTO sitios_bloqueados (usuario_id, url, descripcion) VALUES (?, ?, ?)',
      [usuario_id, url, descripcion]
    );
    return result.insertId;
  },

  async listarPorUsuario(usuario_id) {
    const [rows] = await db.query(
      'SELECT * FROM sitios_bloqueados WHERE usuario_id = ? AND activo = 1 ORDER BY fecha_agregado DESC',
      [usuario_id]
    );
    return rows;
  },

  async buscarPorId(id) {
    const [rows] = await db.query(
      'SELECT * FROM sitios_bloqueados WHERE id = ?',
      [id]
    );
    return rows[0];
  },

  async actualizar(id, data) {
    const campos = [];
    const valores = [];
    for (let key in data) {
      campos.push(`${key} = ?`);
      valores.push(data[key]);
    }
    valores.push(id);
    const sql = `UPDATE sitios_bloqueados SET ${campos.join(', ')} WHERE id = ?`;
    const [result] = await db.query(sql, valores);
    return result.affectedRows;
  },

  async eliminar(id) {
    // Opción 1: Eliminación lógica (marcar como inactivo)
    const [result] = await db.query(
      'UPDATE sitios_bloqueados SET activo = 0 WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }
};

module.exports = Sitio;
