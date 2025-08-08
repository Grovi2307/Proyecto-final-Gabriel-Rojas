const express = require('express');
const router = express.Router();
const historialCtrl = require('../controllers/historial.controller');
const auth = require('../middlewares/auth');

router.post('/', auth, historialCtrl.crear);
router.get('/', auth, historialCtrl.listar);

module.exports = router;
