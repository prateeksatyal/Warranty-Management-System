import { AppError } from "../utils/AppError.js";
import {
  findDocumentsByUser,
  findAllDocuments,
  findDocumentById,
  createDocument,
  deleteDocument,
} from "../models/documentModel.js";

export async function getDocuments(req, res) {
  const documents =
    req.userRole === "admin"
      ? await findAllDocuments()
      : await findDocumentsByUser(req.userId);
  res.json({ documents });
}

export async function uploadDocument(req, res) {
  if (!req.file) {
    throw new AppError("Please select a file to upload", 400);
  }

  const { product_id, doc_type } = req.body ?? {};
  const document = await createDocument({
    userId: req.userId,
    productId: product_id || null,
    docType: doc_type || "receipt",
    fileName: req.file.originalname,
    filePath: `/uploads/documents/${req.file.filename}`,
    fileSize: req.file.size,
  });

  res.status(201).json({ message: "Document uploaded", document });
}

export async function removeDocument(req, res) {
  const existing = await findDocumentById(req.params.id);
  if (!existing) {
    throw new AppError("Document not found", 404);
  }
  if (existing.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("Forbidden: you do not own this document", 403);
  }

  await deleteDocument(req.params.id);
  res.json({ message: "Document deleted" });
}
