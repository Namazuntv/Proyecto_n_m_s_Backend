const Mascota = require('../models/Mascota');

// Crear una nueva mascota
exports.crearMascota = async (req, res) => {
    try {
        const mascota = new Mascota(req.body);
        await mascota.save();
        res.status(201).json(mascota);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Obtener todas las mascotas
exports.obtenerMascotas = async (req, res) => {
    try {
        const mascotas = await Mascota.find();
        res.status(200).json(mascotas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Obtener una mascota por ID
exports.obtenerMascotaPorId = async (req, res) => {
    try {
        const mascota = await Mascota.findOneAndUpdate(
            { id: req.params.id }, 
            req.body,
            { new: true }
        );
        if (!mascota) return res.status(404).json({ mensaje: 'Mascota no encontrada' });
        res.status(200).json(mascota);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Actualizar mascota
exports.actualizarMascota = async (req, res) => {
  try {
    const mascota = await Mascota.findOneAndUpdate(
      { id: req.params.id }, 
      req.body,
      { new: true }
    );
    if (!mascota) {
      return res.status(404).json({ error: 'Mascota no encontrada' });
    }
    res.json(mascota);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar mascota
exports.eliminarMascota = async (req, res) => {
  try {
    const mascota = await Mascota.findOneAndDelete({ id: req.params.id });
    if (!mascota) {
      return res.status(404).json({ mensaje: 'Mascota no encontrada' });
    }
    res.status(200).json({ mensaje: 'Mascota eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
