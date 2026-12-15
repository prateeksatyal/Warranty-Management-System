import { api } from "./client";

export function getProducts() {
  return api("/products");
}

export function createProduct(payload) {
  return api("/products", { method: "POST", body: payload });
}

export function updateProduct(id, payload) {
  return api(`/products/${id}`, { method: "PUT", body: payload });
}

export function deleteProduct(id) {
  return api(`/products/${id}`, { method: "DELETE" });
}
