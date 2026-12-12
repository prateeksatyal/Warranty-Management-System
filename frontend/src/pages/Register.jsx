import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { validateRegisterForm } from "../utils/validators";
import { useAuth } from "../hooks/useAuth";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateRegisterForm(form);
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message || "Failed to create account.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="py-10 sm:py-16">
        <Container className="max-w-5xl lg:max-w-6xl">
          <div className="grid min-h-[540px] grid-cols-1 overflow-hidden rounded-lg border border-[#D9DEDA] bg-white lg:grid-cols-12">
            {/* Left Info Panel */}
            <div className="flex flex-col justify-between bg-[#101827] p-8 text-white lg:col-span-5 lg:p-10">
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0F6B68] text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <span className="text-base font-bold tracking-tight">
                    WarrantyFlow
                  </span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight">
                  Create your account
                </h1>
                <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                  Start organizing your products, warranty coverage dates, receipts, and repair records in one place.
                </p>
              </div>

              <div className="mt-8 space-y-2.5 border-t border-[#172235] pt-6 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0F6B68]" />
                  <span>Keep receipts safe for warranty claims</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0F6B68]" />
                  <span>Track active and expiring coverage</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0F6B68]" />
                  <span>Send expiry reminder emails anytime</span>
                </div>
              </div>
            </div>

            {/* Right Register Form */}
            <div className="flex flex-col justify-center p-8 lg:col-span-7 lg:p-12">
              <div className="mx-auto w-full max-w-md space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-[#101827]">
                    Register Account
                  </h2>
                  <p className="mt-1 text-xs text-[#6B7280]">
                    Fill in your details to get started with WarrantyFlow.
                  </p>
                </div>

                {error && (
                  <div className="flex items-center gap-2 rounded-md border border-[#B42318]/30 bg-[#FDECEC] p-3 text-xs text-[#B42318]">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    label="Full Name"
                    placeholder="Alex Johnson"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />

                  <Input
                    id="email"
                    name="email"
                    type="email"
                    label="Email Address"
                    placeholder="alex@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />

                  <Input
                    id="password"
                    name="password"
                    type="password"
                    label="Password"
                    placeholder="Minimum 8 characters"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />

                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    label="Confirm Password"
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                  />

                  <p className="text-xs text-[#4B5563]">
                    By creating an account, you agree to our{" "}
                    <Link
                      to="/terms"
                      className="font-semibold text-[#0F6B68] hover:underline"
                    >
                      Terms &amp; Conditions
                    </Link>
                    .
                  </p>

                  <Button type="submit" disabled={submitting} className="w-full py-2.5">
                    {submitting ? "Creating account..." : "Create Account"}
                  </Button>
                </form>

                <p className="text-center text-xs text-[#4B5563]">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-[#0F6B68] hover:underline"
                  >
                    Sign In
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </Layout>
  );
}
