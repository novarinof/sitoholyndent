"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./gsap";

/**
 * Effetto "Apple": l'elemento parte inclinato e più piccolo,
 * e si raddrizza e ingrandisce mentre scorri.
 */
export default function ScrollTilt({ children }: { children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          inner.current,
          { rotateX: 24, scale: 0.86, y: 40, opacity: 0.6 },
          {
            rotateX: 0,
            scale: 1,
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: wrap.current,
              start: "top 95%",
              end: "top 25%",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} style={{ perspective: "1600px" }}>
      <div ref={inner} style={{ transformOrigin: "50% 0%" }} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
