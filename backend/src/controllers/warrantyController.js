import { AppError } from "../utils/AppError.js";
import { findProductById } from "../models/productModel.js";
import {
  findWarrantiesByUser,
  findAllWarranties,
  findWarrantyById,
  createWarranty,
  updateWarranty,
  deleteWarranty,
} from "../models/warrantyModel.js";

function computeStatus(endDate) {
  const now = new Date();
  const end = new Date(endDate);
  const diffDays = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return { status: "Expired", days_remaining: 0 };
  if (diffDays <= 30) return { status: "Expiring Soon", days_remaining: diffDays };
  return { status: "Active", days_remaining: diffDays };
}

export async function getWarranties(req, res) {
  const rows =
    req.userRole === "admin"
      ? await findAllWarranties()
      : await findWarrantiesByUser(req.userId);

  const warranties = rows.map((w) => ({ ...w, ...computeStatus(w.end_date) }));
  res.json({ warranties });
}

export async function addWarranty(req, res) {
  const {
    product_id,
    provider,
    warranty_type,
    start_date,
    end_date,
    coverage_details,
  } = req.body ?? {};

  if (!product_id || !provider?.trim() || !start_date || !end_date) {
    throw new AppError(
      "Product, provider, start date, and end date are required",
      400
    );
  }

  const product = await findProductById(product_id);
  if (!product) {
    throw new AppError("Product not found", 404);
  }
  if (product.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this product", 403);
  }

  const warranty = await createWarranty({
    productId: product_id,
    provider: provider.trim(),
    warrantyType: warranty_type?.trim(),
    startDate: start_date,
    endDate: end_date,
    coverageDetails: coverage_details?.trim(),
  });

  res.status(201).json({ message: "Warranty created", warranty });
}

export async function editWarranty(req, res) {
  const existing = await findWarrantyById(req.params.id);
  if (!existing) {
    throw new AppError("Warranty not found", 404);
  }
  if (existing.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this warranty", 403);
  }

  const { provider, warranty_type, start_date, end_date, coverage_details } =
    req.body ?? {};

  const warranty = await updateWarranty(req.params.id, {
    provider: provider?.trim() || existing.provider,
    warrantyType: warranty_type?.trim() || existing.warranty_type,
    startDate: start_date || existing.start_date,
    endDate: end_date || existing.end_date,
    coverageDetails: coverage_details?.trim(),
  });

  res.json({ message: "Warranty updated", warranty });
}

export async function removeWarranty(req, res) {
  const existing = await findWarrantyById(req.params.id);
  if (!existing) {
    throw new AppError("Warranty not found", 404);
  }
  if (existing.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this warranty", 403);
  }

  await deleteWarranty(req.params.id);
  res.json({ message: "Warranty deleted" });
}
