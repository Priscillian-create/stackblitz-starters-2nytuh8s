// Expenses controllers with standard responses
export const list = async (db, req, res, next) => {
  try {
    const rows = await db.all("SELECT * FROM expenses ORDER BY id DESC");
    res.json({ data: rows, error: null });
  } catch (e) {
    next(e);
  }
};

export const getOne = async (db, req, res, next) => {
  try {
    const id = Number(req.params.id);
    const row = await db.get("SELECT * FROM expenses WHERE id = ?", [id]);
    if (!row) {
      res.status(404).json({ data: null, error: "Not found" });
      return;
    }
    res.json({ data: row, error: null });
  } catch (e) {
    next(e);
  }
};

export const create = async (db, req, res, next) => {
  try {
    const { title, amount, category = null } = req.body || {};
    if (!title || !amount || Number(amount) <= 0) {
      res.status(422).json({ data: null, error: "Invalid expense" });
      return;
    }
    const result = await db.run(
      "INSERT INTO expenses (title, amount, category) VALUES (?,?,?)",
      [title, Number(amount), category]
    );
    const row = await db.get("SELECT * FROM expenses WHERE id = ?", [result.id]);
    res.status(201).json({ data: row, error: null });
  } catch (e) {
    next(e);
  }
};

export const patch = async (db, req, res, next) => {
  try {
    const id = Number(req.params.id);
    const existing = await db.get("SELECT * FROM expenses WHERE id = ?", [id]);
    if (!existing) {
      res.status(404).json({ data: null, error: "Not found" });
      return;
    }
    const title = req.body?.title ?? existing.title;
    const amount = req.body?.amount != null ? Number(req.body.amount) : existing.amount;
    const category = req.body?.category ?? existing.category;
    await db.run("UPDATE expenses SET title=?, amount=?, category=? WHERE id=?", [
      title,
      amount,
      category,
      id,
    ]);
    const row = await db.get("SELECT * FROM expenses WHERE id = ?", [id]);
    res.json({ data: row, error: null });
  } catch (e) {
    next(e);
  }
};

export const remove = async (db, req, res, next) => {
  try {
    const id = Number(req.params.id);
    const existing = await db.get("SELECT * FROM expenses WHERE id = ?", [id]);
    if (!existing) {
      res.status(404).json({ data: null, error: "Not found" });
      return;
    }
    await db.run("DELETE FROM expenses WHERE id = ?", [id]);
    res.json({ data: { id }, error: null });
  } catch (e) {
    next(e);
  }
};
