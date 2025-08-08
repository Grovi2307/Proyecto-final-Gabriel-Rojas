const db = require('../config/db');

exports.resumen = async (req, res) => {
  try {
    const usuario_id = req.usuario.id;

    // Tiempo total de estudio en minutos
    const [sesiones] = await db.query(
      'SELECT IFNULL(SUM(duracion),0) AS minutos, COUNT(*) AS sesiones FROM sesiones WHERE usuario_id = ?',
      [usuario_id]
    );

    // Tareas completadas
    const [tareas] = await db.query(
      'SELECT COUNT(*) AS tareas_completadas FROM tareas WHERE usuario_id = ? AND estado = "completada"',
      [usuario_id]
    );

    // Total de sitios bloqueados (activos)
    const [sitios] = await db.query(
      'SELECT COUNT(*) AS sitios_bloqueados FROM sitios_bloqueados WHERE usuario_id = ? AND activo = 1',
      [usuario_id]
    );

    // Total de registros en historial de bloqueo
    const [bloqueos] = await db.query(
      'SELECT COUNT(*) AS bloqueos FROM historial_bloqueo WHERE usuario_id = ?',
      [usuario_id]
    );

    res.json({
      tiempo_total_min: sesiones[0].minutos,
      sesiones_realizadas: sesiones[0].sesiones,
      tareas_completadas: tareas[0].tareas_completadas,
      sitios_bloqueados: sitios[0].sitios_bloqueados,
      registros_historial: bloqueos[0].bloqueos,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
