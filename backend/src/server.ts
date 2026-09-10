import "dotenv/config";
import express from "express";
const app = express();
import { connectDB } from "./util/database.js";
import topicRoutes from "./routes/topics.routes.js";
import deckRoutes from "./routes/decks.routes.js";
import statsRoutes from "./routes/stats.routes.js";
import cors from 'cors';

// CORS middleware
app.use(cors())
// app.use((req, res, next) => {
//   res.setHeader("Access-Control-Allow-Origin", "*");
//   res.setHeader(
//     "Access-Control-Allow-Methods",
//     "GET,POST,PUT,PATCH,DELETE, OPTIONS",
//   );
//   res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
//   next();
// });

// Allowing to read the req.body 
app.use(express.json())

// Routes
app.use('/api/topics', topicRoutes)
app.use('/api/decks', deckRoutes)
// app.use('/api/cards', )
app.use('/api/stats', statsRoutes)

// Server
const startServer = async () => {
  await connectDB();
  app.listen(8080, () => console.log("Server running on port 8080"));
};

startServer();
