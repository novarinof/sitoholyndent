"use client";

import Scaled from "../screens/Scaled";
import { ACADEMY_SCREENS } from "./screens";
import { type Video } from "@/lib/academy";

/** Anteprima del video: una schermata del gestionale ferma, con il tasto play. */
export default function Thumb({ video }: { video: Video }) {
  const step = video.kind === "promo" ? video.steps[0] : video.steps[Math.min(1, video.steps.length - 1)];
  const Screen = ACADEMY_SCREENS[step.screen];
  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-white">
      <div className="pointer-events-none">
        <Scaled label="">
          <Screen s={step.s ?? 0} />
        </Scaled>
      </div>
      <span className="absolute inset-0 grid place-items-center bg-[#121828]/25 transition group-hover:bg-[#121828]/10">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-lime text-ink shadow-lg transition group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor" aria-hidden>
            <path d="M7 4l13 8-13 8z" />
          </svg>
        </span>
      </span>
    </div>
  );
}
