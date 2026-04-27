const db = require('../db'); // Tu conexión a MySQL

module.exports.obtenerGasto = async () => {
    const [filas] = await db.query("SELECT * FROM tbl_gasto");
    return filas;
};

module.exports.registrarGasto = async (obj) => {
    const sql = `INSERT INTO tbl_gasto (descripcion, tipo, monto, fecha) 
                 VALUES (?, ?, ?, CURRENT_TIMESTAMP)`;
    const [result] = await db.execute(sql, [
        obj.descripcion, obj.tipo, obj.monto
    ]);
    return result.insertId;
};

module.exports.actualizarGasto = async (id, obj) => {
    const sql = `UPDATE tbl_gasto SET nombre=?, descripcion=?, precio=? WHERE id_gasto=?`;
    const [result] = await db.execute(sql, [
        obj.descripcion, obj.tipo, obj.monto, id
    ]);
    return result.affectedRows;
};

module.exports.eliminarGasto = async (id) => {
    const [result] = await db.execute("DELETE FROM tbl_gasto WHERE id_gasto = ?", [id]);
    return result.affectedRows;
};