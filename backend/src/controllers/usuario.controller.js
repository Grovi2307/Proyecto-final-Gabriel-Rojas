const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuario.model');

exports.registrar = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    if (!nombre || !email || !password)
      return res.status(400).json({ error: 'Faltan campos requeridos.' });

    const existente = await Usuario.buscarPorEmail(email);
    if (existente)
      return res.status(400).json({ error: 'El email ya está registrado.' });

    const password_hash = await bcrypt.hash(password, 10);
    const id = await Usuario.crear({  nombre, email, password_hash });
    res.status(201).json({ ok: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'Faltan campos requeridos.' });

    const user = await Usuario.buscarPorEmail(email);
    if (!user)
      return res.status(400).json({ error: 'Usuario o contraseña incorrectos.' });

    const esValido = await bcrypt.compare(password, user.password_hash);
    if (!esValido)
      return res.status(400).json({ error: 'Usuario o contraseña incorrectos.' });

    // Generar JWT
    const token = jwt.sign(
      { id: user.id, nombre: user.nombre, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ ok: true, token, usuario: { id: user.id, nombre: user.nombre, email: user.email } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.perfil = async (req, res) => {
  try {
    const user = await Usuario.buscarPorId(req.usuario.id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
