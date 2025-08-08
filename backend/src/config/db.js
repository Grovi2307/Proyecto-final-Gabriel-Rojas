require('dotenv').config();
const mysql = require('mysql2');

// Crear conexión pool para manejar múltiples conexiones simultáneas
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Prueba la conexión al iniciar
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Error al conectar a MySQL:', err.message);
  } else {
    console.log('✅ Conexión exitosa a MySQL');
    connection.release(); // Liberar conexión de prueba
  }
});

// Exportar el pool para usar en otros módulos
module.exports = pool.promise();
