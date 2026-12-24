import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Container from "../layout/Container";

export default function Hero() {
  return (
    <section className="border-b border-[#D9DEDA] bg-white py-14 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h1 className="text-3xl font-bold tracking-tight text-[#101827] sm:text-4xl lg:text-5xl">
              Manage your products, warranties and repair records in one place.
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Keep purchase receipts, coverage dates, and service history organized so you never miss an expiration date or misplace proof of purchase.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-md bg-[#0F6B68] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B5754] transition-colors"
              >
                <span>Create Free Account</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-md border border-[#D9DEDA] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] hover:bg-[#F1F3F1] transition-colors"
              >
                Sign In
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#15803D]" />
                Track expiry timelines
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#15803D]" />
                Store digital receipts
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#15803D]" />
                Log repair costs
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg">
              <img
                src="/warranty-hero.png"
                alt="WarrantyFlow Coverage Snapshot showing active and expiring warranties"
                className="block w-full h-auto"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
