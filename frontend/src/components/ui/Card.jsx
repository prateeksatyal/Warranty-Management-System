export default function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-white rounded-lg border border-[#D9DEDA] p-5 ${className}`}
    >
      {children}
    </div>
  );
}
