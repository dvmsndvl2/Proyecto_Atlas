const express = require("express");
const { pool } = require("../db");
const validate = require("../middleware/validate");
const { clienteSchema } = require("../validations/clients");
const { getUserFromAuthHeader } = require("../utils/authHelper");
const { requireCompanyUser, requireRoles, logAudit, sendServerError } = require("../utils/routeHelpers");
const router = express.Router();

const CLIENT_FIELD_NAMES = [
  "nombre",
  "correo",
  "telefono",
  "direccion",
  "es_empresa",
  "nombre_banco",
  "numero_cuenta",
  "titular_cuenta",
  "rut",
  "nombre_fantasia",
  "giro_actividad_economica",
  "nombre_representante",
  "cargo_representante",
  "correo_representante",
  "telefono_representante",
  "relacion_representante",
  "direccion_calle",
  "direccion_numero",
  "direccion_ciudad",
  "direccion_region",
  "sitio_web",
  "telefono_corporativo",
  "metodo_pago",
  "dia_pago",
  "moneda",
];

function extractClientParams(body) {
  return CLIENT_FIELD_NAMES.map((field) => {
    if (body[field] !== undefined) return body[field];
    return field === "es_empresa" ? false : null;
  });
}

router.post("/", requireRoles("administrador"), validate(clienteSchema), async (req, res) => {
  try {
    const authUser = requireCompanyUser(req, res);
    if (!authUser) return;

    const clientParams = extractClientParams(req.body);

    const result = await pool.query(
      `INSERT INTO clientes (
        ${CLIENT_FIELD_NAMES.join(", ")}, empresa_id
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26) RETURNING *`,
      [...clientParams, authUser.empresaId]
    );

    await logAudit(pool, authUser, `CLIENTES_CREAR: creó cliente ${req.body.nombre}`);

    res.status(201).json(result.rows[0]);
  } catch (err) {
    sendServerError(res, err, "Error al crear cliente");
  }
});

router.get("/", async (req, res) => {
  try {
    const authUser = requireCompanyUser(req, res);
    if (!authUser) return;

    const result = await pool.query(
      "SELECT * FROM clientes WHERE empresa_id = $1 ORDER BY id DESC",
      [authUser.empresaId]
    );

    res.json(result.rows);
  } catch (err) {
    sendServerError(res, err, "Error al listar clientes");
  }
});

router.get("/search", async (req, res) => {
  const { name } = req.query;
  try {
    const authUser = requireCompanyUser(req, res);
    if (!authUser) return;

    const result = await pool.query(
      "SELECT * FROM clientes WHERE nombre ILIKE $1 AND empresa_id = $2 ORDER BY nombre ASC",
      [`%${name || ""}%`, authUser.empresaId]
    );
    res.json(result.rows);
  } catch (err) {
    sendServerError(res, err, "Error en búsqueda");
  }
});

router.get("/:id", async (req, res) => {
  try {
    const authUser = requireCompanyUser(req, res);
    if (!authUser) return;

    const result = await pool.query(
      "SELECT * FROM clientes WHERE id=$1 AND empresa_id = $2",
      [req.params.id, authUser.empresaId]
    );

    if (result.rows.length === 0)
      return res.status(404).json({ error: "No encontrado" });

    res.json(result.rows[0]);
  } catch (err) {
    sendServerError(res, err, "Error al obtener cliente");
  }
});

router.put("/:id", requireRoles("administrador"), validate(clienteSchema), async (req, res) => {
  try {
    const authUser = requireCompanyUser(req, res);
    if (!authUser) return;

    const clientParams = extractClientParams(req.body);
    const setClause = CLIENT_FIELD_NAMES.map(
      (field, idx) => `${field}=$${idx + 1}`
    ).join(", ");

    const result = await pool.query(
      `UPDATE clientes SET ${setClause} WHERE id=$26 AND empresa_id = $27 RETURNING *`,
      [...clientParams, req.params.id, authUser.empresaId]
    );

    if (result.rows.length === 0)
      return res.status(404).json({ error: "No encontrado" });

    await logAudit(pool, authUser, `CLIENTES_ACTUALIZAR: actualizó cliente ID ${req.params.id}`);

    res.json(result.rows[0]);
  } catch (err) {
    sendServerError(res, err, "Error al actualizar cliente");
  }
});

router.delete("/:id", requireRoles("administrador"), async (req, res) => {
  try {
    const authUser = requireCompanyUser(req, res);
    if (!authUser) return;

    const result = await pool.query(
      "DELETE FROM clientes WHERE id=$1 AND empresa_id = $2 RETURNING *",
      [req.params.id, authUser.empresaId]
    );

    if (result.rows.length === 0)
      return res.status(404).json({ error: "No encontrado" });

    await logAudit(pool, authUser, `CLIENTES_ELIMINAR: eliminó cliente ID ${req.params.id}`);

    res.json({ deleted: true });
  } catch (err) {
    sendServerError(res, err, "Error al eliminar cliente");
  }
});

module.exports = router;
