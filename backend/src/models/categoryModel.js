import pool from "../config/db.js";

export async function createCategoriesTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS categories (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) UNIQUE NOT NULL,
      description TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function findAllCategories() {
  const result = await pool.query(
    `SELECT * FROM categories ORDER BY name ASC`
  );
  return result.rows;
}

export async function findCategoryById(id) {
  const result = await pool.query("SELECT * FROM categories WHERE id = $1", [
    id,
  ]);
  return result.rows[0];
}

export async function createCategory({ name, description }) {
  const result = await pool.query(
    `INSERT INTO categories (name, description)
     VALUES ($1, $2)
     RETURNING *`,
    [name, description || null]
  );
  return result.rows[0];
}

export async function updateCategory(id, { name, description }) {
  const result = await pool.query(
    `UPDATE categories
     SET name = COALESCE($1, name),
         description = $2
     WHERE id = $3
     RETURNING *`,
    [name, description || null, id]
  );
  return result.rows[0];
}

export async function deleteCategory(id) {
  const result = await pool.query(
    "DELETE FROM categories WHERE id = $1 RETURNING id",
    [id]
  );
  return result.rows[0];
}
