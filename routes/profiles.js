// Routes mapping to profiles controllers
import { Router } from "express";
import * as ctrl from "../controllers/profiles.js";
import { requireAuth } from "../middleware/auth.js";

export default function profilesRouter(db) {
  const r = Router();
  r.get("/profiles", requireAuth(db), (req, res, next) => ctrl.list(db, req, res, next));
  r.post("/profiles", requireAuth(db), (req, res, next) => ctrl.create(db, req, res, next));
  return r;
}
