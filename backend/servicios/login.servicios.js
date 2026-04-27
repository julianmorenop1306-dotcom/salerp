const db = require('../db'); // Tu conexión a MySQL

module.exports.obtenerAcceso = async (correo,contrasena) => {
    const [filas] = await db.query("SELECT * FROM tbl_cliente WHERE correo=" + correo + " password=" + contrasena);
    return filas;
};