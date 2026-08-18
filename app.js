import express from 'express';
import alumnoRoutes from './routes/alumnoRoutes.js';
import profesorRoutes from './routes/profesorRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

// Middleware global: permite que Express entienda JSON en el cuerpo de las peticiones
app.use(express.json());

// Ruta de prueba para verificar que el servidor responde
app.get('/', (req, res) => {
  res.json({ mensaje: 'API Escuela funcionando correctamente' });
});

// Rutas de la API
app.use('/alumnos', alumnoRoutes);
app.use('/profesores', profesorRoutes);

// 404 JSON para cualquier ruta no definida (va DESPUÉS de las rutas)
app.use(notFound);

// Manejador global de errores (va al final, siempre con 4 parámetros)
app.use(errorHandler);

export default app;
