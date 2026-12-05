import { contact } from "../../constants/landing";
import { Button } from "./Button";

export function FloatingCta() {
  return (
    <div
      className="glass-strong shadow-glass fixed inset-x-0 bottom-0 z-30 flex gap-3 p-3 tablet:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}>
      <Button href={contact.phoneHref} className="flex-1">
        Call now
      </Button>
      <Button
        href={contact.whatsapp}
        variant="whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1">
        WhatsApp
      </Button>
    </div>
  );
}
