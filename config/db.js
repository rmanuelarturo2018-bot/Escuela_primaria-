import mongoose from 'mongoose';

/**
 * Conecta la aplicación con MongoDB usando la URI del archivo .env
 */
export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000, // falla rápido si MongoDB no está disponible
  });
    console.log(`MongoDB conectado: ${conn.connection.host} (DB: ${conn.connection.name})`);
  } catch (error) {
    console.error(`Error al conectar a MongoDB: ${error.message}`);
    process.exit(1);
  }
};
