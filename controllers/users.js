// Authentication middleware with simple JWT verification
import jwt from "jsonwebtoken";

export const signToken = (user) => {
  const secret = process.env.JWT_SECRET || "dev-secret";
  return jwt.sign({ sub: user.id, role: user.role }, secret, { expiresIn: "7d" });
};

export const requireAuth = (db) => async (req, res, next) => {
  try {
    const auth = req.headers.authorization || "";
    const parts = auth.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") {
      res.status(401).json({ data: null, error: "Unauthorized" });
      return;
    }
    const secret = process.env.JWT_SECRET || "dev-secret";
    const payload = jwt.verify(parts[1], secret);
    const user = await db.get("SELECT id, name, email, role FROM users WHERE id = ?", [payload.sub]);
    if (!user) {
      res.status(401).json({ data: null, error: "Unauthorized" });
      return;
    }
    req.user = user;
    next();
  } catch (e) {
    res.status(401).json({ data: null, error: "Unauthorized" });
  }
};

export const requireAdmin = () => (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    res.status(403).json({ data: null, error: "Forbidden" });
    return;
  }
  next();
};
