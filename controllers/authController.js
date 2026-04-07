import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../db/index.js";

export const registerUser = async (req, res) => {
  try {
    const username = String(req.body?.username || "").trim();
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = String(req.body?.password || "");
    if (!username || !email || !password) {
      res.status(400).json({ data: null, error: "username, email and password are required" });
      return;
    }
    const existing = await db.get("SELECT id FROM users WHERE email = ? OR username = ? LIMIT 1", [email, username]);
    if (existing) {
      res.status(400).json({ data: null, error: "User with email or username already exists" });
      return;
    }
    const hash = await bcrypt.hash(password, 10);
    await db.run("INSERT INTO users (username, email, password) VALUES (?,?,?)", [username, email, hash]);
    res.status(201).json({ data: { message: "User registered" }, error: null });
  } catch (e) {
    res.status(500).json({ data: null, error: e.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = String(req.body?.password || "");
    if (!email || !password) {
      res.status(400).json({ data: null, error: "email and password are required" });
      return;
    }
    const user = await db.get("SELECT id, username, password FROM users WHERE email = ? LIMIT 1", [email]);
    if (!user) {
      res.status(401).json({ data: null, error: "Invalid credentials" });
      return;
    }
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      res.status(401).json({ data: null, error: "Invalid credentials" });
      return;
    }
    const secret = process.env.JWT_SECRET || "dev-secret";
    const token = jwt.sign({ userId: user.id }, secret, { expiresIn: "7d" });
    res.json({ data: { token, user: { id: user.id, username: user.username } }, error: null });
  } catch (e) {
    res.status(500).json({ data: null, error: e.message });
  }
};
