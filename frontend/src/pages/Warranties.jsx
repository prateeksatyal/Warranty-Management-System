import { Shield } from "lucide-react";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";

const SAMPLE_WARRANTIES = [
  {
    id: 1,
    product: 'MacBook Pro 14"',
    provider: "AppleCare+",
    endDate: "2027-01-15",
    status: "Active",
  },
  {
    id: 2,
    product: 'Dell UltraSharp 27"',
    provider: "Dell ProSupport",
    endDate: "2026-12-28",
    status: "Expiring Soon",
  },
];

export default function Warranties() {
  return (
    <Layout>
      <div className="py-8 sm:py-10">
        <Container className="space-y-6">
          <div className="border-b border-[#D9DEDA] pb-4">
            <h1 className="text-2xl font-bold tracking-tight text-[#101827]">
              Warranties
            </h1>
            <p className="mt-1 text-xs text-[#4B5563] sm:text-sm">
              Track warranty coverage periods and expiration status.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {SAMPLE_WARRANTIES.map((w) => (
              <Card key={w.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-[#0F6B68]" />
                    <span className="text-sm font-bold text-[#101827]">
                      {w.product}
                    </span>
                  </div>
                  <span
                    className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                      w.status === "Active"
                        ? "bg-[#EAF6EC] text-[#15803D]"
                        : "bg-[#FFF5DA] text-[#B7791F]"
                    }`}
                  >
                    {w.status}
                  </span>
                </div>
                <p className="text-xs text-[#4B5563]">
                  Provider: {w.provider} • Expires: {w.endDate}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </div>
    </Layout>
  );
}
