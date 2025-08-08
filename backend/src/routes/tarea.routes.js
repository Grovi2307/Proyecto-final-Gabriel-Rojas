const express = require('express');
const router = express.Router();
const tareaCtrl = require('../controllers/tarea.controller');
const auth = require('../middlewares/auth');

// Todas requieren autenticación
router.post('/', auth, tareaCtrl.crear);      // Crear nueva tarea
router.get('/', auth, tareaCtrl.listar);      // Listar tareas
router.put('/:id', auth, tareaCtrl.actualizar); // Actualizar tarea existente
router.delete('/:id', auth, tareaCtrl.eliminar); // Eliminar tarea

module.exports = router;
