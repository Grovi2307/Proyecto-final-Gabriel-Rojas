const express = require('express');
const router = express.Router();
const sesionCtrl = require('../controllers/sesion.controller');
const auth = require('../middlewares/auth');

// Todas las rutas requieren autenticación
router.post('/', auth, sesionCtrl.crear);
router.get('/', auth, sesionCtrl.listar);
router.put('/:id', auth, sesionCtrl.actualizar);
router.delete('/:id', auth, sesionCtrl.eliminar);

module.exports = router;
