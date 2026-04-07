// Routes mapping to purchases controllers
import { Router } from "express";
import * as ctrl from "../controllers/purchases.js";
import { requireAuth } from "../middleware/auth.js";

export default function purchasesRouter(db) {
  const r = Router();
  r.get("/purchases", (req, res, next) => ctrl.list(db, req, res, next));
  r.get("/purchases/:id", (req, res, next) => ctrl.getOne(db, req, res, next));
  r.post("/purchases", requireAuth(db), (req, res, next) => ctrl.create(db, req, res, next));
  r.patch("/purchases/:id", requireAuth(db), (req, res, next) => ctrl.patch(db, req, res, next));
  r.delete("/purchases/:id", requireAuth(db), (req, res, next) => ctrl.remove(db, req, res, next));
  return r;
}
