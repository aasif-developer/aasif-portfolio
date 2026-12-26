import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(",") : true,
  })
);
app.use(express.json({ limit: "32kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use(
  "/api/feedback",
  async (_req, _res, next) => {
    try {
      await connectDB(process.env.MONGODB_URI);
      next();
    } catch (err) {
      next(err);
    }
  },
  feedbackRoutes
);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Failed to process feedback" });
});

export default app;