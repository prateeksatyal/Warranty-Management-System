import { Router } from "express";
import {
  getCategories,
  addCategory,
  editCategory,
  removeCategory,
} from "../controllers/categoryController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, getCategories);
router.post("/", protect, authorize("admin"), addCategory);
router.put("/:id", protect, authorize("admin"), editCategory);
router.delete("/:id", protect, authorize("admin"), removeCategory);

export default router;
