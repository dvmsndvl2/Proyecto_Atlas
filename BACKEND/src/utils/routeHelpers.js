const { getUserFromAuthHeader } = require("./authHelper");

/**
 * Valida que el usuario autenticado tenga una empresa asociada; responde 401 si no.
 */
function requireCompanyUser(req, res) {
  const authUser = getUserFromAuthHeader(req);
  if (!authUser || !authUser.empresaId) {
    res.status(401).json({
      error: "No autorizado",
      glosa: "Token inválido o sin empresa asociada",
    });
    return null;
  }
  return authUser;
}

/**
 * Registra una acción en la tabla de auditoría.
 */
async function logAudit(pool, authUser, accion) {
  await pool.query(
    "INSERT INTO auditoria (usuario_id, accion) VALUES ($1, $2)",
    [authUser?.nombreUsuario || null, accion]
  );
}

/**
 * Responde con error 500 estandarizado.
 */
function sendServerError(res, err, message) {
  console.error(err);
  return res.status(500).json({
    error: message,
    glosa: err.message || err.toString(),
  });
}

module.exports = {
  requireCompanyUser,
  logAudit,
  sendServerError,
};
