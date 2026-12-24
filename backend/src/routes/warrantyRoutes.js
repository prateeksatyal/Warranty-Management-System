import { Router } from "express";
import {
  getWarranties,
  addWarranty,
  editWarranty,
  removeWarranty,
} from "../controllers/warrantyController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);

router.get("/", getWarranties);
router.post("/", addWarranty);
router.put("/:id", editWarranty);
router.delete("/:id", removeWarranty);

export default router;
