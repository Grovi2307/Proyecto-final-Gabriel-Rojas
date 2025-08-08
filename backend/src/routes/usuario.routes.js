const express = require('express');
const router = express.Router();
const usuarioCtrl = require('../controllers/usuario.controller');
const auth = require('../middlewares/auth');

router.post('/register', usuarioCtrl.registrar);
router.post('/login', usuarioCtrl.login);
router.get('/perfil', auth, usuarioCtrl.perfil);

module.exports = router;
