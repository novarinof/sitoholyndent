"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./gsap";

/**
 * Testo che si "accende" parola per parola mentre scorri
 * (effetto "ScrollReveal" di React Bits).
 */
export default function ScrollRevealText({
  text,
  className = "",
  as: Tag = "p",
}: {
  text: string;
  className?: string;
  as?: "p" | "h2";
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".srw",
          { opacity: 0.15, filter: "blur(6px)" },
          {
            opacity: 1,
            filter: "blur(0px)",
            ease: "none",
            stagger: 0.05,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 85%",
              end: "bottom 55%",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as never} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className="srw inline-block">{w}</span>{" "}
        </span>
      ))}
    </Tag>
  );
}
