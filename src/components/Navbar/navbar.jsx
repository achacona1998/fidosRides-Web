import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "../../assets/svg/Logo";
import { menuItems } from "../../constants/navLinks";
import { contact } from "../../constants/landing";
import { useSeccion } from "../../hooks/useSeccion";
import { scrollToSection } from "../../utils/scroll";

export function Navbar() {
  const currentSection = useSeccion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id) => {
    scrollToSection(id);
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
      <nav className="glass-strong shadow-soft mx-auto max-w-7xl rounded-2xl">
        <div className="flex items-center justify-between px-4 py-3 laptop:px-6">
          <button onClick={() => go("Home")} aria-label="Go to top">
            <Logo className="h-9 w-auto text-primary-content" />
          </button>

          {/* Desktop */}
          <div className="hidden items-center gap-1 tablet:flex">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.targetId)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  currentSection === item.targetId
                    ? "border border-white/60 bg-primary/25 text-primary-content shadow-soft backdrop-blur-sm"
                    : "text-copy-light hover:text-primary-content"
                }`}>
                {item.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Desktop CTA */}
            <a
              href={contact.phoneHref}
              className="hidden items-center gap-2 rounded-full border border-white/50 bg-[linear-gradient(135deg,rgb(111_191_115/0.92),rgb(123_160_208/0.85))] px-5 py-2.5 text-sm font-semibold text-white shadow-soft backdrop-blur-md backdrop-saturate-150 transition-transform hover:-translate-y-0.5 tablet:inline-flex">
              Call {contact.phone}
            </a>

            {/* Mobile toggle */}
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full text-primary-content tablet:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor">
                {open ? (
                  <path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.71 2.89 18.3 9.17 12 2.89 5.71 4.3 4.29l6.29 6.3 6.3-6.3z" />
                ) : (
                  <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass-strong shadow-glass mx-auto mt-2 flex max-w-7xl flex-col gap-1 rounded-2xl p-3 tablet:hidden">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.targetId)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left font-semibold ${
                  currentSection === item.targetId
                    ? "border border-white/60 bg-primary/25 text-primary-content shadow-soft backdrop-blur-sm"
                    : "text-copy-light"
                }`}>
                <item.icon className="h-5 w-5" />
                {item.name}
              </button>
            ))}
            <a
              href={contact.phoneHref}
              className="mt-1 flex items-center justify-center gap-2 rounded-xl border border-white/50 bg-[linear-gradient(135deg,rgb(111_191_115/0.92),rgb(123_160_208/0.85))] px-4 py-3 font-semibold text-white shadow-soft backdrop-blur-md backdrop-saturate-150">
              Call {contact.phone}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
