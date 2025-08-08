const express = require('express');
const router = express.Router();
const estadisticaCtrl = require('../controllers/estadistica.controller');
const auth = require('../middlewares/auth');

// Endpoint único para resumen
router.get('/resumen', auth, estadisticaCtrl.resumen);

module.exports = router;
