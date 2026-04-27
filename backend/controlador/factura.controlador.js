const express = require('express');
const router = express.Router();
const service = require('../servicios/factura.servicios');
router.post('/', async (req, res) => {
  try {
    const {
      id_cliente,
      total,
      observaciones
    } = req.body;
    if (!id_cliente ||!total ) {
      return res.status(400).json({ error: 'Faltan campos obligatorios.' });
    }
    const id = await service.registrarFactura({
      nombre,
      descripcion,
      precio
    });
    res.status(201).json({ message: 'factura registrada exitosamente.', id });
  } catch (error) {
    console.error('Error al registrar factura:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
});
router.get('/', async (req, res) => {
  try {
    const factura = await service.factura();
    res.json(factura);
  } catch (error) {
    console.error('Error al obtener facturas:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
});
module.exports = router;