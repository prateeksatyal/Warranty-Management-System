import { Link } from "react-router-dom";
import Container from "./Container";
import Logo from "../common/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-[#D9DEDA] bg-white py-8">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
        <div className="flex items-center gap-3">
          <Link to="/" aria-label="WarrantyFlow Home" className="shrink-0">
            <Logo variant="footer" theme="light" />
          </Link>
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
