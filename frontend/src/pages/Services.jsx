import { Wrench } from "lucide-react";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";

const SAMPLE_SERVICES = [
  {
    id: 1,
    product: 'MacBook Pro 14"',
    center: "Apple Authorized Service",
    date: "2026-08-12",
    cost: "$0.00",
    description: "Battery health check and thermal cleaning",
  },
];

export default function Services() {
  return (
    <Layout>
      <div className="py-8 sm:py-10">
        <Container className="space-y-6">
          <div className="border-b border-[#D9DEDA] pb-4">
            <h1 className="text-2xl font-bold tracking-tight text-[#101827]">
              Service &amp; Repairs
            </h1>
            <p className="mt-1 text-xs text-[#4B5563] sm:text-sm">
              View logged maintenance visits and repair costs.
            </p>
          </div>

          <div className="space-y-4">
            {SAMPLE_SERVICES.map((s) => (
              <Card key={s.id} className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#D9DEDA] bg-[#F1F3F1] text-[#0F6B68]">
                    <Wrench className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#101827]">{s.product}</p>
                    <p className="text-xs text-[#4B5563]">{s.description}</p>
                    <p className="mt-0.5 text-[11px] text-[#6B7280]">
                      {s.center} • {s.date}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-bold text-[#101827]">{s.cost}</span>
              </Card>
            ))}
          </div>
        </Container>
      </div>
    </Layout>
  );
}
