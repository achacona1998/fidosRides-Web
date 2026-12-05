export function GlassCard({ children, className = "", as: Tag = "div" }) {
  return (
    <Tag className={`glass shadow-glass card-3d rounded-2xl p-6 ${className}`}>
      {children}
    </Tag>
  );
}
