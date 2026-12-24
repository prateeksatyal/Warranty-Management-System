import { api } from "./client";

export function getWarranties() {
  return api("/warranties");
}

export function createWarranty(payload) {
  return api("/warranties", { method: "POST", body: payload });
}

export function updateWarranty(id, payload) {
  return api(`/warranties/${id}`, { method: "PUT", body: payload });
}

export function deleteWarranty(id) {
  return api(`/warranties/${id}`, { method: "DELETE" });
}
