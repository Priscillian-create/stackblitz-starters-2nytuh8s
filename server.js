import app from "./app.js";
import db from "./db/index.js";
import dotenv from "dotenv";
import serverless from "serverless-http";

if (process.env.NODE_ENV !== "production") {
  dotenv.config();
  const host = process.env.HOST || "0.0.0.0";
  const port = Number(process.env.PORT || 6123);
  app.listen(port, host, async () => {
    try {
      await db.get("SELECT NOW() AS time");
      console.log(
        `Backend started at http://${host}:${port} (also http://localhost:${port}/) and connected to TiDB at ${process.env.DB_HOST || "localhost"}:${process.env.DB_PORT || 4000}`
      );
    } catch (e) {
      console.error(e && e.message ? e.message : e);
    }
  });
}

export default serverless(app);
