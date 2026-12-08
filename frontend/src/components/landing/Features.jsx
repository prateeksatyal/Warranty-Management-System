import { Bell, FileText, ShieldCheck, Wrench } from "lucide-react";
import Container from "../layout/Container";
import Card from "../ui/Card";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Warranty Tracking",
    description:
      "Monitor active, expiring soon, and expired coverage with clear start and end dates.",
  },
  {
    icon: FileText,
    title: "Document Vault",
    description:
      "Upload and organize purchase receipts, invoices, and warranty certificates for quick claims.",
  },
  {
    icon: Bell,
    title: "Expiration Alerts",
    description:
      "Send warranty expiry reminder emails before coverage runs out.",
  },
  {
    icon: Wrench,
    title: "Service & Repair Logs",
    description:
      "Keep a complete record of technician visits, repairs performed, and maintenance costs.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-14 sm:py-16">
      <Container>
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#101827]">
            Everything you need to manage product warranties
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            Built for everyday equipment owners and teams who want reliable records without clutter.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="space-y-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-[#D9DEDA] bg-[#F1F3F1] text-[#0F6B68]">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-[#101827]">{item.title}</h3>
                <p className="text-xs leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
