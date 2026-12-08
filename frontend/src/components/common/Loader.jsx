export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex items-center justify-center gap-2 py-8 text-xs font-medium text-[#4B5563]">
      <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#D9DEDA] border-t-[#0F6B68]" />
      <span>{label}</span>
    </div>
  );
}
