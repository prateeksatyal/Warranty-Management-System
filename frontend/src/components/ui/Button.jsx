export default function Button({
  children,
  variant = "primary",
  type = "button",
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-[#0F6B68] hover:bg-[#0B5754] text-white border border-transparent",
    secondary:
      "bg-white hover:bg-[#F1F3F1] text-[#111827] border border-[#D9DEDA]",
    dark: "bg-[#101827] hover:bg-[#172235] text-white border border-transparent",
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
