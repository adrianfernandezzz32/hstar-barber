"use client";

import WhatsAppButton from "./WhatsAppButton";
import { StarIcon } from "./icons";
import { useReveal, revealClass } from "@/hooks/useReveal";

export default function CTAFinal() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className="relative overflow-hidden bg-surface px-6 py-24 lg:px-8">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[130px]"
        aria-hidden
      />
      <div
        ref={ref}
        className={`relative mx-auto max-w-2xl text-center ${revealClass(visible, "up")}`}
      >
        <h2 className="font-heading text-4xl font-semibold text-foreground sm:text-5xl">
          ¿Listo para tu <span className="text-gold">próximo corte</span>?
        </h2>
        <p className="mt-5 text-base leading-relaxed text-muted/70">
          Reserva tu cita en menos de un minuto por WhatsApp y disfruta de un
          servicio profesional en H Star Barber.
        </p>
        <div className="mt-6 flex items-center justify-center gap-1.5 text-sm text-muted/60">
          <div className="flex gap-0.5 text-gold" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className="h-3.5 w-3.5" />
            ))}
          </div>
          <span>4,9 en Google</span>
        </div>

        <div className="mt-6 flex justify-center">
          <WhatsAppButton
            label="Reservar por WhatsApp"
            className="w-full hover:-translate-y-0.5 sm:w-auto"
          />
        </div>
        <p className="mt-4 text-xs text-muted/50">
          Reserva rápida y directa por WhatsApp.
        </p>
      </div>
    </section>
  );
}
