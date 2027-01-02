import pool from "../config/db.js";

export async function createDocumentsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS documents (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
      doc_type VARCHAR(50) NOT NULL DEFAULT 'receipt',
      file_name VARCHAR(255) NOT NULL,
      file_path TEXT NOT NULL,
      file_size INTEGER DEFAULT 0,
      uploaded_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function findDocumentsByUser(userId) {
  const result = await pool.query(
    `SELECT d.*, p.name AS product_name
     FROM documents d
     LEFT JOIN products p ON d.product_id = p.id
     WHERE d.user_id = $1
     ORDER BY d.uploaded_at DESC`,
    [userId]
  );
  return result.rows;
}

export async function findAllDocuments() {
  const result = await pool.query(
    `SELECT d.*, p.name AS product_name, u.name AS owner_name
     FROM documents d
     LEFT JOIN products p ON d.product_id = p.id
     JOIN users u ON d.user_id = u.id
     ORDER BY d.uploaded_at DESC`
  );
  return result.rows;
}

export async function findDocumentById(id) {
  const result = await pool.query("SELECT * FROM documents WHERE id = $1", [id]);
  return result.rows[0];
}

export async function createDocument({
  userId,
  productId,
  docType,
  fileName,
  filePath,
  fileSize,
}) {
  const result = await pool.query(
    `INSERT INTO documents (user_id, product_id, doc_type, file_name, file_path, file_size)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [userId, productId || null, docType || "receipt", fileName, filePath, fileSize || 0]
  );
  return result.rows[0];
}

export async function updateDocument(id, { docType, productId }) {
  const result = await pool.query(
    `UPDATE documents
     SET doc_type = COALESCE($1, doc_type),
         product_id = $2
     WHERE id = $3
     RETURNING *`,
    [docType || null, productId || null, id]
  );
  return result.rows[0];
}

export async function deleteDocument(id) {
  const result = await pool.query(
    "DELETE FROM documents WHERE id = $1 RETURNING id",
    [id]
  );
  return result.rows[0];
}
