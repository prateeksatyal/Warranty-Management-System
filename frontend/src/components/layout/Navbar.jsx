import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShieldCheck, LogOut } from "lucide-react";
import Container from "./Container";
import { useAuth } from "../../hooks/useAuth";

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#D9DEDA] bg-white/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0F6B68] text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <span className="text-base font-bold tracking-tight text-[#101827]">
            WarrantyFlow
          </span>
        </Link>

        {user ? (
          <nav className="hidden md:flex items-center gap-5 text-xs font-medium text-[#4B5563]">
            <Link to="/dashboard" className="hover:text-[#101827] transition-colors">
              Dashboard
            </Link>
            <Link to="/products" className="hover:text-[#101827] transition-colors">
              Products
            </Link>
            <Link to="/warranties" className="hover:text-[#101827] transition-colors">
              Warranties
            </Link>
            <Link to="/services" className="hover:text-[#101827] transition-colors">
              Services
            </Link>
            <Link to="/documents" className="hover:text-[#101827] transition-colors">
              Documents
            </Link>
            {user.role === "admin" && (
              <>
                <Link
                  to="/admin/users"
                  className="font-semibold text-[#0F6B68] hover:underline"
                >
                  Admin Users
                </Link>
                <Link
                  to="/admin/categories"
                  className="font-semibold text-[#0F6B68] hover:underline"
                >
                  Categories
                </Link>
              </>
            )}
          </nav>
        ) : (
          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#4B5563]">
            <a href="/#features" className="hover:text-[#101827] transition-colors">
              Features
            </a>
            <a href="/#how-it-works" className="hover:text-[#101827] transition-colors">
              How It Works
            </a>
            <Link to="/terms" className="hover:text-[#101827] transition-colors">
              Terms
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-2.5">
          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#101827] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#172235] transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          ) : (
            <>
              {pathname !== "/login" && (
                <Link
                  to="/login"
                  className="rounded-md border border-[#D9DEDA] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111827] hover:bg-[#F1F3F1] transition-colors"
                >
                  Sign In
                </Link>
              )}
              {pathname !== "/register" && (
                <Link
                  to="/register"
                  className="rounded-md bg-[#0F6B68] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0B5754] transition-colors"
                >
                  Get Started
                </Link>
              )}
            </>
          )}
        </div>
      </Container>
    </header>
  );
}
