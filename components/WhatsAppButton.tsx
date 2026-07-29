import { getWhatsAppUrl } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";

type WhatsAppButtonProps = {
  label?: string;
  message?: string;
  variant?: "solid" | "outline" | "floating";
  className?: string;
};

export default function WhatsAppButton({
  label = "Reservar por WhatsApp",
  message,
  variant = "solid",
  className = "",
}: WhatsAppButtonProps) {
  if (variant === "floating") {
    return (
      <a
        href={getWhatsAppUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Reservar por WhatsApp"
        className={`fixed z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-background shadow-[0_10px_30px_-6px_rgba(37,99,235,0.55)] transition-all duration-300 hover:scale-105 hover:shadow-[0_14px_36px_-6px_rgba(37,99,235,0.65)] ${className}`}
        style={{
          bottom: "calc(1.5rem + env(safe-area-inset-bottom))",
          right: "calc(1.5rem + env(safe-area-inset-right))",
        }}
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    );
  }

  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-body text-sm font-medium tracking-wide transition-all duration-300";
  const styles =
    variant === "outline"
      ? "border border-gold text-gold hover:bg-gold hover:text-background"
      : "bg-gold text-background shadow-[0_8px_24px_-6px_rgba(37,99,235,0.45)] hover:bg-gold-light hover:shadow-[0_10px_28px_-6px_rgba(37,99,235,0.55)]";

  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles} ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4" />
      {label}
    </a>
  );
}
