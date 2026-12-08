import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-[#D9DEDA] bg-white py-8">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded bg-[#101827] text-white">
            <ShieldCheck className="h-3.5 w-3.5" />
          </div>
          <span className="font-semibold text-[#101827]">WarrantyFlow</span>
          <span>— Product Warranty &amp; Repair Tracker</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/terms" className="hover:text-[#101827] transition-colors">
            Terms &amp; Conditions
          </Link>
          <span>&copy; {new Date().getFullYear()} WarrantyFlow. All rights reserved.</span>
        </div>
      </Container>
    </footer>
  );
}
