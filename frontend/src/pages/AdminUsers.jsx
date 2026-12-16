import { useEffect, useState } from "react";
import { Users } from "lucide-react";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import { api } from "../api/client";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/admin/users")
      .then((data) => setUsers(data.users || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <div className="py-8 sm:py-10">
        <Container className="space-y-6">
          <div className="border-b border-[#D9DEDA] pb-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0F6B68]">
              <Users className="h-4 w-4" />
              <span>Admin RBAC</span>
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#101827]">
              User Management
            </h1>
            <p className="mt-1 text-xs text-[#4B5563] sm:text-sm">
              Registered user accounts (accessible only to administrators).
            </p>
          </div>

          {error && (
            <div className="rounded-md border border-[#B42318]/30 bg-[#FDECEC] p-3 text-xs text-[#B42318]">
              {error}
            </div>
          )}

          {loading ? (
            <p className="text-xs text-[#6B7280]">Loading users...</p>
          ) : (
            <Card className="overflow-x-auto p-0">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#D9DEDA] bg-[#F1F3F1] text-[11px] font-semibold uppercase tracking-wider text-[#4B5563]">
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Created At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D9DEDA]">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-[#F7F7F4]">
                      <td className="px-4 py-3 font-semibold text-[#101827]">
                        {u.name}
                      </td>
                      <td className="px-4 py-3 text-[#4B5563]">{u.email}</td>
                      <td className="px-4 py-3">
                        <span className="rounded bg-[#F1F3F1] px-2 py-0.5 text-[11px] font-semibold capitalize text-[#101827]">
                          {u.role}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[#6B7280]">
                        {new Date(u.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}
        </Container>
      </div>
    </Layout>
  );
}
