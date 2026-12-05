export function BackgroundDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(rgb(31_63_110/0.07)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="animate-blob absolute -top-40 -left-32 h-[26rem] w-[26rem] rounded-full bg-primary/65 blur-3xl" />
      <div className="animate-blob absolute -right-32 top-1/4 h-[30rem] w-[30rem] rounded-full bg-secondary/65 blur-3xl [animation-delay:-6s]" />
      <div className="animate-blob absolute -bottom-32 left-1/4 h-[24rem] w-[24rem] rounded-full bg-primary/45 blur-3xl [animation-delay:-12s]" />
      <div className="animate-blob absolute left-1/2 top-1/2 h-[18rem] w-[18rem] -translate-x-1/2 rounded-full bg-secondary/35 blur-3xl [animation-delay:-3s]" />
    </div>
  );
}
