import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sqlite3 from "sqlite3";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const DATABASE_PATH = process.env.DATABASE_PATH || "./db/cinemahub.sqlite";

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database(DATABASE_PATH);

function all(sql, params = []) {
  return new Promise((resolve, reject) => db.all(sql, params, (error, rows) => error ? reject(error) : resolve(rows)));
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => db.get(sql, params, (error, row) => error ? reject(error) : resolve(row)));
}

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function callback(error) {
      if (error) reject(error);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", database: DATABASE_PATH });
});

app.get("/api/titles", async (req, res) => {
  try {
    const { q = "", type = "", genre = "", status = "" } = req.query;
    const rows = await all(
      `
      SELECT
        t.id,
        t.title,
        t.original_title AS originalTitle,
        ct.name AS type,
        t.year,
        t.rating,
        cs.name AS status,
        t.poster_url AS poster,
        t.backdrop_url AS backdrop,
        t.description,
        t.trailer_url AS trailer,
        GROUP_CONCAT(DISTINCT g.name) AS genres
      FROM titles t
      JOIN content_types ct ON ct.id = t.type_id
      JOIN content_statuses cs ON cs.id = t.status_id
      LEFT JOIN content_genres cg ON cg.title_id = t.id
      LEFT JOIN genres g ON g.id = cg.genre_id
      WHERE
        (? = '' OR LOWER(t.title) LIKE LOWER('%' || ? || '%') OR LOWER(t.original_title) LIKE LOWER('%' || ? || '%'))
        AND (? = '' OR ct.name = ?)
        AND (? = '' OR cs.name = ?)
        AND (? = '' OR EXISTS (
          SELECT 1
          FROM content_genres cg2
          JOIN genres g2 ON g2.id = cg2.genre_id
          WHERE cg2.title_id = t.id AND g2.name = ?
        ))
      GROUP BY t.id
      ORDER BY t.rating DESC
      `,
      [q, q, q, type, type, status, status, genre, genre]
    );
    res.json(rows.map((row) => ({ ...row, genres: row.genres ? row.genres.split(",") : [] })));
  } catch (error) {
    res.status(500).json({ error: "Failed to load titles", details: error.message });
  }
});

app.get("/api/titles/:id", async (req, res) => {
  try {
    const title = await get(
      `
      SELECT
        t.id,
        t.title,
        t.original_title AS originalTitle,
        ct.name AS type,
        t.year,
        t.rating,
        cs.name AS status,
        t.poster_url AS poster,
        t.backdrop_url AS backdrop,
        t.description,
        t.trailer_url AS trailer
      FROM titles t
      JOIN content_types ct ON ct.id = t.type_id
      JOIN content_statuses cs ON cs.id = t.status_id
      WHERE t.id = ?
      `,
      [req.params.id]
    );

    if (!title) return res.status(404).json({ error: "Title not found" });

    const genres = await all(
      "SELECT g.name FROM content_genres cg JOIN genres g ON g.id = cg.genre_id WHERE cg.title_id = ? ORDER BY g.name",
      [req.params.id]
    );

    const cast = await all(
      "SELECT cm.name, cc.role_name AS roleName FROM content_cast cc JOIN cast_members cm ON cm.id = cc.cast_member_id WHERE cc.title_id = ? ORDER BY cm.name",
      [req.params.id]
    );

    res.json({ ...title, genres: genres.map((item) => item.name), cast });
  } catch (error) {
    res.status(500).json({ error: "Failed to load title", details: error.message });
  }
});

app.post("/api/titles", async (req, res) => {
  try {
    const { title, originalTitle, typeId, year, rating, statusId, poster, backdrop, description, trailer } = req.body;
    if (!title || !typeId || !statusId) return res.status(400).json({ error: "title, typeId and statusId are required" });
    const result = await run(
      `INSERT INTO titles (title, original_title, type_id, year, rating, status_id, poster_url, backdrop_url, description, trailer_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, originalTitle, typeId, year, rating, statusId, poster, backdrop, description, trailer]
    );
    res.status(201).json({ id: result.id });
  } catch (error) {
    res.status(500).json({ error: "Failed to create title", details: error.message });
  }
});

app.patch("/api/titles/:id/rating", async (req, res) => {
  try {
    const { rating } = req.body;
    if (rating < 0 || rating > 10) return res.status(400).json({ error: "rating must be between 0 and 10" });
    const result = await run("UPDATE titles SET rating = ? WHERE id = ?", [rating, req.params.id]);
    res.json({ updated: result.changes });
  } catch (error) {
    res.status(500).json({ error: "Failed to update rating", details: error.message });
  }
});

app.delete("/api/user-list/:id", async (req, res) => {
  try {
    const result = await run("DELETE FROM user_list_items WHERE id = ?", [req.params.id]);
    res.json({ deleted: result.changes });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete list item", details: error.message });
  }
});

app.get("/api/users/:userId/list", async (req, res) => {
  try {
    const rows = await all(
      `
      SELECT
        uli.id AS listItemId,
        uli.list_status AS listStatus,
        t.id AS titleId,
        t.title,
        ct.name AS type,
        t.year,
        t.rating,
        ur.score AS userRating,
        ur.comment
      FROM user_list_items uli
      JOIN titles t ON t.id = uli.title_id
      JOIN content_types ct ON ct.id = t.type_id
      LEFT JOIN user_ratings ur
        ON ur.user_id = uli.user_id
       AND ur.title_id = uli.title_id
      WHERE uli.user_id = ?
      ORDER BY uli.added_at DESC
      `,
      [req.params.userId]
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Failed to load user list", details: error.message });
  }
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`CinemaHub backend is running: http://127.0.0.1:${PORT}`);
});
