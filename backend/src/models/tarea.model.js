const db = require('../config/db');

const Tarea = {
  async crear({ usuario_id, titulo, descripcion, materia, fecha_entrega, prioridad, estado = "pendiente" }) {
    const [result] = await db.query(
      'INSERT INTO tareas (usuario_id, titulo, descripcion, materia, fecha_entrega, prioridad, estado) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [usuario_id, titulo, descripcion, materia, fecha_entrega, prioridad, estado]
    );
    return result.insertId;
  },

  async listarPorUsuario(usuario_id) {
    const [rows] = await db.query(
      'SELECT * FROM tareas WHERE usuario_id = ? ORDER BY fecha_creacion DESC',
      [usuario_id]
    );
    return rows;
  },

  async buscarPorId(id) {
    const [rows] = await db.query(
      'SELECT * FROM tareas WHERE id = ?',
      [id]
    );
    return rows[0];
  },

  async actualizar(id, data) {
    // Permitir solo campos válidos
    const permitidos = ["titulo", "descripcion", "materia", "fecha_entrega", "prioridad", "estado"];
    const campos = [];
    const valores = [];
    for (let key in data) {
      if (permitidos.includes(key)) {
        campos.push(`${key} = ?`);
        valores.push(data[key]);
      }
    }
    valores.push(id);
    if (!campos.length) return 0;
    const sql = `UPDATE tareas SET ${campos.join(', ')} WHERE id = ?`;
    const [result] = await db.query(sql, valores);
    return result.affectedRows;
  },

  async eliminar(id) {
    const [result] = await db.query(
      'DELETE FROM tareas WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }
};

module.exports = Tarea;
