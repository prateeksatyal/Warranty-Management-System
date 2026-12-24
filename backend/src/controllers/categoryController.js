import { AppError } from "../utils/AppError.js";
import {
  findAllCategories,
  findCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../models/categoryModel.js";

export async function getCategories(req, res) {
  const categories = await findAllCategories();
  res.json({ categories });
}

export async function addCategory(req, res) {
  const { name, description } = req.body ?? {};
  if (!name?.trim()) {
    throw new AppError("Category name is required", 400);
  }
  const category = await createCategory({
    name: name.trim(),
    description: description?.trim(),
  });
  res.status(201).json({ message: "Category created", category });
}

export async function editCategory(req, res) {
  const existing = await findCategoryById(req.params.id);
  if (!existing) {
    throw new AppError("Category not found", 404);
  }
  const { name, description } = req.body ?? {};
  if (!name?.trim()) {
    throw new AppError("Category name is required", 400);
  }
  const category = await updateCategory(req.params.id, {
    name: name.trim(),
    description: description?.trim(),
  });
  res.json({ message: "Category updated", category });
}

export async function removeCategory(req, res) {
  const existing = await findCategoryById(req.params.id);
  if (!existing) {
    throw new AppError("Category not found", 404);
  }
  await deleteCategory(req.params.id);
  res.json({ message: "Category deleted" });
}
