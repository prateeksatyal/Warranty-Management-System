import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    body: "By creating an account or using WarrantyFlow, you agree to these Terms and Conditions. If you do not agree, please do not use the platform.",
  },
  {
    title: "2. Account Responsibilities",
    body: "You are responsible for maintaining the confidentiality of your login credentials and for all product, warranty, and service records added under your account.",
  },
  {
    title: "3. Uploaded Receipts & Documents",
    body: "You retain ownership of all purchase receipts, invoices, and warranty certificates uploaded to WarrantyFlow. You must only upload documents you are authorized to store.",
  },
  {
    title: "4. Warranty Tracking & Reminders",
    body: "WarrantyFlow calculates coverage status (Active, Expiring Soon, Expired) based on the dates you provide and sends expiry reminder emails on request. Always verify official coverage terms with your product manufacturer or provider.",
  },
  {
    title: "5. Acceptable Use",
    body: "You agree not to misuse the service, attempt unauthorized access to other users' accounts, or upload malicious files.",
  },
  {
    title: "6. Changes to Terms",
    body: "We may update these Terms and Conditions from time to time. Continued use of WarrantyFlow after updates constitutes acceptance of the revised terms.",
  },
];

export default function Terms() {
  return (
    <Layout>
      <div className="py-10 sm:py-14">
        <Container className="max-w-4xl">
          <div className="rounded-lg border border-[#D9DEDA] bg-white p-6 sm:p-10 space-y-6">
            <div className="border-b border-[#D9DEDA] pb-5">
              <h1 className="text-2xl font-bold tracking-tight text-[#101827] sm:text-3xl">
                Terms and Conditions
              </h1>
              <p className="mt-1.5 text-xs text-[#6B7280]">
                Last updated: {new Date().toLocaleDateString()} • WarrantyFlow
              </p>
            </div>

            <div className="space-y-5">
              {SECTIONS.map((sec) => (
                <section key={sec.title} className="space-y-1.5">
                  <h2 className="text-sm font-bold text-[#101827]">{sec.title}</h2>
                  <p className="text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                    {sec.body}
                  </p>
                </section>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D9DEDA] pt-5 text-xs">
              <Link
                to="/"
                className="font-semibold text-[#0F6B68] hover:underline"
              >
                &larr; Back to Home
              </Link>
              <Link
                to="/register"
                className="rounded-md bg-[#0F6B68] px-4 py-2 font-semibold text-white hover:bg-[#0B5754] transition-colors"
              >
                Create Account
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </Layout>
  );
}
