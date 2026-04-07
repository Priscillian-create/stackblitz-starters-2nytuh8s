// Reports controllers
export const salesTotal = async (db, req, res, next) => {
  try {
    const row = await db.get("SELECT COALESCE(SUM(total),0) AS total FROM sales");
    res.json({ data: row.total, error: null });
  } catch (e) {
    next(e);
  }
};

export const expensesTotal = async (db, req, res, next) => {
  try {
    const row = await db.get("SELECT COALESCE(SUM(amount),0) AS total FROM expenses");
    res.json({ data: row.total, error: null });
  } catch (e) {
    next(e);
  }
};

export const profit = async (db, req, res, next) => {
  try {
    const sales = await db.get("SELECT COALESCE(SUM(total),0) AS total FROM sales");
    const expenses = await db.get("SELECT COALESCE(SUM(amount),0) AS total FROM expenses");
    const p = Number(sales.total) - Number(expenses.total);
    res.json({ data: { revenue: Number(sales.total), expenses: Number(expenses.total), profit: p }, error: null });
  } catch (e) {
    next(e);
  }
};

export const lowStock = async (db, req, res, next) => {
  try {
    const threshold = Number(req.query.threshold ?? 5);
    const rows = await db.all("SELECT * FROM products WHERE stock <= ? ORDER BY stock ASC", [threshold]);
    res.json({ data: rows, error: null });
  } catch (e) {
    next(e);
  }
};
