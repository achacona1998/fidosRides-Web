export function IconCard({ icon, title, children, className = "" }) {
  return (
    <div
      className={`glass shadow-glass card-3d flex flex-col gap-4 rounded-2xl p-6 hover:shadow-glow laptop:p-8 ${className}`}>
      {icon && (
        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/40 bg-[rgb(44_73_110/0.88)] text-white shadow-soft backdrop-blur-md backdrop-saturate-150">
          {icon}
        </span>
      )}
      <h3 className="font-display text-xl font-bold text-primary-content">
        {title}
      </h3>
      <p className="text-copy-light">{children}</p>
    </div>
  );
}
