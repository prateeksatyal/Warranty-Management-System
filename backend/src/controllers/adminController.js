import { AppError } from "../utils/AppError.js";
import {
  findAllUsers,
  findById,
  updateUserRole,
  deleteUserById,
} from "../models/userModel.js";

export async function getAllUsers(req, res) {
  const users = await findAllUsers();
  res.json({ users });
}

export async function changeUserRole(req, res) {
  const targetId = Number(req.params.id);
  const { role } = req.body ?? {};

  if (!["user", "admin"].includes(role)) {
    throw new AppError("Role must be either 'user' or 'admin'", 400);
  }
  if (targetId === req.userId) {
    throw new AppError("You cannot change your own role", 400);
  }

  const existing = await findById(targetId);
  if (!existing) {
    throw new AppError("User not found", 404);
  }

  const user = await updateUserRole(targetId, role);
  res.json({ message: "User role updated", user });
}

export async function removeUser(req, res) {
  const targetId = Number(req.params.id);
  if (targetId === req.userId) {
    throw new AppError("You cannot delete your own account", 400);
  }

  const existing = await findById(targetId);
  if (!existing) {
    throw new AppError("User not found", 404);
  }

  await deleteUserById(targetId);
  res.json({ message: "User deleted" });
}
