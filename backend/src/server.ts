import "dotenv/config";
import http from "http";
import express from "express";
const app = express();
import { connectDB } from "./util/database.js";

// CORS middleware
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET,POST,PUT,PATCH,DELETE, OPTIONS",
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});

// Server
const startServer = async () => {
  await connectDB();
  app.listen(8080, () => console.log("Server running on port 8080"));
};

startServer();
