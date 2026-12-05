export function Badge({ icon, children, className = "" }) {
  return (
    <span
      className={`glass shadow-soft inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-primary-content ${className}`}>
      {icon}
      {children}
    </span>
  );
}
