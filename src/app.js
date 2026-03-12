import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import swaggerUiExpress from "swagger-ui-express";
import specs from "./config/swagger.js";

import usuariosRouter from "./routes/users.router.js";
import mascotasRouter from "./routes/pets.router.js";
import adopcionesRouter from "./routes/adoption.router.js";
import sesionesRouter from "./routes/sessions.router.js";

// Carga el archivo .env correcto según el entorno (producción o desarrollo)
const archivoEnv =
  process.env.NODE_ENV === "production" ? ".env.prod" : ".env.dev";
dotenv.config({ path: archivoEnv });

const app = express();
const PUERTO = process.env.PORT || 8080;

app.use(express.json());
app.use(cookieParser());

// Documentación Swagger — disponible en /api/docs
app.use("/api/docs", swaggerUiExpress.serve, swaggerUiExpress.setup(specs));

// Rutas de la aplicación
app.use("/api/users", usuariosRouter);
app.use("/api/pets", mascotasRouter);
app.use("/api/adoptions", adopcionesRouter);
app.use("/api/sessions", sesionesRouter);

// Conexión a MongoDB e inicio del servidor solo cuando no es entorno de testing
if (process.env.NODE_ENV !== "test") {
  mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
      console.log(`[${process.env.NODE_ENV}] Conexión a MongoDB establecida`);
      app.listen(PUERTO, () =>
        console.log(
          `[${process.env.NODE_ENV}] Servidor escuchando en el puerto ${PUERTO}`,
        ),
      );
    })
    .catch((err) => console.error("Error al conectar con MongoDB:", err));
}

export default app;
