import pool from "../config/db.js";

export async function createServicesTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS service_records (
      id SERIAL PRIMARY KEY,
      product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      service_date DATE NOT NULL,
      service_center VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      cost NUMERIC(10, 2) DEFAULT 0.00,
      notes TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function findServicesByUser(userId) {
  const result = await pool.query(
    `SELECT s.*, p.name AS product_name, p.user_id
     FROM service_records s
     JOIN products p ON s.product_id = p.id
     WHERE p.user_id = $1
     ORDER BY s.service_date DESC`,
    [userId]
  );
  return result.rows;
}

export async function findAllServices() {
  const result = await pool.query(
    `SELECT s.*, p.name AS product_name, p.user_id, u.name AS owner_name
     FROM service_records s
     JOIN products p ON s.product_id = p.id
     JOIN users u ON p.user_id = u.id
     ORDER BY s.service_date DESC`
  );
  return result.rows;
}

export async function findServiceById(id) {
  const result = await pool.query(
    `SELECT s.*, p.user_id
     FROM service_records s
     JOIN products p ON s.product_id = p.id
     WHERE s.id = $1`,
    [id]
  );
  return result.rows[0];
}

export async function createService({
  productId,
  serviceDate,
  serviceCenter,
  description,
  cost,
  notes,
}) {
  const result = await pool.query(
    `INSERT INTO service_records (product_id, service_date, service_center, description, cost, notes)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [
      productId,
      serviceDate,
      serviceCenter,
      description,
      cost || 0,
      notes || null,
    ]
  );
  return result.rows[0];
}

export async function updateService(
  id,
  { serviceDate, serviceCenter, description, cost, notes }
) {
  const result = await pool.query(
    `UPDATE service_records
     SET service_date = COALESCE($1, service_date),
         service_center = COALESCE($2, service_center),
         description = COALESCE($3, description),
         cost = COALESCE($4, cost),
         notes = $5
     WHERE id = $6
     RETURNING *`,
    [serviceDate, serviceCenter, description, cost ?? 0, notes || null, id]
  );
  return result.rows[0];
}

export async function deleteService(id) {
  const result = await pool.query(
    "DELETE FROM service_records WHERE id = $1 RETURNING id",
    [id]
  );
  return result.rows[0];
}
