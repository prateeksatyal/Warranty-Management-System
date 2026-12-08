export default function Input({
  label,
  id,
  error,
  className = "",
  ...props
}) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-xs font-semibold text-[#111827]"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={`w-full rounded-md border border-[#D9DEDA] bg-white px-3 py-2 text-sm text-[#111827] placeholder-[#6B7280] focus:border-[#0F6B68] focus:outline-none focus:ring-1 focus:ring-[#0F6B68] transition-colors ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-[#B42318]">{error}</p>}
    </div>
  );
}
