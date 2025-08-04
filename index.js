"use strict"

const express = require('express');
const mongoose = require('mongoose');
const mascotaRoutes = require('./routes/mascotaRoutes');

const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Rutas
app.use('/api/mascotas', mascotaRoutes);

// Conexión a MongoDB
mongoose.Promise = global.Promise;
mongoose.connect('mongodb://localhost:27017/Proyecto_n_m_s', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => {
    console.log('La conexión a la base de datos de Mongo es correcta');

    // Iniciar servidor
    app.listen(port, () => {
        console.log('Servidor corriendo en http://localhost:${port}');
    });
})
.catch(err => console.log(err));