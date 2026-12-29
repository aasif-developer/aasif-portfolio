import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

import { connectDB } from "./config/db.js";
import swaggerSpec from "./config/swagger.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN
      ? process.env.CLIENT_ORIGIN.split(",")
      : true,
  })
);

app.use(express.json({ limit: "32kb" }));

// Swagger API documentation
if (process.env.NODE_ENV !== "production") {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

// Feedback routes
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

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Failed to process feedback" });
});

export default app;