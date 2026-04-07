import express from "express";
import cors from "cors";
import morgan from "morgan";
import db from "./db/index.js";
import productsRouter from "./routes/products.js";
import salesRouter from "./routes/sales.js";
import purchasesRouter from "./routes/purchases.js";
import expensesRouter from "./routes/expenses.js";
import usersRouter from "./routes/users.js";
import profilesRouter from "./routes/profiles.js";
import reportsRouter from "./routes/reports.js";
import importRouter from "./routes/import.js";
import salesReceiptsRouter from "./routes/sales_receipts.js";
import authRoutes from "./routes/authRoutes.js";

await db.ready;
const app = express();
const allowedOrigins = new Set([
  "https://your-frontend.netlify.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
]);
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      if (allowedOrigins.has(origin)) return cb(null, true);
      cb(null, false);
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(express.text({ type: ["text/plain", "text/csv"] }));
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({ data: { name: "POS Backend", version: "1.0.0" }, error: null });
});

app.get("/healthz", (req, res) => {
  const now = new Date();
  res.json({ data: { status: "ok", time: now.toISOString() }, error: null });
});

app.get("/healthz/db", async (req, res) => {
  try {
    const row = await db.get("SELECT NOW() AS time");
    res.json({ data: { ok: true, time: row?.time ?? null }, error: null });
  } catch (e) {
    res.status(500).json({ data: { ok: false }, error: e.message });
  }
});

app.get("/test-db", async (req, res) => {
  try {
    const row = await db.get("SELECT NOW() AS time");
    res.json({ data: row, error: null });
  } catch (e) {
    res.status(500).json({ data: null, error: e.message });
  }
});

app.use("/api/auth", authRoutes);
app.use(productsRouter(db));
app.use(salesRouter(db));
app.use(purchasesRouter(db));
app.use(expensesRouter(db));
app.use(usersRouter(db));
app.use(profilesRouter(db));
app.use(reportsRouter(db));
app.use(importRouter(db));
app.use(salesReceiptsRouter(db));

app.use((err, req, res, next) => {
  res.status(500).json({ data: null, error: err.message });
});

export default app;
