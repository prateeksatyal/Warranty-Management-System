import { FileText } from "lucide-react";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";

const SAMPLE_DOCS = [
  {
    id: 1,
    name: "MacBook_Pro_Receipt.pdf",
    product: 'MacBook Pro 14"',
    size: "420 KB",
  },
  {
    id: 2,
    name: "Dell_Monitor_Invoice.png",
    product: 'Dell UltraSharp 27"',
    size: "1.1 MB",
  },
];

export default function Documents() {
  return (
    <Layout>
      <div className="py-8 sm:py-10">
        <Container className="space-y-6">
          <div className="border-b border-[#D9DEDA] pb-4">
            <h1 className="text-2xl font-bold tracking-tight text-[#101827]">
              Documents &amp; Receipts
            </h1>
            <p className="mt-1 text-xs text-[#4B5563] sm:text-sm">
              Access stored purchase receipts and warranty certificates.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SAMPLE_DOCS.map((d) => (
              <Card key={d.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#D9DEDA] bg-[#F1F3F1] text-[#0F6B68]">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#101827]">{d.name}</p>
                    <p className="text-xs text-[#6B7280]">
                      {d.product} • {d.size}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </div>
    </Layout>
  );
}
