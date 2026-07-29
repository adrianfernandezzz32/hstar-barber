import Image from "next/image";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";
import {
  ClockIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./icons";
import WhatsAppButton from "./WhatsAppButton";

const navLinks = [
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Galería" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#faq", label: "FAQ" },
];

const phoneDisplay = `+${siteConfig.whatsappPhone.slice(0, 2)} ${siteConfig.whatsappPhone.slice(2, 5)} ${siteConfig.whatsappPhone.slice(5, 7)} ${siteConfig.whatsappPhone.slice(7, 9)} ${siteConfig.whatsappPhone.slice(9, 11)}`;

const linkClass =
  "text-sm text-muted/65 transition-colors duration-300 hover:text-gold";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 pb-10 pt-24 lg:px-8 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <a href="#" className="inline-flex">
              <Image
                src="/images/hstar/logo-header.png"
                alt="H Star Barber"
                width={431}
                height={385}
                className="h-12 w-auto"
              />
            </a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted/70">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted/50">
              Contacto
            </h3>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-muted/50" />
                <span className="text-sm text-muted/65">
                  {siteConfig.address}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-muted/50" />
                <a
                  href={`tel:+${siteConfig.whatsappPhone}`}
                  className={linkClass}
                >
                  {phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-muted/50" />
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-3">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-muted/50" />
                <div className="text-sm text-muted/65">
                  {siteConfig.hours.map((slot) => (
                    <p key={slot.days}>
                      {slot.days}: {slot.time}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted/50">
              Navegación
            </h3>
            <ul className="mt-6 space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted/50">
              Redes Sociales
            </h3>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted/70 transition-all duration-300 hover:border-gold hover:text-gold"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <WhatsAppButton label="WhatsApp" />
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-border pt-8 text-center">
          <p className="text-xs text-muted/40">
            © {new Date().getFullYear()} H Star Barber. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
