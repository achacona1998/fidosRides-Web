import { Redes } from "../../constants/redes";

export function Footer() {
  return (
    <footer className="glass shadow-soft mt-10 border-t border-glass-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 tablet:px-8">
        {/* Brand section */}
        <div className="flex flex-col items-center gap-2 text-center tablet:items-start tablet:text-left">
          <p className="font-display text-xl font-bold text-primary-content">
            F.I.D.O.&apos;s Transportation
          </p>
          <p className="text-copy-light">
            Non-Emergency Medical Transport across South Florida
          </p>
        </div>
        {/* Social icons */}
        <div className="flex items-center justify-center gap-6 tablet:justify-start">
          {Redes.map((item) => (
            <a
              key={item.id}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-primary-content transition-all duration-300 ease-in-out hover:-translate-y-1 hover:opacity-80"
              href={item.link}>
              <item.icono className="h-10 w-10" />
            </a>
          ))}
        </div>
        {/* Copyright section */}
        <div className="border-t border-glass-border pt-8 text-center">
          <p className="font-semibold text-center text-copy-light">
            &copy; {new Date().getFullYear()} All rights reserved | Designed and
            implemented by:&nbsp;{" "}
            <a
              href="https://sierraesperanzac.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xl font-bold text-primary-content">
              Sierra-Esperanza Creations
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
