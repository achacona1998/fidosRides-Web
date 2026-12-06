export function StepCard({ step, title, children }) {
  return (
    <div className="glass shadow-glass card-3d flex flex-col items-center gap-4 rounded-2xl p-8 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-[rgb(44_73_110/0.88)] font-display text-2xl font-bold text-white shadow-soft backdrop-blur-md backdrop-saturate-150">
        {step}
      </span>
      <h3 className="font-display text-xl font-bold text-primary-content">
        {title}
      </h3>
      <p className="text-copy-light">{children}</p>
    </div>
  );
}
