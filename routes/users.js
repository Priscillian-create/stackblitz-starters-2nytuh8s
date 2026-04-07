// Routes mapping to users controllers
import { Router } from "express";
import * as ctrl from "../controllers/users.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

export default function usersRouter(db) {
  const r = Router();
  r.get("/users", requireAuth(db), requireAdmin(), (req, res, next) => ctrl.list(db, req, res, next));
  r.get("/users/:id", requireAuth(db), (req, res, next) => ctrl.getOne(db, req, res, next));
  r.post("/users", requireAuth(db), requireAdmin(), (req, res, next) => ctrl.create(db, req, res, next));
  r.patch("/users/:id", requireAuth(db), requireAdmin(), (req, res, next) => ctrl.patch(db, req, res, next));
  r.delete("/users/:id", requireAuth(db), requireAdmin(), (req, res, next) => ctrl.remove(db, req, res, next));
  return r;
}
