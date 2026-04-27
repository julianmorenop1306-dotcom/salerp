const db = require('../db');
// Registrar inscripción
module.exports.registrarProveedor = async (obj) => {
  const sql = `
    insert into tbl_proveedor values (null,?,?,?,?);
  `;
  const [result] = await db.execute(sql, [
    obj.nombre,
    obj.telefono,
    obj.direccion,
    obj.correo
  ]);
  return result.insertId;
};
// Listar inscripciones
module.exports.proveedor = async () => {
  const [filas] = await db.query(`
    select * from tbl_proveedor
  `);
  return filas;
};