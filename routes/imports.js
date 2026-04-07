// Routes mapping to import controllers
import { Router } from "express";
import * as ctrl from "../controllers/import.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

export default function importRouter(db) {
  const r = Router();
  r.post("/import/products", requireAuth(db), requireAdmin(), (req, res, next) =>
    ctrl.products(db, req, res, next)
  );
  r.post("/import/sales", requireAuth(db), requireAdmin(), (req, res, next) =>
    ctrl.salesReceipts(db, req, res, next)
  );
  return r;
}
