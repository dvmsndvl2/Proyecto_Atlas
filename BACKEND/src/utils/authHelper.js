const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "inseguro";

/**
 * Extrae y verifica el token JWT desde el header Authorization Bearer.
 */
function getUserFromAuthHeader(req) {
  const auth = req.headers.authorization || "";
  if (!auth.startsWith("Bearer ")) return null;
  try {
    const token = auth.substring(7);
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

module.exports = { getUserFromAuthHeader };
