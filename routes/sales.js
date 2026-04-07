// Routes mapping to sales controllers
import { Router } from "express";
import * as ctrl from "../controllers/sales.js";
import { requireAuth } from "../middleware/auth.js";

export default function salesRouter(db) {
  const r = Router();
  r.get("/sales", (req, res, next) => ctrl.list(db, req, res, next));
  r.get("/sales/:id", (req, res, next) => ctrl.getOne(db, req, res, next));
  r.post("/sales", requireAuth(db), (req, res, next) => ctrl.create(db, req, res, next));
  r.patch("/sales/:id", requireAuth(db), (req, res, next) => ctrl.patch(db, req, res, next));
  r.delete("/sales/:id", requireAuth(db), (req, res, next) => ctrl.remove(db, req, res, next));
  return r;
}
