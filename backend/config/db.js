// backend/config/db.js
import mongoose from "mongoose";

export async function connectMongo() {
  const uri = process.env.MONGO_URL;
  if (!uri) {
    console.log("MongoDB deshabilitado (sin MONGO_URL)");
    return;
  }

  mongoose.connection.on("connected", () =>
    console.log("Mongo conectado a:", mongoose.connection.name)
  );
  mongoose.connection.on("error", (err) => console.log("Error en Mongoose:", err));
  mongoose.connection.on("disconnected", () => console.log("Mongoose desconectado"));

  try {
    await mongoose.connect(uri);
  } catch (e) {
    console.log("Error de conexión:", e);
  }
}
