import mongoose from 'mongoose';

// Grados de primaria permitidos (compartidos entre modelo y controladores)
export const GRADOS = ['1ro', '2do', '3ro', '4to', '5to', '6to'];

/**
 * Modelo de Alumno.
 * Nota: el campo "Id" no se declara: MongoDB genera automáticamente el _id (ObjectId).
 */
const alumnoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true, // elimina espacios al inicio y al final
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
    unique: true, // crea un índice único: no pueden existir dos cédulas iguales
    trim: true,
    minlength: [6, 'La cédula debe tener al menos 6 caracteres'],
    maxlength: [11, 'La cédula no puede superar los 11 caracteres'],
  },
  edad: {
    type: Number,
    required: [true, 'La edad es obligatoria'],
    min: [4, 'La edad mínima es 4 años'],
    max: [15, 'La edad máxima es 15 años (educación primaria)'],
  },
  grado: {
    type: String,
    required: [true, 'El grado es obligatorio'],
    enum: {
      // Solo se permiten estos valores (primer a sexto grado de primaria)
      values: GRADOS,
      message: `El grado debe ser uno de: ${GRADOS.join(', ')}`,
    },
  },
});

export default mongoose.model('Alumno', alumnoSchema);
