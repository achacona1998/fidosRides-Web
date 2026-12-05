export function Container({ children, className = "" }) {
  return (
    <div className={`px-5 mx-auto w-full max-w-7xl sm:px-8 ${className}`}>
      {children}
    </div>
  );
}
