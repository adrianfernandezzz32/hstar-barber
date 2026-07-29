"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/lib/site-config";
import SectionHeading from "./SectionHeading";
import { ChevronDownIcon, QuoteIcon, StarIcon } from "./icons";

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const scrollByCard = (direction: 1 | -1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section id="opiniones" className="scroll-mt-24 bg-background px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Opiniones"
          title="Lo que dicen nuestros clientes"
          subtitle="Opiniones reales de clientes de H Star Barber."
        />

        <div className="relative mt-16">
          <div
            ref={scrollRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-smooth pb-4"
          >
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="group flex shrink-0 basis-[85%] snap-start flex-col rounded-[20px] border border-border bg-surface p-10 shadow-lg shadow-black/20 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-gold/40 hover:shadow-2xl hover:shadow-black/30 sm:basis-[65%] md:basis-[48%] lg:basis-[calc((100%-4rem)/3)]"
              >
                <QuoteIcon className="h-9 w-9 text-gold/25" aria-hidden />

                <div className="mt-6 flex gap-1.5 text-gold">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <StarIcon key={i} className="h-6 w-6" />
                  ))}
                </div>

                <p className="mt-6 flex-1 text-lg leading-relaxed text-muted/80">
                  “{testimonial.quote}”
                </p>

                <div className="mt-10 border-t border-border pt-6">
                  <p className="font-heading text-xl font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="mt-1 text-sm text-muted/50">
                    {testimonial.role}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={atStart}
            aria-label="Ver opinión anterior"
            className="absolute left-2 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gold/30 bg-background/80 p-3 text-gold backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-background disabled:pointer-events-none disabled:opacity-30 sm:flex"
          >
            <ChevronDownIcon className="h-5 w-5 rotate-90" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={atEnd}
            aria-label="Ver siguiente opinión"
            className="absolute right-2 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gold/30 bg-background/80 p-3 text-gold backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-background disabled:pointer-events-none disabled:opacity-30 sm:flex"
          >
            <ChevronDownIcon className="h-5 w-5 -rotate-90" />
          </button>
        </div>
      </div>
    </section>
  );
}
