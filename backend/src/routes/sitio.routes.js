const express = require('express');
const router = express.Router();
const sitioCtrl = require('../controllers/sitio.controller');
const auth = require('../middlewares/auth');

// Todas requieren autenticación
router.post('/', auth, sitioCtrl.crear);
router.get('/', auth, sitioCtrl.listar);
router.put('/:id', auth, sitioCtrl.actualizar);
router.delete('/:id', auth, sitioCtrl.eliminar);

module.exports = router;
