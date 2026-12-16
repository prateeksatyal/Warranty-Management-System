import { AppError } from "../utils/AppError.js";
import {
  findProductsByUser,
  findAllProducts,
  findProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../models/productModel.js";

export async function getProducts(req, res) {
  const products =
    req.userRole === "admin"
      ? await findAllProducts()
      : await findProductsByUser(req.userId);
  res.json({ products });
}

export async function getProduct(req, res) {
  const product = await findProductById(req.params.id);
  if (!product) {
    throw new AppError("Product not found", 404);
  }
  if (product.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this product", 403);
  }
  res.json({ product });
}

export async function addProduct(req, res) {
  const { name, brand, model, serial_number, purchase_date, purchase_price, notes } =
    req.body ?? {};

  if (!name?.trim() || !brand?.trim() || !purchase_date) {
    throw new AppError("Product name, brand, and purchase date are required", 400);
  }

  const product = await createProduct({
    userId: req.userId,
    name: name.trim(),
    brand: brand.trim(),
    model: model?.trim(),
    serialNumber: serial_number?.trim(),
    purchaseDate: purchase_date,
    purchasePrice: purchase_price ? Number(purchase_price) : 0,
    notes: notes?.trim(),
  });

  res.status(201).json({ message: "Product created", product });
}

export async function editProduct(req, res) {
  const existing = await findProductById(req.params.id);
  if (!existing) {
    throw new AppError("Product not found", 404);
  }
  if (existing.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this product", 403);
  }

  const { name, brand, model, serial_number, purchase_date, purchase_price, notes } =
    req.body ?? {};

  if (!name?.trim() || !brand?.trim() || !purchase_date) {
    throw new AppError("Product name, brand, and purchase date are required", 400);
  }

  const product = await updateProduct(req.params.id, {
    name: name.trim(),
    brand: brand.trim(),
    model: model?.trim(),
    serialNumber: serial_number?.trim(),
    purchaseDate: purchase_date,
    purchasePrice: purchase_price !== undefined ? Number(purchase_price) : existing.purchase_price,
    notes: notes?.trim(),
  });

  res.json({ message: "Product updated", product });
}

export async function removeProduct(req, res) {
  const existing = await findProductById(req.params.id);
  if (!existing) {
    throw new AppError("Product not found", 404);
  }
  if (existing.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this product", 403);
  }

  await deleteProduct(req.params.id);
  res.json({ message: "Product deleted" });
}
