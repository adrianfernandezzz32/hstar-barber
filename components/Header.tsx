"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { CloseIcon, MenuIcon } from "./icons";
import WhatsAppButton from "./WhatsAppButton";
import { useActiveSection } from "@/hooks/useActiveSection";

const navLinks = [
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Galería" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#faq", label: "FAQ" },
];

const sectionIds = navLinks.map((link) => link.href.slice(1));

export default function Header() {
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(sectionIds);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 lg:px-8">
        <a href="#" className="flex items-center">
          <Image
            src="/images/hstar/logo-header.png"
            alt="H Star Barber"
            width={431}
            height={385}
            priority
            className="h-20 w-auto sm:h-28"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`font-body text-sm font-medium transition-colors duration-300 hover:text-gold ${
                  isActive ? "text-gold" : "text-muted/80"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <WhatsAppButton label="Reservar" />
        </div>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="text-foreground md:hidden"
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          className="flex flex-col gap-1 border-t border-border bg-background/95 px-6 pb-6 pt-4 shadow-xl shadow-black/30 backdrop-blur-md md:hidden"
        >
          {navLinks.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? "location" : undefined}
                className={`py-3 font-body text-sm font-medium transition-colors duration-300 hover:text-gold ${
                  isActive ? "text-gold" : "text-muted/80"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <span className="pt-1 text-sm text-muted/50">{siteConfig.address}</span>
          <div className="mt-4">
            <WhatsAppButton label="Reservar por WhatsApp" className="w-full" />
          </div>
        </nav>
      ) : null}
    </header>
  );
}
