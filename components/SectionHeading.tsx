"use client";

import { useReveal, revealClass, revealDelay } from "@/hooks/useReveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: SectionHeadingProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`mx-auto max-w-2xl text-center ${revealClass(visible, "up")}`}
    >
      <span className="font-body text-sm font-medium uppercase tracking-[0.3em] text-gold">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-heading text-4xl font-semibold text-foreground sm:text-5xl">
        {title}
      </h2>
      <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gold" aria-hidden />
      {subtitle ? (
        <p
          className={`mt-6 text-base leading-relaxed text-muted/70 ${revealClass(visible, "fade")}`}
          style={revealDelay(150)}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
