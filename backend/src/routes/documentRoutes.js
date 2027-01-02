import { Router } from "express";
import {
  getDocuments,
  uploadDocument,
  editDocument,
  removeDocument,
} from "../controllers/documentController.js";
import { protect } from "../middleware/authMiddleware.js";
import { uploadDocumentFile } from "../middleware/uploadMiddleware.js";

const router = Router();

router.use(protect);

router.get("/", getDocuments);
router.post("/", uploadDocumentFile.single("file"), uploadDocument);
router.put("/:id", editDocument);
router.delete("/:id", removeDocument);

export default router;
