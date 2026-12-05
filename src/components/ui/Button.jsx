const variants = {
  primary:
    "border border-white/50 bg-[linear-gradient(135deg,rgb(111_191_115/0.92),rgb(123_160_208/0.85))] text-white backdrop-blur-md backdrop-saturate-150 hover:-translate-y-0.5 hover:brightness-110",
  ghost:
    "glass text-primary-content hover:-translate-y-0.5 hover:text-primary-dark",
  whatsapp:
    "border border-white/50 bg-[rgb(37_211_102/0.85)] text-white backdrop-blur-md backdrop-saturate-150 hover:-translate-y-0.5 hover:brightness-110",
  subtle:
    "glass-tint text-primary-content hover:-translate-y-0.5 hover:text-primary-dark",
};

const sizes = {
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function Button({
  as,
  href,
  variant = "primary",
  size = "md",
  icon,
  className = "",
  children,
  ...props
}) {
  const Tag = as || (href ? "a" : "button");
  return (
    <Tag
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold shadow-soft transition-all duration-300 active:scale-95 ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}>
      {icon}
      {children}
    </Tag>
  );
}
