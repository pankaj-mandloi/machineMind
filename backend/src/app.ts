import express from "express";
import cors from "cors";
import { authRoutes } from "./routes/auth.routes.js";
import { machineRoutes } from "./routes/machine.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "machineMind-backend" });
});

app.use("/api/auth", authRoutes);
app.use("/api/machines", machineRoutes); // <--- Added this line

export { app };