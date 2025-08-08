const db = require('../config/db');

const Usuario = {
  async crear({  email, password_hash }) {
    const [result] = await db.query(
      'INSERT INTO usuarios (nombre, email, password_hash) VALUES (?, ?, ?)',
      [ email, password_hash]
    );
    return result.insertId;
  },

  // Solo selecciona los campos necesarios
  

  async buscarPorEmail(email) {
  const [rows] = await db.query(
    'SELECT * FROM usuarios WHERE email = ?',
    [email]
  );
  return rows[0];
},

  async buscarPorId(id) {
    const [rows] = await db.query(
      'SELECT id, nombre, email, fecha_registro FROM usuarios WHERE id = ?',
      [id]
    );
    return rows[0];
  },
};

module.exports = Usuario;
