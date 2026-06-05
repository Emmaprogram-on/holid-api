import express, { Express, Request, Response, NextFunction } from "express";
import cors from "cors";

import holidaysRouter from "./routes/holidays.routes";
import workdaysRouter from "./routes/workdays.routes";
import authRouter from "./routes/auth.routes";
import { getNextHoliday } from "./controllers/holidays.controller";

const app: Express = express();

app.use(cors());
app.use(express.json());

app.use((req: Request, _res: Response, next: NextFunction) => {
  const stamp = new Date().toISOString();
  console.log(`[${stamp}] ${req.method} ${req.originalUrl}`);
  next();
});

app.get("/", (_req: Request, res: Response) => {
  res.json({
    success: true,
    name: "Nigerian Public Holidays & Work Calendar API",
    version: "0.1.0",
    phase: "Phase 1 - Basic server & routing",
    endpoints: [
      "GET /holidays",
      "GET /holidays?year=2025",
      "GET /holidays?state=lagos",
      "GET /holidays/:id",
      "GET /workdays?from=YYYY-MM-DD&to=YYYY-MM-DD",
      "GET /next-holiday",
      "POST /holidays (admin, Phase 2+)",
      "PATCH /holidays/:id (admin, Phase 2+)",
      "DELETE /holidays/:id (admin, Phase 2+)",
      "POST /auth/login (Phase 4)",
    ],
  });
});

app.get("/health", (_req: Request, res: Response) => {
  res.json({ success: true, status: "ok", uptime: process.uptime() });
});

app.use("/holidays", holidaysRouter);
app.use("/workdays", workdaysRouter);
app.use("/auth", authRouter);
app.get("/next-holiday", getNextHoliday);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: {
      code: "NOT_FOUND",
      message: `Cannot ${req.method} ${req.originalUrl}`,
    },
  });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    success: false,
    error: {
      code: "INTERNAL_ERROR",
      message: "An unexpected error occurred",
    },
  });
});

export default app;
