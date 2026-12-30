import { Router } from "express";
import {
  getAllUsers,
  changeUserRole,
  removeUser,
} from "../controllers/adminController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect, authorize("admin"));

router.get("/users", getAllUsers);
router.put("/users/:id/role", changeUserRole);
router.delete("/users/:id", removeUser);

export default router;
