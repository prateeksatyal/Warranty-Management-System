import multer from "multer";
import path from "path";
import fs from "fs";
import { AppError } from "../utils/AppError.js";

const UPLOAD_ROOT = path.resolve("uploads");
const PROFILE_DIR = path.join(UPLOAD_ROOT, "profiles");
const DOCS_DIR = path.join(UPLOAD_ROOT, "documents");

for (const dir of [UPLOAD_ROOT, PROFILE_DIR, DOCS_DIR]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function createStorage(targetDir) {
  return multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, targetDir);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${uniqueSuffix}${ext}`);
    },
  });
}

function imageFilter(req, file, cb) {
  const allowed = [".jpg", ".jpeg", ".png", ".webp"];
  const ext = path.extname(file.originalname).toLowerCase();
  if (!allowed.includes(ext)) {
    return cb(new AppError("Only JPG, PNG, and WEBP images are allowed", 400));
  }
  cb(null, true);
}

function documentFilter(req, file, cb) {
  const allowed = [".jpg", ".jpeg", ".png", ".webp", ".pdf"];
  const ext = path.extname(file.originalname).toLowerCase();
  if (!allowed.includes(ext)) {
    return cb(
      new AppError("Only JPG, PNG, WEBP, and PDF files are allowed", 400)
    );
  }
  cb(null, true);
}

export const uploadProfilePicture = multer({
  storage: createStorage(PROFILE_DIR),
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export const uploadDocumentFile = multer({
  storage: createStorage(DOCS_DIR),
  fileFilter: documentFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
});
