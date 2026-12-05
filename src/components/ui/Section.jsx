export function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`scroll-mt-24 py-24 laptop:py-32 ${className}`}>
      {children}
    </section>
  );
}
