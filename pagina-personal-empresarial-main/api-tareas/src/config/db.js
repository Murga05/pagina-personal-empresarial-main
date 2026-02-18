const mongoose = require('mongoose');

let connectionPromise = null;

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.log('MONGO_URI no configurado. La API seguirá disponible para /auth y /tareas con almacenamiento JSON.');
    return null;
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(mongoUri, {
        dbName: process.env.MONGO_DB_NAME || 'api_tareas_db',
      })
      .then((conn) => {
        console.log('Conectado a MongoDB');
        return conn;
      })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  return connectionPromise;
};

module.exports = { connectDB };
