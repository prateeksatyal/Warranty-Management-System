import pool from "../config/db.js";

export async function getUserDashboardStats(userId) {
  const [productsRes, warrantiesRes, servicesRes, docsRes, expiringRes] =
    await Promise.all([
      pool.query(
        "SELECT COUNT(*)::int AS total_products FROM products WHERE user_id = $1",
        [userId]
      ),
      pool.query(
        `SELECT
           COUNT(*)::int AS total_warranties,
           COUNT(*) FILTER (WHERE w.end_date > CURRENT_DATE + INTERVAL '30 days')::int AS active_warranties,
           COUNT(*) FILTER (WHERE w.end_date >= CURRENT_DATE AND w.end_date <= CURRENT_DATE + INTERVAL '30 days')::int AS expiring_soon,
           COUNT(*) FILTER (WHERE w.end_date < CURRENT_DATE)::int AS expired_warranties
         FROM warranties w
         JOIN products p ON w.product_id = p.id
         WHERE p.user_id = $1`,
        [userId]
      ),
      pool.query(
        `SELECT
           COUNT(*)::int AS total_services,
           COALESCE(SUM(s.cost), 0)::numeric(10,2) AS total_repair_cost
         FROM service_records s
         JOIN products p ON s.product_id = p.id
         WHERE p.user_id = $1`,
        [userId]
      ),
      pool.query(
        "SELECT COUNT(*)::int AS total_documents FROM documents WHERE user_id = $1",
        [userId]
      ),
      pool.query(
        `SELECT w.id, w.provider, w.end_date, p.name AS product_name,
                (w.end_date - CURRENT_DATE)::int AS days_remaining
         FROM warranties w
         JOIN products p ON w.product_id = p.id
         WHERE p.user_id = $1
           AND w.end_date >= CURRENT_DATE
           AND w.end_date <= CURRENT_DATE + INTERVAL '30 days'
         ORDER BY w.end_date ASC
         LIMIT 5`,
        [userId]
      ),
    ]);

  return {
    total_products: productsRes.rows[0].total_products,
    total_warranties: warrantiesRes.rows[0].total_warranties,
    active_warranties: warrantiesRes.rows[0].active_warranties,
    expiring_soon: warrantiesRes.rows[0].expiring_soon,
    expired_warranties: warrantiesRes.rows[0].expired_warranties,
    total_services: servicesRes.rows[0].total_services,
    total_repair_cost: Number(servicesRes.rows[0].total_repair_cost),
    total_documents: docsRes.rows[0].total_documents,
    expiring_alerts: expiringRes.rows,
  };
}

export async function getAdminOverviewStats() {
  const [usersRes, productsRes, warrantiesRes, categoriesRes] =
    await Promise.all([
      pool.query("SELECT COUNT(*)::int AS total_users FROM users"),
      pool.query("SELECT COUNT(*)::int AS total_products FROM products"),
      pool.query("SELECT COUNT(*)::int AS total_warranties FROM warranties"),
      pool.query("SELECT COUNT(*)::int AS total_categories FROM categories"),
    ]);

  return {
    total_users: usersRes.rows[0].total_users,
    total_products: productsRes.rows[0].total_products,
    total_warranties: warrantiesRes.rows[0].total_warranties,
    total_categories: categoriesRes.rows[0].total_categories,
  };
}
