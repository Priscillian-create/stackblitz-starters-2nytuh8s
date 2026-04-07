// Products controllers with standardized responses
export const list = async (db, req, res, next) => {
  try {
    const rows = await db.all("SELECT id, name, price, category FROM products ORDER BY id DESC");
    const data = rows.map((r) => ({
      id: r.id,
      name: r.name,
      price: r.price != null ? Number(r.price) : null,
      category: r.category ?? null,
    }));
    res.json(data);
  } catch (e) {
    next(e);
  }
};

export const getOne = async (db, req, res, next) => {
  try {
    const id = Number(req.params.id);
    const row = await db.get("SELECT * FROM products WHERE id = ?", [id]);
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
    const { name, price, stock = 0, category = null, barcode = null, expirydate = null } = req.body || {};
    if (!name || !price || Number(price) <= 0) {
      res.status(422).json({ data: null, error: "Invalid product" });
      return;
    }
    const result = await db.run(
      "INSERT INTO products (name, price, stock, category, barcode, expirydate) VALUES (?,?,?,?,?,?)",
      [name, Number(price), Number(stock) || 0, category, barcode, expirydate]
    );
    const row = await db.get("SELECT * FROM products WHERE id = ?", [result.id]);
    res.status(201).json({ data: row, error: null });
  } catch (e) {
    next(e);
  }
};

export const patch = async (db, req, res, next) => {
  try {
    const id = Number(req.params.id);
    const existing = await db.get("SELECT * FROM products WHERE id = ?", [id]);
    if (!existing) {
      res.status(404).json({ data: null, error: "Not found" });
      return;
    }
    const name = req.body?.name ?? existing.name;
    const price = req.body?.price != null ? Number(req.body.price) : existing.price;
    const stock = req.body?.stock != null ? Number(req.body.stock) : existing.stock;
    const category = req.body?.category ?? existing.category;
    const barcode = req.body?.barcode ?? existing.barcode ?? null;
    const expirydate = req.body?.expirydate ?? existing.expirydate ?? null;
    await db.run("UPDATE products SET name=?, price=?, stock=?, category=?, barcode=?, expirydate=? WHERE id=?", [
      name,
      price,
      stock,
      category,
      barcode,
      expirydate,
      id,
    ]);
    const row = await db.get("SELECT * FROM products WHERE id = ?", [id]);
    res.json({ data: row, error: null });
  } catch (e) {
    next(e);
  }
};

export const remove = async (db, req, res, next) => {
  try {
    const id = Number(req.params.id);
    const existing = await db.get("SELECT * FROM products WHERE id = ?", [id]);
    if (!existing) {
      res.status(404).json({ data: null, error: "Not found" });
      return;
    }
    await db.run("DELETE FROM products WHERE id = ?", [id]);
    res.json({ data: { id }, error: null });
  } catch (e) {
    next(e);
  }
};
