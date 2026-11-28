"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "./gsap";

let lenis: Lenis | null = null;

/** Scorrimento fluido (Lenis) sincronizzato con le animazioni GSAP. */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    lenis = new Lenis({ anchors: { offset: -80 }, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Cambio pagina: riparti dall'alto e ricalcola le animazioni allo scorrimento
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && document.querySelector(hash)) {
      lenis?.scrollTo(hash, { offset: -80, immediate: true });
    } else {
      lenis?.scrollTo(0, { immediate: true });
    }
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
