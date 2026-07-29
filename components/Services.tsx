"use client";

import Image from "next/image";
import { services } from "@/lib/site-config";
import SectionHeading from "./SectionHeading";
import WhatsAppButton from "./WhatsAppButton";
import { useReveal, revealState, revealDelay } from "@/hooks/useReveal";

const images = [
  { src: "/images/hstar/fade.jpeg", position: "center 30%" },
  { src: "/images/hstar/fade2.jpeg", position: "center 45%" },
  { src: "/images/hstar/fade3.jpeg", position: "center 60%" },
];

export default function Services() {
  const grid = useReveal<HTMLDivElement>();

  return (
    <section id="servicios" className="scroll-mt-24 bg-background px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Nuestros Servicios"
          title="Cuidado a la medida de cada estilo"
          subtitle="Corte de barba, afeitado de cabeza y afeitado con toalla caliente, con el mismo nivel de detalle en cada servicio."
        />

        <div
          ref={grid.ref}
          className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, index) => {
            const image = images[index % images.length];
            return (
              <div
                key={service.name}
                style={revealDelay(index * 90)}
                className={`group overflow-hidden rounded-[20px] border border-border bg-surface shadow-lg shadow-black/20 transition-[transform,box-shadow,border-color,opacity] duration-500 ease-out hover:-translate-y-1 hover:border-gold hover:shadow-2xl hover:shadow-black/30 ${revealState(grid.visible, "up")}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={image.src}
                    alt={service.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    style={{ objectPosition: image.position }}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-background/10"
                    aria-hidden
                  />
                </div>

                <div className="p-7">
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    {service.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted/65">
                    {service.description}
                  </p>

                  <div className="mt-6 border-t border-border pt-5">
                    <span className="font-body text-sm font-medium text-gold">
                      Consultar precio
                    </span>
                    <div className="mt-4">
                      <WhatsAppButton
                        label="Consultar por WhatsApp"
                        className="w-full"
                        message={`Hola, quiero información sobre el servicio de ${service.name} en H Star Barber.`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
