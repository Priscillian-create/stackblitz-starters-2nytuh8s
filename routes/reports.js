// Routes mapping to reports controllers
import { Router } from "express";
import * as ctrl from "../controllers/reports.js";
import { requireAuth } from "../middleware/auth.js";

export default function reportsRouter(db) {
  const r = Router();
  r.get("/reports/sales-total", requireAuth(db), (req, res, next) => ctrl.salesTotal(db, req, res, next));
  r.get("/reports/expenses-total", requireAuth(db), (req, res, next) => ctrl.expensesTotal(db, req, res, next));
  r.get("/reports/profit", requireAuth(db), (req, res, next) => ctrl.profit(db, req, res, next));
  r.get("/reports/low-stock", requireAuth(db), (req, res, next) => ctrl.lowStock(db, req, res, next));
  return r;
}
