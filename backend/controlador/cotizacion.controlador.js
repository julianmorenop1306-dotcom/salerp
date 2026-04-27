const express = require('express');
const router = express.Router();
const service = require('../servicios/cotizacion.servicios');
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
    const id = await service.registrarCotizacion({
      nombre,
      descripcion,
      precio
    });
    res.status(201).json({ message: 'cotizacion registrada exitosamente.', id });
  } catch (error) {
    console.error('Error al registrar cotizacion:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
});
router.get('/', async (req, res) => {
  try {
    const cotizacion = await service.cotizacion();
    res.json(cotizacion);
  } catch (error) {
    console.error('Error al obtener cotizacions:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
});
module.exports = router;