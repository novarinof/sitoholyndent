"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./gsap";

/**
 * Entrata del blocco iniziale della Home:
 * - le righe del titolo (.hero-line) salgono da sotto una maschera (effetto "SplitText");
 * - gli elementi con data-hero-fade compaiono in dissolvenza subito dopo.
 * Lo stato iniziale nascosto è nel CSS (classe .motion su <html>), così non c'è sfarfallio.
 */
export default function HeroIntro({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const hasLines = !!ref.current?.querySelector(".hero-line");
        // fromTo esplicito: GSAP non deve leggere lo spostamento iniziale dal CSS
        // (lo convertirebbe in pixel e il titolo resterebbe nascosto).
        gsap.fromTo(".hero-line > span", { y: 0, yPercent: 110 }, {
          y: 0,
          yPercent: 0,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.12,
          delay: 0.1,
        });
        gsap.fromTo("[data-hero-fade]", { opacity: 0, y: 24 }, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          delay: hasLines ? 0.5 : 0.05,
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
