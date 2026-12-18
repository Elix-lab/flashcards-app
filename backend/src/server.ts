/*
 * PUNTO DE ENTRADA DEL BACKEND
 * ----------------------------
 * Arma el servidor Express y lo conecta a MongoDB.
 * Flujo de un request:
 *   1. CORS: permite que el frontend (localhost:5173) llame a esta API con cookies.
 *   2. /api/auth/*: lo maneja Better Auth (sign up, sign in, sesión, sign out).
 *   3. express.json(): convierte el body JSON en req.body.
 *   4. Resto de /api/*: primero pasa por requireAuth (exige sesión válida)
 *      y después por el router correspondiente → controller → modelo de Mongoose.
 *
 * Se levanta con `pnpm dev` (nodemon + tsx, recarga sola al guardar).
 */

// Carga las variables del archivo .env en process.env (MONGODB_URI, BETTER_AUTH_URL, etc.).
// Tiene que ir primero para que los demás módulos ya las encuentren.
import "dotenv/config";
import express from "express";
import { toNodeHandler } from "better-auth/node";
import {auth} from './auth/auth.js'
const app = express();
import { connectDB } from "./util/database.js";
import topicRoutes from "./routes/topics.routes.js";
import deckRoutes from "./routes/decks.routes.js";
import statsRoutes from "./routes/stats.routes.js";
import cors from 'cors';
import { requireAuth } from "./util/requireAuth.js";

// CORS middleware
// `credentials: true` es necesario para que el navegador mande la cookie de sesión.
// En producción (Vercel) frontend y backend comparten dominio, así que CORS no entra en juego.
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}))

// Auth handler
// Better Auth expone todas sus rutas bajo /api/auth/* (ej: /api/auth/sign-in/email).
// Va ANTES de express.json() porque Better Auth lee el body por su cuenta.
app.all('/api/auth/{*any}', toNodeHandler(auth))

// Allowing to read the req.body 
app.use(express.json())

// Routes
// requireAuth corre antes de cada router: si no hay sesión responde 401
// y, si la hay, deja el usuario en req.user para que los controllers filtren por userId.
app.use('/api/topics',requireAuth, topicRoutes)
app.use('/api/decks', requireAuth, deckRoutes)
// Las rutas de cards todavía no existen como router propio (ver routes/cards.routes.ts).
// Por ahora crear una card se hace desde decks.routes: POST /api/decks/:deckId/cards
// app.use('/api/cards', requireAuth )
app.use('/api/stats', requireAuth, statsRoutes)

// Server
// Primero conecta a Mongo y recién después empieza a escuchar,
// así no se aceptan requests sin base de datos disponible.
const startServer = async () => {
  await connectDB();
  app.listen(8080, () => console.log("Server running on port 8080"));
};

startServer();
