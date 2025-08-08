require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./src/config/db'); // ruta ajustada

const app = express();

app.use(cors());
app.use(express.json());

// Cargar rutas de usuario
const usuarioRoutes = require('./src/routes/usuario.routes');
app.use('/api/usuarios', usuarioRoutes);

//tareas
const tareaRoutes = require('./src/routes/tarea.routes');
app.use('/api/tareas', tareaRoutes);

//sesion
const sesionRoutes = require('./src/routes/sesion.routes');
app.use('/api/sesiones', sesionRoutes);

//sitio
const sitioRoutes = require('./src/routes/sitio.routes');
app.use('/api/sitios', sitioRoutes);

//historial
const historialRoutes = require('./src/routes/historial.routes');
app.use('/api/historial', historialRoutes);

//estadistica
const estadisticaRoutes = require('./src/routes/estadistica.routes');
app.use('/api/estadisticas', estadisticaRoutes);




// Ruta simple para probar la conexión a la base de datos
app.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT 1 + 1 AS result');
    res.json({ ok: true, mysql: rows[0].result });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

// Ruta de test para verificar carga de rutas
app.get('/api/usuarios/test', (req, res) => {
  res.json({ msg: "Ruta de usuarios activa!" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
