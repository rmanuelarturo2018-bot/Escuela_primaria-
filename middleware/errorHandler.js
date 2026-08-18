import mongoose from 'mongoose';

/**
 * Ruta no encontrada (404).
 * Se monta DESPUÉS de todas las rutas de la API: cualquier petición
 * que no haya sido resuelta por una ruta termina aquí.
 */
export const notFound = (req, res) => {
  res.status(404).json({
    mensaje: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
  });
};

/**
 * Manejador global de errores.
 * Express lo reconoce como middleware de error por tener EXACTAMENTE 4 parámetros.
 * Solo llegan aquí los errores que los controladores pasan con next(error).
 */
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  // Errores de validación del esquema (Mongoose)
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      mensaje: 'Datos inválidos',
      errores: Object.values(err.errors).map((e) => e.message),
    });
  }

  // Id mal formado que llegó hasta la consulta (CastError de Mongoose)
  if (err instanceof mongoose.Error.CastError || err.name === 'CastError') {
    return res.status(400).json({ mensaje: 'El id no tiene un formato válido' });
  }

  // Cédula duplicada (violación del índice único)
  if (err.code === 11000) {
    return res.status(400).json({ mensaje: 'La cédula ya está registrada' });
  }

  // Cualquier otro error inesperado → 500
  console.error('Error no manejado:', err);
  res.status(500).json({ mensaje: 'Error del servidor', error: err.message });
};
