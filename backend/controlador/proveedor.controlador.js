const express = require('express');
const router = express.Router();
const service = require('../servicios/proveedor.servicios');
router.post('/', async (req, res) => {
  try {
    const {
      nombre,
      telefono,
      direccion,
      correo
    } = req.body;
    if (!nombre || !telefono || !correo ) {
      return res.status(400).json({ error: 'Faltan campos obligatorios.' });
    }
    const id = await service.registrarProveedor({
      nombre,
      telefono,
      direccion,
      correo
    });
    res.status(201).json({ message: 'proveedor registrado exitosamente.', id });
  } catch (error) {
    console.error('Error al registrar proveedor:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
});
router.get('/', async (req, res) => {
  try {
    const proveedor = await service.proveedor();
    res.json(proveedor);
  } catch (error) {
    console.error('Error al obtener proveedors:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
});
module.exports = router;