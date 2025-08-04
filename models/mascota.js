const mongoose = require('mongoose');

const MascotaSchema = new mongoose.Schema({
    id: {type: String, required: true},
    nombre: { type: String, required: true },
    especie: { type: String, required: true },
    edad: { type: Number },
    vacunado: { type: Boolean, default: false },
    fechaIngreso: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Mascota', MascotaSchema);
