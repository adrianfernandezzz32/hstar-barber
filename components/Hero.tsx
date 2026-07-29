"use client";

import Image from "next/image";
import WhatsAppButton from "./WhatsAppButton";
import {
  ChevronDownIcon,
  ClockIcon,
  StarIcon,
  UsersIcon,
  WhatsAppIcon,
} from "./icons";
import { useReveal, revealClass, revealDelay } from "@/hooks/useReveal";

const trustBar = [
  { stars: 5, label: "4,9 en Google" },
  { icon: UsersIcon, label: "+800 clientes satisfechos" },
  { icon: ClockIcon, label: "Lunes a Sábado" },
  { icon: WhatsAppIcon, label: "Reserva rápida por WhatsApp" },
] as const;

export default function Hero() {
  const text = useReveal<HTMLDivElement>();
  const image = useReveal<HTMLDivElement>();
  const bar = useReveal<HTMLDivElement>();

  return (
    <>
      <section className="relative overflow-hidden bg-background px-6 py-28 lg:px-8 lg:py-32">
        <div
          className="pointer-events-none absolute right-0 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 translate-x-1/3 rounded-full bg-gold/10 blur-[130px]"
          aria-hidden
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <div
            ref={text.ref}
            className={`text-left ${revealClass(text.visible, "up")}`}
          >
            <h1 className="font-heading text-5xl font-bold leading-tight text-foreground sm:text-6xl lg:text-7xl">
              Estilo, Precisión
              <br />y <span className="text-gold">Confianza</span>
            </h1>
            <div className="mt-7 h-1 w-20 rounded-full bg-gold" aria-hidden />

            <p
              className={`mt-7 max-w-md text-lg leading-relaxed text-muted/70 ${revealClass(text.visible, "fade")}`}
              style={revealDelay(150)}
            >
              Corte de barba, afeitado de cabeza y afeitado con toalla
              caliente en un ambiente exclusivo pensado para el hombre
              moderno.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <WhatsAppButton
                label="Reservar por WhatsApp"
                className="hover:scale-[1.03] active:scale-[0.98]"
              />
              <a
                href="#servicios"
                className="inline-flex items-center justify-center rounded-xl border border-foreground/20 px-6 py-3 font-body text-sm font-medium text-foreground transition-all duration-300 hover:border-gold hover:text-gold"
              >
                Ver servicios
              </a>
            </div>
          </div>

          <div
            ref={image.ref}
            className={`relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl shadow-black/40 lg:h-[36rem] lg:aspect-auto ${revealClass(image.visible, "zoom")}`}
          >
            <div className="absolute inset-0 animate-float-slow">
              <Image
                src="/images/hstar/foto%20peluquero.webp"
                alt="Barbero trabajando en el interior de H Star Barber"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[center_30%] brightness-95 contrast-105"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-0 bg-background/10"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/70 to-transparent"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-gold/15"
              aria-hidden
            />
          </div>
        </div>

        <a
          href="#servicios"
          aria-label="Desplázate para ver más contenido"
          className="absolute inset-x-0 bottom-6 hidden justify-center text-muted/40 transition-colors duration-300 hover:text-gold sm:flex"
        >
          <ChevronDownIcon className="h-5 w-5 animate-float-arrow" />
        </a>
      </section>

      <div
        ref={bar.ref}
        className={`border-y border-border bg-surface px-6 py-8 lg:px-8 ${revealClass(bar.visible, "fade")}`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 sm:flex sm:items-center sm:justify-between">
          {trustBar.map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              {"stars" in item ? (
                <div className="flex shrink-0 gap-0.5 text-gold" aria-hidden>
                  {Array.from({ length: item.stars }).map((_, i) => (
                    <StarIcon key={i} className="h-4 w-4" />
                  ))}
                </div>
              ) : (
                <item.icon className="h-5 w-5 shrink-0 text-gold" />
              )}
              <span className="font-body text-sm font-medium text-muted/80">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
