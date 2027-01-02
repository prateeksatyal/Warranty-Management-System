import { api } from "./client";

export function getAdminUsers() {
  return api("/admin/users");
}

export function updateUserRole(id, role) {
  return api(`/admin/users/${id}/role`, {
    method: "PUT",
    body: { role },
  });
}

export function deleteAdminUser(id) {
  return api(`/admin/users/${id}`, {
    method: "DELETE",
  });
}
