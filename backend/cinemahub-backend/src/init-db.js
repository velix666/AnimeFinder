import fs from "node:fs";
import path from "node:path";
import sqlite3 from "sqlite3";
import dotenv from "dotenv";

dotenv.config();

const dbPath = process.env.DATABASE_PATH || "./db/cinemahub.sqlite";
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new sqlite3.Database(dbPath);
const schema = fs.readFileSync("./db/schema.sql", "utf-8");
const seed = fs.readFileSync("./db/seed.sql", "utf-8");

db.exec(schema + "\n" + seed, (error) => {
  if (error) {
    console.error("Database initialization failed:", error);
    process.exit(1);
  }
  console.log(`Database initialized: ${dbPath}`);
  db.close();
});
