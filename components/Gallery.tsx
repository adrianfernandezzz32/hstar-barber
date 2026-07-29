"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { galleryImages } from "@/lib/site-config";
import SectionHeading from "./SectionHeading";
import { CloseIcon, PlusIcon } from "./icons";
import { useReveal, revealState, revealDelay } from "@/hooks/useReveal";

const layout = [
  {
    position: "center 40%",
    span: "lg:col-span-2 lg:row-span-2",
    sizes: "(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    position: "center 35%",
    span: "lg:col-span-1 lg:row-span-1",
    sizes: "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    position: "center 60%",
    span: "lg:col-span-1 lg:row-span-2",
    sizes: "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    position: "center 30%",
    span: "lg:col-span-1 lg:row-span-1",
    sizes: "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  },
];

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const grid = useReveal<HTMLDivElement>();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (openIndex === null) return;

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenIndex(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [openIndex]);

  const activeImage = openIndex !== null ? galleryImages[openIndex] : null;

  return (
    <section id="galeria" className="scroll-mt-24 bg-surface px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Galería"
          title="El detalle que se nota"
          subtitle="Un vistazo a nuestro trabajo y al espacio donde ocurre."
        />

        <div
          ref={grid.ref}
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[15rem] lg:gap-6"
        >
          {galleryImages.map((image, index) => {
            const { position, span, sizes } = layout[index % layout.length];
            return (
              <button
                key={image.src}
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`Ver imagen ampliada: ${image.alt}`}
                className={`group relative aspect-[4/3] w-full touch-manipulation overflow-hidden rounded-[20px] border border-border text-left shadow-lg shadow-black/20 transition-all duration-300 hover:border-gold/60 hover:shadow-2xl hover:shadow-black/30 active:scale-[0.98] lg:aspect-auto ${span}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={sizes}
                  style={{ objectPosition: position, ...revealDelay(index * 90) }}
                  className={`object-cover transition-[transform,opacity] duration-500 ease-out group-hover:scale-105 ${revealState(grid.visible, "zoom")}`}
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-background/0 transition-colors duration-300 group-hover:bg-background/30"
                  aria-hidden
                />
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-background/40 text-gold backdrop-blur-sm">
                    <PlusIcon className="h-5 w-5" />
                  </span>
                  <span className="font-body text-xs font-medium tracking-wide text-foreground">
                    Ver imagen
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeImage ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setOpenIndex(null)}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setOpenIndex(null)}
            aria-label="Cerrar"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-border bg-surface/80 text-foreground transition-all duration-300 hover:border-gold hover:text-gold active:scale-90 sm:right-6 sm:top-6"
          >
            <CloseIcon className="h-5 w-5" />
          </button>

          <div
            className="relative flex max-h-[90vh] max-w-[92vw] items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              width={activeImage.width}
              height={activeImage.height}
              sizes="92vw"
              className="max-h-[90vh] w-auto max-w-[92vw] rounded-[20px] object-contain"
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
