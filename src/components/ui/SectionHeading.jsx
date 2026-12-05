export function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  const alignment = align === "left" ? "text-left items-start" : "text-center items-center";
  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span className="text-sm font-semibold uppercase tracking-widest text-primary-dark">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-2xl font-bold text-primary-content tablet:text-4xl laptop:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-3xl text-base font-medium text-copy-light tablet:text-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
