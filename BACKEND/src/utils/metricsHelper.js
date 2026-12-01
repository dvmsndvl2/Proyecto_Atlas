function addDaysFormatted(baseDate, days) {
  const target = new Date(baseDate);
  target.setDate(target.getDate() + days);
  return target.toISOString().split("T")[0];
}

async function countExpiringContracts(pool, empresaId, fromDate, daysAhead) {
  const toDate = addDaysFormatted(fromDate, daysAhead);
  const result = await pool.query(
    `SELECT COUNT(*) as total 
     FROM contratos c
     INNER JOIN clientes cl ON cl.id = c.cliente_id
     WHERE cl.empresa_id = $1 
       AND c.fecha_fin >= $2 
       AND c.fecha_fin <= $3`,
    [empresaId, fromDate.toISOString().split("T")[0], toDate]
  );
  return Number.parseInt(result.rows[0].total, 10);
}

/**
 * Obtiene métricas compartidas de usuarios, clientes y contratos por vencer.
 */
async function getCompanyBaseMetrics(pool, empresaId, hoy = new Date()) {
  const [totalUsuariosResult, totalClientesResult, contratos15Dias, contratos30Dias] =
    await Promise.all([
      pool.query("SELECT COUNT(*) as total FROM empresa_usuarios WHERE empresa_id = $1", [
        empresaId,
      ]),
      pool.query("SELECT COUNT(*) as total FROM clientes WHERE empresa_id = $1", [
        empresaId,
      ]),
      countExpiringContracts(pool, empresaId, hoy, 15),
      countExpiringContracts(pool, empresaId, hoy, 30),
    ]);

  return {
    totalUsuarios: Number.parseInt(totalUsuariosResult.rows[0].total, 10),
    totalClientes: Number.parseInt(totalClientesResult.rows[0].total, 10),
    contratos15Dias,
    contratos30Dias,
  };
}

module.exports = {
  countExpiringContracts,
  getCompanyBaseMetrics,
};
