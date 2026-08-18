import mongoose from 'mongoose';

// Grados de primaria permitidos (compartidos entre modelo y controladores)
export const GRADOS = ['1ro', '2do', '3ro', '4to', '5to', '6to'];

/**
 * Modelo de Profesor.
 * Nota: el campo "Id" no se declara: MongoDB genera automáticamente el _id (ObjectId).
 */
const profesorSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true,
    minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
    maxlength: [50, 'El nombre no puede superar los 50 caracteres'],
  },
  apellido: {
    type: String,
    required: [true, 'El apellido es obligatorio'],
    trim: true,
    minlength: [2, 'El apellido debe tener al menos 2 caracteres'],
    maxlength: [50, 'El apellido no puede superar los 50 caracteres'],
  },
  cedula: {
    type: String,
    required: [true, 'La cédula es obligatoria'],
    unique: true,
    trim: true,
    minlength: [6, 'La cédula debe tener al menos 6 caracteres'],
    maxlength: [11, 'La cédula no puede superar los 11 caracteres'],
  },
  edad: {
    type: Number,
    required: [true, 'La edad es obligatoria'],
    min: [18, 'La edad mínima es 18 años'],
    max: [70, 'La edad máxima es 70 años'],
  },
  grado: {
    type: String,
    required: [true, 'El grado es obligatorio'],
    enum: {
      values: GRADOS,
      message: `El grado debe ser uno de: ${GRADOS.join(', ')}`,
    },
  },
  honorarios: {
    type: Number,
    required: [true, 'Los honorarios son obligatorios'],
    min: [0, 'Los honorarios no pueden ser negativos'],
  },
  dobleTurno: {
    type: Boolean,
    required: [true, 'El campo dobleTurno es obligatorio'],
    default: false, // si no se envía, queda en false
  },
});

export default mongoose.model('Profesor', profesorSchema);
