import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";

const app = express();

// ✅ Enable CORS for Next.js frontend
app.use(
  cors({
    origin: "http://localhost:3000", // allow your frontend
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// ✅ Body parser
app.use(express.json());

// ✅ Connect DB
connectDB();

// ✅ Mount your routes
import userRoutes from "./routes/userRoute.js";
app.use("/api", userRoutes);

// ✅ Start server
app.listen(8000, () => console.log("🚀 Server running on port 8000"));
