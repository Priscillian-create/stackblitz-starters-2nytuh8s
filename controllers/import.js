// Import controllers: CSV products
import { parse } from "csv-parse/sync";

export const products = async (db, req, res, next) => {
  try {
    const text = typeof req.body === "string" ? req.body : "";
    if (!text || text.length < 1) {
      res.status(400).json({ data: null, error: "CSV body required" });
      return;
    }
    const records = parse(text, { columns: true, skip_empty_lines: true, trim: true });
    let count = 0;
    for (const row of records) {
      const name = row.name ?? row.product_name ?? null;
      const price = Number(row.price ?? row.unit_price);
      const stock = row.stock != null && row.stock !== "" ? Number(row.stock) : 0;
      const categoryRaw = row.category ?? row.product_category ?? null;
      const barcodeRaw = row.barcode ?? null;
      const expiryRaw = row.expirydate ?? null;
      const toNull = (v) => (v == null || v === "" || String(v).toLowerCase() === "null" ? null : v);
      const category = toNull(categoryRaw);
      const barcode = toNull(barcodeRaw);
      const expirydate = toNull(expiryRaw);
      if (!name || !isFinite(price) || price <= 0) continue;
      await db.run("INSERT INTO products (name, price, stock, category, barcode, expirydate) VALUES (?,?,?,?,?,?)", [
        name,
        price,
        isFinite(stock) && stock >= 0 ? stock : 0,
        category,
        barcode,
        expirydate,
      ]);
      count++;
    }
    res.json({ data: { imported: count }, error: null });
  } catch (e) {
    next(e);
  }
};

export const salesReceipts = async (db, req, res, next) => {
  try {
    const text = typeof req.body === "string" ? req.body : "";
    if (!text || text.length < 1) {
      res.status(400).json({ data: null, error: "CSV body required" });
      return;
    }
    const records = parse(text, { columns: true, skip_empty_lines: true, trim: true });
    let count = 0;
    const toNull = (v) => (v == null || v === "" || String(v).trim() === "?" || String(v).toLowerCase() === "null" ? null : v);
    const toBool = (v) => {
      if (v == null || v === "") return null;
      const s = String(v).trim().toLowerCase();
      if (s === "true") return true;
      if (s === "false") return false;
      return null;
    };
    const toNum = (v) => {
      if (v == null) return null;
      const s = String(v).trim();
      if (s === "" || s === "?" || s.toLowerCase() === "null") return null;
      const n = Number(s);
      return isFinite(n) ? n : null;
    };
    for (const row of records) {
      const id = toNull(row.id);
      const receiptnumber = toNull(row.receiptnumber);
      if (!id || !receiptnumber) continue;
      const total = toNum(row.total);
      const created_at = toNull(row.created_at);
      const updated_at = toNull(row.updated_at);
      const customername = toNull(row.customername);
      const customerphone = toNull(row.customerphone);
      const staff = toNull(row.staff);
      const discount = toNum(row.discount);
      const deleted = toBool(row.deleted) ?? false;
      const deletedat = toNull(row.deletedat);
      const paymentmethod = toNull(row.paymentmethod);
      await db.run(
        "INSERT INTO sales_receipts (id, receiptnumber, total, created_at, updated_at, customername, customerphone, staff, discount, deleted, deletedat, paymentmethod) VALUES (?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT (id) DO UPDATE SET receiptnumber=EXCLUDED.receiptnumber, total=EXCLUDED.total, created_at=COALESCE(EXCLUDED.created_at, sales_receipts.created_at), updated_at=EXCLUDED.updated_at, customername=EXCLUDED.customername, customerphone=EXCLUDED.customerphone, staff=EXCLUDED.staff, discount=EXCLUDED.discount, deleted=EXCLUDED.deleted, deletedat=EXCLUDED.deletedat, paymentmethod=EXCLUDED.paymentmethod",
        [
          id,
          receiptnumber,
          total,
          created_at,
          updated_at,
          customername,
          customerphone,
          staff,
          discount,
          deleted,
          deletedat,
          paymentmethod,
        ]
      );
      count++;
    }
    res.json({ data: { imported: count }, error: null });
  } catch (e) {
    next(e);
  }
};
