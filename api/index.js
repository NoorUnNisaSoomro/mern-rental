import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

// 🧩 Import your routes
import userRouter from "./routes/user.route.js";
import authRouter from "./routes/auth.route.js";
import listingRouter from "./routes/listing.route.js";
import paymentRouter from "./routes/payment.route.js";

dotenv.config();

// 🧠 Initialize app
const app = express();

// 🧩 Middleware
app.use(express.json());
app.use(cookieParser());

// ✅ CORS setup — allow your frontend
const allowedOrigins = [
  "http://localhost:5173",               // local dev (Vite)
  "https://your-frontend.vercel.app",    // deployed on Vercel
  "https://your-frontend.netlify.app"    // or Netlify version
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));

// ✅ Connect MongoDB
mongoose
  .connect(process.env.MONGO)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err));

// 🧠 Path setup for serving frontend
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 🧩 API Routes
app.use("/api/user", userRouter);
app.use("/api/auth", authRouter);
app.use("/api/listing", listingRouter);
app.use("/api/payment", paymentRouter);

// ✅ Serve frontend (for production build)
app.use(express.static(path.join(__dirname, "../client/dist")));

// ✅ Fallback for React Router (important for Express 5)
app.get("/*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/dist", "index.html"));
});

// 🧩 Error handler
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
});

// 🚀 Start server (local only — Vercel handles this automatically in production)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
