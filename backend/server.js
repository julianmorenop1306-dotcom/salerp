const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const cliente = require('./controlador/cliente.controlador');
const maquinaria = require('./controlador/maquinaria.controlador');
const proveedor = require('./controlador/proveedor.controlador');
const producto = require('./controlador/producto.controlador');
const gasto = require('./controlador/gasto.controlador');
app.use('/api/cliente', cliente);
app.use('/api/maquinaria', maquinaria);
app.use('/api/proveedor', proveedor);
app.use('/api/producto', producto);
app.use('/api/gasto', gasto);
app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000');
});