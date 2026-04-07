import { Router } from "express";
import * as ctrl from "../controllers/sales_receipts.js";
import { requireAuth } from "../middleware/auth.js";

export default function salesReceiptsRouter(db) {
  const r = Router();
  r.get("/sales-receipts", requireAuth(db), (req, res, next) => ctrl.list(db, req, res, next));
  r.get("/sales-receipts/:id", requireAuth(db), (req, res, next) => ctrl.getOne(db, req, res, next));
  r.post("/sales-receipts", requireAuth(db), (req, res, next) => ctrl.create(db, req, res, next));
  return r;
}
