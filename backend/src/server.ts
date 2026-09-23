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
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}))

// Auth handler
app.all('/api/auth/{*any}', toNodeHandler(auth))

// Allowing to read the req.body 
app.use(express.json())

// Routes
app.use('/api/topics',requireAuth, topicRoutes)
app.use('/api/decks', requireAuth, deckRoutes)
// app.use('/api/cards', requireAuth )
app.use('/api/stats', requireAuth, statsRoutes)

// Server
const startServer = async () => {
  await connectDB();
  app.listen(8080, () => console.log("Server running on port 8080"));
};

startServer();
