const VARIANT_CLASSES = {
  navbar: "w-[152px] sm:w-[190px] max-h-[42px]",
  footer: "w-[140px] sm:w-[156px] max-h-[32px]",
  auth: "w-[175px] sm:w-[196px] max-h-[42px]",
};

export default function Logo({
  variant = "navbar",
  theme = "light",
  className = "",
}) {
  const src =
    theme === "dark"
      ? "/warrantyflow-logo-dark.png"
      : "/warrantyflow-logo.png";

  const sizeClasses = VARIANT_CLASSES[variant] || VARIANT_CLASSES.navbar;

  return (
    <img
      src={src}
      alt="WarrantyFlow Logo"
      width={1669}
      height={239}
      className={`block h-auto object-contain select-none ${sizeClasses} ${className}`.trim()}
    />
  );
}
