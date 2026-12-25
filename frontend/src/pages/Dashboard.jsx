import { Calendar, Mail, Shield, User } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";
import { BACKEND_ORIGIN } from "../api/client";

export default function Dashboard() {
  const { user } = useAuth();

  const createdAtFormatted = user?.created_at
    ? new Date(user.created_at).toLocaleString()
    : "—";

  const avatarSrc = user?.profile_picture
    ? `${BACKEND_ORIGIN}${user.profile_picture}`
    : null;

  return (
    <Layout>
      <div className="py-10 sm:py-12">
        <Container className="space-y-6">
          {/* Header with Profile Picture */}
          <div className="flex flex-col gap-4 border-b border-[#D9DEDA] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#D9DEDA] bg-[#F1F3F1] text-lg font-bold text-[#0F6B68]">
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt={user?.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  user?.name?.charAt(0).toUpperCase() || "U"
                )}
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#101827] sm:text-3xl">
                  Welcome, {user?.name}
                </h1>
                <p className="mt-0.5 text-xs text-[#4B5563] sm:text-sm">
                  Your WarrantyFlow account overview.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                to="/products"
                className="rounded-md bg-[#0F6B68] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B5754] transition-colors"
              >
                Manage Products
              </Link>
              <Link
                to="/warranties"
                className="rounded-md border border-[#D9DEDA] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F1F3F1] transition-colors"
              >
                View Warranties
              </Link>
            </div>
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
