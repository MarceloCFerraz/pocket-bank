import { Pool } from "pg";
import "dotenv/config";

// A connection *pool* is a set of reusable, already-open database connections.
// Opening a brand-new connection for every request is slow, so instead we keep
// a handful open and borrow one whenever we need it (then hand it back).
//
// You run SQL through it like this:   const result = await pool.query("SELECT ...")
// and the rows come back as:          result.rows   (an array of objects)
//
// You'll start using this in Level 1.
export const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});
