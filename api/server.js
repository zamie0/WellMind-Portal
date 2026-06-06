import express from "express";
import counselorRoutes from "./counselor/counselor.routes.js";
import userRoutes from "./user/user.routes.js";
import appointmentRoutes from "./appointment/appointment.routes.js";
import alertRoutes from "./alert/alert.routes.js";
import postRoutes from "./post/post.routes.js";
import dashboardRoutes from "./dashboard/dashboard.routes.js";
import { loadEnv } from "./utils/loadEnv.js";

loadEnv();

const app = express();
const port = process.env.PORT || 5002;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", process.env.CLIENT_ORIGIN || "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  return next();
});

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "wellmind-portal-api" }));
app.use("/api/counselor", counselorRoutes);
app.use("/api/user", userRoutes);
app.use("/api/appointment", appointmentRoutes);
app.use("/api/alert", alertRoutes);
app.use("/api/post", postRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(port, () => {
  console.log(`WellMind Portal API running on http://localhost:${port}`);
});
