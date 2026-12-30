import {
  getUserDashboardStats,
  getAdminOverviewStats,
} from "../models/dashboardModel.js";

export async function getDashboardStats(req, res) {
  const stats = await getUserDashboardStats(req.userId);
  let adminOverview = null;

  if (req.userRole === "admin") {
    adminOverview = await getAdminOverviewStats();
  }

  res.json({ stats, adminOverview });
}
