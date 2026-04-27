const express = require('express');
const router = express.Router();
const service = require('../servicios/login.servicios');

router.get('/', async (req, res) => {
    try { res.json(await service.obtenerAcceso()); } 
    catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;