"use client";

import { useState } from "react";
import { faqItems } from "@/lib/site-config";
import SectionHeading from "./SectionHeading";
import { ChevronDownIcon } from "./icons";
import { useReveal, revealClass } from "@/hooks/useReveal";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const list = useReveal<HTMLDivElement>();

  return (
    <section id="faq" className="scroll-mt-24 bg-background px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Preguntas Frecuentes"
          title="Resolvemos tus dudas"
        />

        <div
          ref={list.ref}
          className={`mt-16 divide-y divide-border border-y border-border ${revealClass(list.visible, "fade")}`}
        >
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <span className="font-body text-base font-medium text-foreground">
                    {item.question}
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-gold transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={`faq-answer-${index}`}
                  className={`grid overflow-hidden transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <p className="overflow-hidden text-sm leading-relaxed text-muted/65">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
