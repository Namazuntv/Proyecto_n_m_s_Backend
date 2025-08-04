const express = require('express');
const router = express.Router();
const mascotaController = require('../controllers/mascotaController');

// Endpoints
router.post('/', mascotaController.crearMascota);
router.get('/', mascotaController.obtenerMascotas);
router.get('/:id', mascotaController.obtenerMascotaPorId);
router.put('/:id', mascotaController.actualizarMascota);
router.delete('/:id', mascotaController.eliminarMascota);

module.exports = router;