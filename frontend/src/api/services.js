import { api } from "./client";

export function getServices() {
  return api("/services");
}

export function createService(payload) {
  return api("/services", { method: "POST", body: payload });
}

export function updateService(id, payload) {
  return api(`/services/${id}`, { method: "PUT", body: payload });
}

export function deleteService(id) {
  return api(`/services/${id}`, { method: "DELETE" });
}
