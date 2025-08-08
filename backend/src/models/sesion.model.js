const db = require('../config/db');

const Sesion = {
  async crear({ usuario_id, tarea_id, inicio, fin, ciclos_pomodoro, duracion }) {
    const [result] = await db.query(
      'INSERT INTO sesiones (usuario_id, tarea_id, inicio, fin, ciclos_pomodoro, duracion) VALUES (?, ?, ?, ?, ?, ?)',
      [usuario_id, tarea_id, inicio, fin, ciclos_pomodoro, duracion]
    );
    return result.insertId;
  },

  async listarPorUsuario(usuario_id) {
    const [rows] = await db.query(
      `SELECT s.*, t.titulo AS tarea_titulo
       FROM sesiones s
       LEFT JOIN tareas t ON s.tarea_id = t.id
       WHERE s.usuario_id = ?
       ORDER BY s.inicio DESC`,
      [usuario_id]
    );
    return rows;
  },

  async buscarPorId(id) {
    const [rows] = await db.query(
      'SELECT * FROM sesiones WHERE id = ?',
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
    const sql = `UPDATE sesiones SET ${campos.join(', ')} WHERE id = ?`;
    const [result] = await db.query(sql, valores);
    return result.affectedRows;
  },

  async eliminar(id) {
    const [result] = await db.query(
      'DELETE FROM sesiones WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }
};

module.exports = Sesion;
