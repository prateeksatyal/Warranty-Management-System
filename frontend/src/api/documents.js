import { api } from "./client";

export function getDocuments() {
  return api("/documents");
}

export function uploadDocument(formData) {
  return api("/documents", { method: "POST", body: formData });
}

export function updateDocument(id, data) {
  return api(`/documents/${id}`, { method: "PUT", body: data });
}

export function deleteDocument(id) {
  return api(`/documents/${id}`, { method: "DELETE" });
}
