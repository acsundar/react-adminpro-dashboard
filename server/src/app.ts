import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./config/db.js";

import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/users", userRoutes);

// Baasic API Health check
app.get("/api/health", async (_req, res) => {
  res.status(200).json({
    success: true,
    message: "AdminPro API is running",
  });
});

// PostgreSQL connection test
app.get("/api/db_check", async (_req, res) => {
  try {
    const result = await pool.query("SELECT NOW() AS current_time");

    res.status(200).json({
      success: true,
      message: "PostgreSQL coneected successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Database connection failed: ", error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

app.listen(PORT, () => {
  console.log(`AdminPro API is running at http://localhost:${PORT}`);
});
