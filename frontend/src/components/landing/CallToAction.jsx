import { Link } from "react-router-dom";
import Container from "../layout/Container";

export default function CallToAction() {
  return (
    <section className="bg-[#101827] py-12 text-white">
      <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
            Ready to organize your warranties?
          </h2>
          <p className="mt-1 text-xs text-slate-300 sm:text-sm">
            Create an account to start tracking products, receipts, and repair history.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/register"
            className="rounded-md bg-[#0F6B68] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B5754] transition-colors sm:text-sm"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="rounded-md border border-slate-600 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-[#172235] transition-colors sm:text-sm"
          >
            Sign In
          </Link>
        </div>
      </Container>
    </section>
  );
}
