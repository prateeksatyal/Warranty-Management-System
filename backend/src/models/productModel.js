import pool from "../config/db.js";

export async function createProductsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name VARCHAR(255) NOT NULL,
      brand VARCHAR(100) NOT NULL,
      model VARCHAR(100),
      serial_number VARCHAR(100),
      purchase_date DATE NOT NULL,
      purchase_price NUMERIC(10, 2) DEFAULT 0.00,
      notes TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function findProductsByUser(userId) {
  const result = await pool.query(
    `SELECT * FROM products WHERE user_id = $1 ORDER BY created_at DESC`,
    [userId]
  );
  return result.rows;
}

export async function findAllProducts() {
  const result = await pool.query(
    `SELECT p.*, u.name AS owner_name, u.email AS owner_email
     FROM products p
     JOIN users u ON p.user_id = u.id
     ORDER BY p.created_at DESC`
  );
  return result.rows;
}

export async function findProductById(id) {
  const result = await pool.query("SELECT * FROM products WHERE id = $1", [id]);
  return result.rows[0];
}

export async function createProduct({
  userId,
  name,
  brand,
  model,
  serialNumber,
  purchaseDate,
  purchasePrice,
  notes,
}) {
  const result = await pool.query(
    `INSERT INTO products (user_id, name, brand, model, serial_number, purchase_date, purchase_price, notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [
      userId,
      name,
      brand,
      model || null,
      serialNumber || null,
      purchaseDate,
      purchasePrice || 0,
      notes || null,
    ]
  );
  return result.rows[0];
}

export async function updateProduct(
  id,
  { name, brand, model, serialNumber, purchaseDate, purchasePrice, notes }
) {
  const result = await pool.query(
    `UPDATE products
     SET name = COALESCE($1, name),
         brand = COALESCE($2, brand),
         model = $3,
         serial_number = $4,
         purchase_date = COALESCE($5, purchase_date),
         purchase_price = COALESCE($6, purchase_price),
         notes = $7,
         updated_at = NOW()
     WHERE id = $8
     RETURNING *`,
    [
      name,
      brand,
      model || null,
      serialNumber || null,
      purchaseDate,
      purchasePrice ?? 0,
      notes || null,
      id,
    ]
  );
  return result.rows[0];
}

export async function deleteProduct(id) {
  const result = await pool.query(
    "DELETE FROM products WHERE id = $1 RETURNING id",
    [id]
  );
  return result.rows[0];
}
