import Container from "../layout/Container";

const STEPS = [
  {
    step: "01",
    title: "Add Your Products",
    description:
      "Enter device details such as brand, model, serial number, purchase date, and price.",
  },
  {
    step: "02",
    title: "Attach Warranties & Receipts",
    description:
      "Link manufacturer or extended warranty terms and store digital proof of purchase.",
  },
  {
    step: "03",
    title: "Track Status & Repairs",
    description:
      "Check remaining warranty days, log service records, and send expiry reminders when needed.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-[#D9DEDA] bg-white py-14 sm:py-16">
      <Container>
        <div className="mb-10 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#101827]">
            How WarrantyFlow works
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            Three simple steps to keep every product covered and documented.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-lg border border-[#D9DEDA] bg-[#F7F7F4] p-5 space-y-2.5"
            >
              <span className="inline-block rounded bg-[#101827] px-2 py-0.5 font-mono text-xs font-bold text-white">
                {item.step}
              </span>
              <h3 className="text-sm font-bold text-[#101827]">{item.title}</h3>
              <p className="text-xs leading-relaxed text-[#4B5563]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
