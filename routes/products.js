// Routes mapping to products controllers
import { Router } from "express";
import * as ctrl from "../controllers/products.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

export default function productsRouter(db) {
  const r = Router();
  r.get("/products", (req, res, next) => ctrl.list(db, req, res, next));
  r.get("/products/:id", (req, res, next) => ctrl.getOne(db, req, res, next));
  r.post("/products", requireAuth(db), requireAdmin(), (req, res, next) =>
    ctrl.create(db, req, res, next)
  );
  r.patch("/products/:id", requireAuth(db), requireAdmin(), (req, res, next) =>
    ctrl.patch(db, req, res, next)
  );
  r.delete("/products/:id", requireAuth(db), requireAdmin(), (req, res, next) =>
    ctrl.remove(db, req, res, next)
  );
  return r;
}
