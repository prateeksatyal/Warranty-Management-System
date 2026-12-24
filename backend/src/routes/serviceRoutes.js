import { Router } from "express";
import {
  getServices,
  addService,
  editService,
  removeService,
} from "../controllers/serviceController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);

router.get("/", getServices);
router.post("/", addService);
router.put("/:id", editService);
router.delete("/:id", removeService);

export default router;
