"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./gsap";

/**
 * Fa comparire dal basso i figli diretti (o gli elementi con data-reveal)
 * quando entrano nello schermo, uno dopo l'altro.
 */
export default function Reveal({
  children,
  className = "",
  stagger = 0.08,
  y = 40,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = ref.current!;
        const marked = el.querySelectorAll("[data-reveal]");
        const targets = marked.length ? marked : el.children;
        gsap.from(targets, {
          opacity: 0,
          y,
          duration: 0.9,
          ease: "power3.out",
          stagger,
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
