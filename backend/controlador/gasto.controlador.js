const express = require('express');
const router = express.Router();
const service = require('../servicios/gasto.servicios');

router.get('/', async (req, res) => {
    try { res.json(await service.obtenerGasto()); } 
    catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
    try { 
        const id = await service.registrarGasto(req.body);
        res.status(201).json({ id }); 
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
    try { 
        await service.actualizarGasto(req.params.id, req.body);
        res.json({ message: "Actualizado" }); 
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
    try { 
        await service.eliminarGasto(req.params.id);
        res.json({ message: "Eliminado" }); 
    } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;