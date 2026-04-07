// Purchases controllers: create purchase increases stock, totals computed
export const list = async (db, req, res, next) => {
  try {
    const rows = await db.all(
      `SELECT pr.*, p.name as product_name FROM purchases pr 
       LEFT JOIN products p ON p.id = pr.product_id 
       ORDER BY pr.id DESC`
    );
    res.json({ data: rows, error: null });
  } catch (e) {
    next(e);
  }
};

export const getOne = async (db, req, res, next) => {
  try {
    const id = Number(req.params.id);
    const row = await db.get("SELECT * FROM purchases WHERE id = ?", [id]);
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
    const product_id = Number(req.body?.product_id);
    const quantity = Number(req.body?.quantity);
    const cost_price = Number(req.body?.cost_price);
    if (!product_id || !quantity || quantity < 1 || !cost_price || cost_price <= 0) {
      res.status(422).json({ data: null, error: "Invalid purchase" });
      return;
    }
    const product = await db.get("SELECT * FROM products WHERE id = ?", [product_id]);
    if (!product) {
      res.status(404).json({ data: null, error: "Product not found" });
      return;
    }
    const total = cost_price * quantity;
    const result = await db.run(
      "INSERT INTO purchases (product_id, quantity, cost_price, total) VALUES (?,?,?,?)",
      [product_id, quantity, cost_price, total]
    );
    await db.run("UPDATE products SET stock = stock + ? WHERE id = ?", [quantity, product_id]);
    const row = await db.get("SELECT * FROM purchases WHERE id = ?", [result.id]);
    res.status(201).json({ data: row, error: null });
  } catch (e) {
    next(e);
  }
};

export const patch = async (db, req, res, next) => {
  try {
    const id = Number(req.params.id);
    const existing = await db.get("SELECT * FROM purchases WHERE id = ?", [id]);
    if (!existing) {
      res.status(404).json({ data: null, error: "Not found" });
      return;
    }
    res.json({ data: existing, error: null });
  } catch (e) {
    next(e);
  }
};

export const remove = async (db, req, res, next) => {
  try {
    const id = Number(req.params.id);
    const existing = await db.get("SELECT * FROM purchases WHERE id = ?", [id]);
    if (!existing) {
      res.status(404).json({ data: null, error: "Not found" });
      return;
    }
    await db.run("DELETE FROM purchases WHERE id = ?", [id]);
    res.json({ data: { id }, error: null });
  } catch (e) {
    next(e);
  }
};
