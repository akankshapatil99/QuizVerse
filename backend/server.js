// backend/server.js
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// load the backend .env explicitly
dotenv.config({ path: path.join(__dirname, ".env") });
console.log("Loaded .env from:", path.join(__dirname, ".env"));

import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";
import authRoutes from "./routes/auth.js";

const app = express();
app.use(cors());
import chainRoutes from './routes/chain.js';
app.use('/api/chain', chainRoutes);
app.use(express.json());

async function startServer() {
  try {
    console.log("Starting database connection...");
    await connectDB(); // await so we know whether DB connected
    console.log("Database connection resolved — starting Express server...");

    // Routes
    app.use("/api/auth", authRoutes);

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Backend running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server due to error:", err);
    process.exit(1); // non-zero exit to signal failure
  }
}

startServer();
