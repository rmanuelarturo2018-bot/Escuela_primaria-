import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/db.js';

// Cargar el .env CON prioridad: si el sistema ya define PORT (ej. PORT=0),
// dotenv por defecto lo respeta y el .env queda ignorado.
dotenv.config({ override: true, quiet: true });

// Number() + || 4000: descarta valores inválidos como "0" o vacíos
const PORT = Number(process.env.PORT) || 4000;

// 1. Conectar a la base de datos
// 2. Una vez conectados, levantar el servidor
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
});
