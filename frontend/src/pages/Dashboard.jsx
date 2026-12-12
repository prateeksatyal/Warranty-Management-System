import { Calendar, Mail, Shield, User } from "lucide-react";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const { user } = useAuth();

  const createdAtFormatted = user?.created_at
    ? new Date(user.created_at).toLocaleString()
    : "—";

  return (
    <Layout>
      <div className="py-10 sm:py-12">
        <Container className="space-y-6">
          {/* Header */}
          <div className="border-b border-[#D9DEDA] pb-4">
            <h1 className="text-2xl font-bold tracking-tight text-[#101827] sm:text-3xl">
              Welcome, {user?.name}
            </h1>
            <p className="mt-1 text-xs text-[#4B5563] sm:text-sm">
              Your WarrantyFlow account overview.
            </p>
          </div>

          {/* Account Details Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                <span>User Name</span>
                <User className="h-4 w-4 text-[#0F6B68]" />
              </div>
              <p className="text-base font-bold text-[#101827]">{user?.name}</p>
            </Card>

            <Card className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                <span>Role</span>
                <Shield className="h-4 w-4 text-[#0F6B68]" />
              </div>
              <p className="text-base font-bold capitalize text-[#101827]">
                {user?.role}
              </p>
            </Card>

            <Card className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                <span>Account Created</span>
                <Calendar className="h-4 w-4 text-[#0F6B68]" />
              </div>
              <p className="text-sm font-semibold text-[#101827]">
                {createdAtFormatted}
              </p>
            </Card>

            <Card className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                <span>Email</span>
                <Mail className="h-4 w-4 text-[#0F6B68]" />
              </div>
              <p className="truncate text-sm font-semibold text-[#101827]">
                {user?.email}
              </p>
            </Card>
          </div>
        </Container>
      </div>
    </Layout>
  );
}
