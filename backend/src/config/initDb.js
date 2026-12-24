import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createCategoriesTable } from "../models/categoryModel.js";
import { createProductsTable } from "../models/productModel.js";
import { createWarrantiesTable } from "../models/warrantyModel.js";
import { createServicesTable } from "../models/serviceModel.js";
import { createDocumentsTable } from "../models/documentModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createCategoriesTable();
  await createProductsTable();
  await createWarrantiesTable();
  await createServicesTable();
  await createDocumentsTable();
}
