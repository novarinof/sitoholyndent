"use client";

import { useEffect, useRef, useState } from "react";

export const SCREEN_W = 760;
export const SCREEN_H = 475;

/**
 * Disegna una schermata a misura fissa (760x475) e la scala alla larghezza disponibile,
 * così resta nitida e identica a qualsiasi dimensione.
 */
export default function Scaled({ children, label }: { children: React.ReactNode; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / SCREEN_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={box}
      role="img"
      aria-label={label}
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: `${SCREEN_W} / ${SCREEN_H}` }}
    >
      <div
        aria-hidden
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width: SCREEN_W,
          height: SCREEN_H,
          transform: `scale(${scale ?? 1})`,
          visibility: scale === null ? "hidden" : "visible",
        }}
      >
        {children}
      </div>
    </div>
  );
}
