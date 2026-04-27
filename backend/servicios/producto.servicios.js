const db = require('../db'); // Tu conexión a MySQL

module.exports.obtenerProducto = async () => {
    const [filas] = await db.query("SELECT * FROM tbl_producto");
    return filas;
};

module.exports.registrarProducto = async (obj) => {
    const sql = `INSERT INTO tbl_producto (nombre, descripcion, precio, stock, fecha_registro) 
                 VALUES (?, ?, ?, 0, CURRENT_TIMESTAMP)`;
    const [result] = await db.execute(sql, [
        obj.nombre, obj.descripcion, obj.precio
    ]);
    return result.insertId;
};

module.exports.actualizarProducto = async (id, obj) => {
    const sql = `UPDATE tbl_producto SET nombre=?, descripcion=?, precio=? WHERE id_producto=?`;
    const [result] = await db.execute(sql, [
        obj.nombre, obj.descripcion, obj.precio, id
    ]);
    return result.affectedRows;
};

module.exports.eliminarProducto = async (id) => {
    const [result] = await db.execute("DELETE FROM tbl_producto WHERE id_producto = ?", [id]);
    return result.affectedRows;
};