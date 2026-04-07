// Profiles controllers
export const list = async (db, req, res, next) => {
  try {
    const rows = await db.all(
      `SELECT pr.id, pr.user_id, pr.phone, pr.address, u.name as user_name, u.email as user_email 
       FROM profiles pr LEFT JOIN users u ON u.id = pr.user_id
       ORDER BY pr.id DESC`
    );
    res.json({ data: rows, error: null });
  } catch (e) {
    next(e);
  }
};

export const create = async (db, req, res, next) => {
  try {
    const { user_id, phone = null, address = null } = req.body || {};
    if (!user_id) {
      res.status(422).json({ data: null, error: "Invalid profile" });
      return;
    }
    const user = await db.get("SELECT id FROM users WHERE id = ?", [Number(user_id)]);
    if (!user) {
      res.status(404).json({ data: null, error: "User not found" });
      return;
    }
    const exists = await db.get("SELECT id FROM profiles WHERE user_id = ?", [Number(user_id)]);
    if (exists) {
      res.status(409).json({ data: null, error: "Profile exists" });
      return;
    }
    const result = await db.run(
      "INSERT INTO profiles (user_id, phone, address) VALUES (?,?,?)",
      [Number(user_id), phone, address]
    );
    const row = await db.get("SELECT * FROM profiles WHERE id = ?", [result.id]);
    res.status(201).json({ data: row, error: null });
  } catch (e) {
    next(e);
  }
};
