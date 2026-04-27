const db = require('../db'); // Tu conexión a MySQL

module.exports.obtenerMaquinaria = async () => {
    const [filas] = await db.query("SELECT * FROM tbl_maquinaria");
    return filas;
};

module.exports.registrarMaquinaria = async (obj) => {
    const sql = `INSERT INTO tbl_maquinaria (nombre, descripcion, observacion, fecha_registro) 
                 VALUES (?, ?, ?, CURRENT_TIMESTAMP)`;
    const [result] = await db.execute(sql, [
        obj.nombre, obj.descripcion, obj.observacion
    ]);
    return result.insertId;
};

module.exports.actualizarMaquinaria = async (id, obj) => {
    const sql = `UPDATE tbl_maquinaria SET nombre=?, descripcion=?, observacion=?  WHERE id_maquinaria=?`;
    const [result] = await db.execute(sql, [
        obj.nombre, obj.apellido, obj.tipo_documento, obj.documento, 
        obj.telefono, obj.direccion, obj.correo, id
    ]);
    return result.affectedRows;
};

module.exports.eliminarMaquinaria = async (id) => {
    const [result] = await db.execute("DELETE FROM tbl_maquinaria WHERE id_maquinaria = ?", [id]);
    return result.affectedRows;
};