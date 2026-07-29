"use client";

import Image from "next/image";
import { useReveal, revealClass } from "@/hooks/useReveal";

// Sin cifras (años/clientes/valoración) hasta tener datos reales confirmados.
const highlights = [
  "Trato cercano",
  "Servicio personalizado",
  "Barbería de Pinto",
];

export default function About() {
  const text = useReveal<HTMLDivElement>();
  const image = useReveal<HTMLDivElement>();

  return (
    <section id="nosotros" className="scroll-mt-24 bg-surface px-6 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div ref={text.ref} className={revealClass(text.visible, "fade")}>
          <span className="font-body text-sm font-medium uppercase tracking-[0.3em] text-gold">
            Sobre Nosotros
          </span>
          <h2 className="mt-4 font-heading text-4xl font-semibold text-foreground sm:text-5xl">
            Una tradición de oficio, cuidada al detalle
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted/70">
            H Star Barber nace con la vocación de ofrecer un servicio de
            barbería cuidado y cercano, en un ambiente premium en el corazón
            de Pinto.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted/70">
            Nos especializamos en corte de barba, afeitado de cabeza y
            afeitado con toalla caliente, cuidando cada detalle para que tu
            visita sea una experiencia completa.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-8 border-t border-border pt-8">
            {highlights.map((item) => (
              <div key={item}>
                <p className="font-body text-sm font-medium text-gold sm:text-base">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          ref={image.ref}
          className={`relative aspect-square overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface-light via-background to-surface-light shadow-2xl shadow-black/40 ${revealClass(image.visible, "fade")}`}
        >
          <Image
            src="/images/hstar/peluqueria.webp"
            alt="Interior de la barbería H Star Barber"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent"
            aria-hidden
          />
          <div className="absolute bottom-6 left-6 rounded-2xl border border-gold/30 bg-background/80 px-5 py-3 shadow-lg shadow-black/30 backdrop-blur-sm">
            <p className="font-heading text-sm font-semibold text-gold-light">
              H Star Barber
            </p>
            <p className="text-xs text-muted/60">Pinto, Madrid</p>
          </div>
        </div>
      </div>
    </section>
  );
}
