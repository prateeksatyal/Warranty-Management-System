import { AppError } from "../utils/AppError.js";
import { findProductById } from "../models/productModel.js";
import {
  findServicesByUser,
  findAllServices,
  findServiceById,
  createService,
  updateService,
  deleteService,
} from "../models/serviceModel.js";

export async function getServices(req, res) {
  const services =
    req.userRole === "admin"
      ? await findAllServices()
      : await findServicesByUser(req.userId);
  res.json({ services });
}

export async function addService(req, res) {
  const { product_id, service_date, service_center, description, cost, notes } =
    req.body ?? {};

  if (!product_id || !service_date || !service_center?.trim() || !description?.trim()) {
    throw new AppError(
      "Product, service date, service center, and description are required",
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

  const service = await createService({
    productId: product_id,
    serviceDate: service_date,
    serviceCenter: service_center.trim(),
    description: description.trim(),
    cost: cost ? Number(cost) : 0,
    notes: notes?.trim(),
  });

  res.status(201).json({ message: "Service record created", service });
}

export async function editService(req, res) {
  const existing = await findServiceById(req.params.id);
  if (!existing) {
    throw new AppError("Service record not found", 404);
  }
  if (existing.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this service record", 403);
  }

  const { service_date, service_center, description, cost, notes } =
    req.body ?? {};

  const service = await updateService(req.params.id, {
    serviceDate: service_date || existing.service_date,
    serviceCenter: service_center?.trim() || existing.service_center,
    description: description?.trim() || existing.description,
    cost: cost !== undefined ? Number(cost) : existing.cost,
    notes: notes?.trim(),
  });

  res.json({ message: "Service record updated", service });
}

export async function removeService(req, res) {
  const existing = await findServiceById(req.params.id);
  if (!existing) {
    throw new AppError("Service record not found", 404);
  }
  if (existing.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this service record", 403);
  }

  await deleteService(req.params.id);
  res.json({ message: "Service record deleted" });
}
