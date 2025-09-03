import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import mongoose from "mongoose";

import userRoutes from "../routes/userRoutes.js";
import noteRoutes from "../routes/noteRoutes.js";


import rateLimiter from "../middleware/rateLimiter.js";
import { connectDB } from "../config/db.js";


dotenv.config();
const app = express();

const PORT = process.env.PORT || 5001;

// Connect to MongoDB
connectDB();

app.use(cors());
app.use(express.json());
app.use(rateLimiter);

// User and notes routes
app.use("/api/users", userRoutes);
app.use("/api/notes", noteRoutes);

// Serve frontend in production
const __dirname = path.resolve();
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.get("*", (req, res) =>
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"))
  );
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
