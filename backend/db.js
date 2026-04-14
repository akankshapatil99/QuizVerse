// backend/db.js
import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    console.log("DEBUG: process.cwd() =>", process.cwd());
    console.log("DEBUG: process.env.MONGO_URI (first 80 chars) =>", (process.env.MONGO_URI || "UNDEFINED").slice(0,80));

    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in environment");
    }

    // connect and wait
    await mongoose.connect(process.env.MONGO_URI, {
      // optional recommended options can go here if needed
    });

    console.log("MongoDB connected successfully!");
  } catch (err) {
    console.error("DB connection error:", err);
    throw err; // throw so server.js catch sees it
  }
};
