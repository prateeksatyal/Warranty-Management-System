import { Router } from "express";
import {
  register,
  login,
  logout,
  me,
  updateProfile,
  changePassword,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { uploadProfilePicture } from "../middleware/uploadMiddleware.js";

const router = Router();

router.post(
  "/register",
  uploadProfilePicture.single("profile_picture"),
  register
);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protect, me);
router.put(
  "/profile",
  protect,
  uploadProfilePicture.single("profile_picture"),
  updateProfile
);
router.put("/password", protect, changePassword);

export default router;
