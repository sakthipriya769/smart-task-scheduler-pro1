import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config();
const app = express();

// ✅ Middleware
// Enable CORS for frontend
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());   // For JSON requests
app.use(cookieParser());   // For cookies

// ✅ Routes
import authRoutes from "./routes/auth.js";
import taskRoutes from "./routes/tasks.js";
import profileRoutes from "./routes/profile.js";

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/profile", profileRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch((err) => console.error(err));
