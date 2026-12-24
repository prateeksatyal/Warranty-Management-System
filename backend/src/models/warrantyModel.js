import pool from "../config/db.js";

export async function createWarrantiesTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS warranties (
      id SERIAL PRIMARY KEY,
      product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      provider VARCHAR(255) NOT NULL,
      warranty_type VARCHAR(100) NOT NULL DEFAULT 'Manufacturer Standard',
      start_date DATE NOT NULL,
      end_date DATE NOT NULL,
      coverage_details TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function findWarrantiesByUser(userId) {
  const result = await pool.query(
    `SELECT w.*, p.name AS product_name, p.brand AS product_brand, p.user_id
     FROM warranties w
     JOIN products p ON w.product_id = p.id
     WHERE p.user_id = $1
     ORDER BY w.end_date ASC`,
    [userId]
  );
  return result.rows;
}

export async function findAllWarranties() {
  const result = await pool.query(
    `SELECT w.*, p.name AS product_name, p.brand AS product_brand, p.user_id, u.name AS owner_name
     FROM warranties w
     JOIN products p ON w.product_id = p.id
     JOIN users u ON p.user_id = u.id
     ORDER BY w.end_date ASC`
  );
  return result.rows;
}

export async function findWarrantyById(id) {
  const result = await pool.query(
    `SELECT w.*, p.user_id, p.name AS product_name
     FROM warranties w
     JOIN products p ON w.product_id = p.id
     WHERE w.id = $1`,
    [id]
  );
  return result.rows[0];
}

export async function createWarranty({
  productId,
  provider,
  warrantyType,
  startDate,
  endDate,
  coverageDetails,
}) {
  const result = await pool.query(
    `INSERT INTO warranties (product_id, provider, warranty_type, start_date, end_date, coverage_details)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [
      productId,
      provider,
      warrantyType || "Manufacturer Standard",
      startDate,
      endDate,
      coverageDetails || null,
    ]
  );
  return result.rows[0];
}

export async function updateWarranty(
  id,
  { provider, warrantyType, startDate, endDate, coverageDetails }
) {
  const result = await pool.query(
    `UPDATE warranties
     SET provider = COALESCE($1, provider),
         warranty_type = COALESCE($2, warranty_type),
         start_date = COALESCE($3, start_date),
         end_date = COALESCE($4, end_date),
         coverage_details = $5
     WHERE id = $6
     RETURNING *`,
    [provider, warrantyType, startDate, endDate, coverageDetails || null, id]
  );
  return result.rows[0];
}

export async function deleteWarranty(id) {
  const result = await pool.query(
    "DELETE FROM warranties WHERE id = $1 RETURNING id",
    [id]
  );
  return result.rows[0];
}
