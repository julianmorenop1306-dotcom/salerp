const db = require('../db');
// Registrar inscripción
module.exports.registrarCotizacion = async (obj) => {
  const sql = `
    insert into tbl_cotizacion values (null,?,CURRENT_TIMESTAMP,?,?);
  `;
  const [result] = await db.execute(sql, [
    obj.idcliente,
    obj.total,
    obj.observaciones
  ]);
  return result.insertId;
};
// Listar inscripciones
module.exports.cotizacion = async () => {
  const [filas] = await db.query(`
    select * from tbl_cotizacion
  `);
  return filas;
};