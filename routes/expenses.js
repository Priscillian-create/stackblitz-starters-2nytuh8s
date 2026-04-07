// Routes mapping to expenses controllers
import { Router } from "express";
import * as ctrl from "../controllers/expenses.js";
import { requireAuth } from "../middleware/auth.js";

export default function expensesRouter(db) {
  const r = Router();
  r.get("/expenses", (req, res, next) => ctrl.list(db, req, res, next));
  r.get("/expenses/:id", (req, res, next) => ctrl.getOne(db, req, res, next));
  r.post("/expenses", requireAuth(db), (req, res, next) => ctrl.create(db, req, res, next));
  r.patch("/expenses/:id", requireAuth(db), (req, res, next) => ctrl.patch(db, req, res, next));
  r.delete("/expenses/:id", requireAuth(db), (req, res, next) => ctrl.remove(db, req, res, next));
  return r;
}
