const db = require('../db'); // Tu conexión a MySQL

module.exports.obtenerClientes = async () => {
    const [filas] = await db.query("SELECT * FROM tbl_cliente");
    return filas;
};

module.exports.registrarCliente = async (obj) => {
    const sql = `INSERT INTO tbl_cliente (nombre, apellido, tipo_documento, documento, telefono, direccion, correo, fecha_registro) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`;
    const [result] = await db.execute(sql, [
        obj.nombre, obj.apellido, obj.tipo_documento, obj.documento, 
        obj.telefono, obj.direccion, obj.correo
    ]);
    return result.insertId;
};

module.exports.actualizarCliente = async (id, obj) => {
    const sql = `UPDATE tbl_cliente SET nombre=?, apellido=?, tipo_documento=?, documento=?, telefono=?, direccion=?, correo=? WHERE id_cliente=?`;
    const [result] = await db.execute(sql, [
        obj.nombre, obj.apellido, obj.tipo_documento, obj.documento, 
        obj.telefono, obj.direccion, obj.correo, id
    ]);
    return result.affectedRows;
};

module.exports.eliminarCliente = async (id) => {
    const [result] = await db.execute("DELETE FROM tbl_cliente WHERE id_cliente = ?", [id]);
    return result.affectedRows;
};