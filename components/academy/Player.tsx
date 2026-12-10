"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { type Video, stepDuration, videoDuration, formatDuration } from "@/lib/academy";
import { ACADEMY_SCREENS } from "./screens";

const W = 760;
const H = 475;
/** Dimensioni degli screenshot reali del gestionale. */
const RW = 1532;
const RH = 784;
/** Quando il cursore arriva sull'elemento e (se previsto) fa clic, in millisecondi dall'inizio del passo. */
const ARRIVE = 1000;
const CLICK = 1250;

type Rect = { x: number; y: number; w: number; h: number };

function Cursor({ big = false }: { big?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`${big ? "h-[40px] w-[40px]" : "h-[22px] w-[22px]"} drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]`} aria-hidden>
      <path d="M5 3l14 8-6.2 1.6L10 19z" fill="#121828" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Lettore dei video dell'Academy: schermate ridisegnate, cursore che si muove e clicca,
 * didascalie e capitoli. Si comporta come un video (play, pausa, barra di avanzamento).
 */
export default function Player({ video, chapters = true }: { video: Video; chapters?: boolean }) {
  const steps = video.steps;
  const promo = video.kind === "promo";
  const real = Boolean(steps[0].img);
  const CW = real ? RW : W;
  const CH = real ? RH : H;
  const total = videoDuration(video);
  const [i, setI] = useState(0);
  const [t, setT] = useState(0); // ms trascorsi nel passo
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [scale, setScale] = useState<number | null>(null);
  const [rect, setRect] = useState<Rect | null>(null);
  const [reduced, setReduced] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);

  const step = steps[i];
  const dur = stepDuration(step);
  const elapsed = steps.slice(0, i).reduce((a, s) => a + stepDuration(s), 0) + t;

  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  // Scala la schermata alla larghezza disponibile.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / CW);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [CW]);

  // Trova l'elemento da indicare nella schermata.
  const measure = useCallback(() => {
    const c = canvas.current;
    if (real) {
      if (!step.at) return setRect(null);
      const [x, y] = step.at;
      const r = 26;
      return setRect((prev) => (prev && prev.x === x - r && prev.y === y - r ? prev : { x: x - r, y: y - r, w: r * 2, h: r * 2 }));
    }
    if (!c || !scale || !step.target) return setRect(null);
    const el = c.querySelector<HTMLElement>(`[data-t="${CSS.escape(step.target)}"]`);
    if (!el) return setRect(null);
    const a = c.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    const r = { x: (b.left - a.left) / scale, y: (b.top - a.top) / scale, w: b.width / scale, h: b.height / scale };
    setRect((prev) => (prev && Math.abs(prev.x - r.x) < 0.5 && Math.abs(prev.y - r.y) < 0.5 && Math.abs(prev.w - r.w) < 0.5 && Math.abs(prev.h - r.h) < 0.5 ? prev : r));
  }, [scale, step.target, step.at, real]);

  useLayoutEffect(() => {
    measure();
    // La schermata cambia mentre il passo va avanti (testo scritto, righe nuove): ricalcola la posizione.
    const id = setInterval(measure, 250);
    return () => clearInterval(id);
  }, [measure, i]);

  // Orologio del video.
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const d = now - last;
      last = now;
      setT((prev) => prev + d);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  useEffect(() => {
    if (t < dur) return;
    if (i < steps.length - 1) {
      setI(i + 1);
      setT(0);
    } else {
      setPlaying(false);
      setEnded(true);
      setT(dur);
    }
  }, [t, dur, i, steps.length]);

  const go = (n: number) => {
    setI(Math.max(0, Math.min(steps.length - 1, n)));
    setT(0);
    setEnded(false);
    setStarted(true);
  };
  const play = () => {
    if (ended) go(0);
    setStarted(true);
    setEnded(false);
    setPlaying(true);
  };
  const toggle = () => (playing ? setPlaying(false) : play());

  const Screen = step.screen ? ACADEMY_SCREENS[step.screen] : undefined;
  const arrived = t >= ARRIVE || reduced;
  const clicking = step.click && t >= CLICK && t < CLICK + 600;
  const atStart = i === 0 && t < 120 && !reduced;
  const cx = real ? (step.at && !atStart ? step.at[0] : CW * 0.55) : rect && !atStart ? rect.x + Math.min(rect.w / 2, 60) : W * 0.55;
  const cy = real ? (step.at && !atStart ? step.at[1] : CH * 0.6) : rect && !atStart ? rect.y + rect.h / 2 : H * 0.6;

  // Screenshot reali: ingrandisce verso il punto indicato, senza uscire dai bordi.
  const z = real && started && step.at && !atStart ? (step.zoom ?? 1.2) : 1;
  const vw = CW / z;
  const vh = CH / z;
  // Il centro dell'inquadratura sta tra il punto indicato e il centro dello schermo, così resta il contesto.
  const fx = step.at ? step.at[0] * 0.65 + (CW / 2) * 0.35 : CW / 2;
  const fy = step.at ? step.at[1] * 0.65 + (CH / 2) * 0.35 : CH / 2;
  const left = Math.max(0, Math.min(CW - vw, fx - vw / 2));
  const top = Math.max(0, Math.min(CH - vh, fy - vh / 2));
  const view = real ? `scale(${(scale ?? 1) * z}) translate(${-left}px, ${-top}px)` : `scale(${scale ?? 1})`;
  const nextImg = real ? steps[i + 1]?.img : undefined;

  return (
    <div className={chapters ? "grid gap-6 lg:grid-cols-[1fr_300px]" : ""}>
      <div>
        <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_80px_-30px_rgba(78,64,211,0.35)]">
          {!promo && (
            <div className="flex items-center gap-1.5 border-b border-line bg-soft px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 truncate text-xs text-muted">app.holyndent.it</span>
            </div>
          )}
          <div
            ref={box}
            className="relative w-full cursor-pointer overflow-hidden select-none"
            style={{ aspectRatio: `${CW} / ${CH}` }}
            onClick={toggle}
            role="button"
            tabIndex={0}
            aria-label={playing ? "Metti in pausa" : "Guarda il video"}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault();
                toggle();
              }
            }}
          >
            <div
              ref={canvas}
              aria-hidden
              className="absolute left-0 top-0 origin-top-left"
              style={{
                width: CW,
                height: CH,
                transform: view,
                transition: real && !reduced ? "transform 0.9s cubic-bezier(.45,0,.2,1)" : undefined,
                visibility: scale === null ? "hidden" : "visible",
              }}
            >
              {real ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img key={step.img} src={started ? step.img : steps[0].img} alt="" width={RW} height={RH} className="academy-fade block h-full w-full" draggable={false} />
                  {nextImg && nextImg !== step.img && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={nextImg} alt="" className="hidden" />
                  )}
                </>
              ) : (
                <div key={step.screen} className="academy-fade h-full w-full">
                  {Screen && <Screen s={started ? (step.s ?? 0) : (steps[0].s ?? 0)} />}
                </div>
              )}

              {/* Evidenziazione dell'elemento */}
              {started && rect && arrived && (
                <div
                  key={`hl-${i}`}
                  className={`academy-hl pointer-events-none absolute ring-[#dddc00] ring-offset-transparent ${real ? "rounded-full ring-4" : "rounded-lg ring-2 ring-offset-2"}`}
                  style={{ left: rect.x - 3, top: rect.y - 3, width: rect.w + 6, height: rect.h + 6 }}
                />
              )}

              {/* Cursore */}
              {started && (step.target || step.at) && (
                <div
                  className="pointer-events-none absolute left-0 top-0 z-20"
                  style={{
                    transform: `translate(${cx}px, ${cy}px)`,
                    transition: reduced || !playing ? "none" : "transform 0.9s cubic-bezier(.45,0,.2,1)",
                  }}
                >
                  {clicking && <span key={`c-${i}`} className={`academy-click absolute rounded-full bg-[#4e40d3]/30 ${real ? "-left-7 -top-7 h-14 w-14" : "-left-4 -top-4 h-8 w-8"}`} />}
                  <div className={clicking ? "scale-90 transition-transform" : "transition-transform"}>
                    <Cursor big={real} />
                  </div>
                </div>
              )}
            </div>

            {/* Copertina / fine */}
            {(!started || ended) && (
              <div className="absolute inset-0 z-30 grid place-items-center bg-[#121828]/55 backdrop-blur-[2px]">
                <div className="text-center text-white">
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-lime text-ink shadow-xl transition hover:scale-105 sm:h-20 sm:w-20">
                    {ended ? (
                      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                        <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden>
                        <path d="M7 4l13 8-13 8z" />
                      </svg>
                    )}
                  </span>
                  <p className="mt-4 px-6 text-base font-semibold sm:text-xl">{ended ? "Guarda di nuovo" : video.title}</p>
                  {!ended && <p className="mt-1 text-sm text-white/70">{formatDuration(total)}</p>}
                </div>
              </div>
            )}
          </div>

          {/* Didascalia */}
          <div className="border-t border-line bg-[#121828] px-4 py-3 text-white sm:px-6 sm:py-4" aria-live="polite">
            <p className="min-h-[3em] text-[15px] leading-snug sm:text-lg">
              <span className="mr-2 font-mono text-sm text-lime">
                {i + 1}/{steps.length}
              </span>
              {step.caption}
            </p>
          </div>

          {/* Comandi */}
          <div className="flex items-center gap-3 bg-[#121828] px-4 pb-4 text-white sm:px-6">
            <button type="button" onClick={toggle} aria-label={playing ? "Pausa" : "Riproduci"} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/20">
              {playing ? (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M7 4l13 8-13 8z" />
                </svg>
              )}
            </button>
            <button type="button" onClick={() => go(i - 1)} aria-label="Passo precedente" className="hidden h-9 w-9 shrink-0 place-items-center rounded-full transition hover:bg-white/10 sm:grid">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <path d="M6 5h2v14H6zM20 5v14L9 12z" />
              </svg>
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Passo successivo" className="hidden h-9 w-9 shrink-0 place-items-center rounded-full transition hover:bg-white/10 sm:grid">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <path d="M16 5h2v14h-2zM4 5v14l11-7z" />
              </svg>
            </button>
            <div className="flex flex-1 gap-1">
              {steps.map((s, n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => go(n)}
                  aria-label={`Vai al passo ${n + 1}`}
                  className="group relative h-6 flex-1"
                  style={{ flexGrow: stepDuration(s) }}
                >
                  <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/20 group-hover:bg-white/30">
                    <span
                      className="block h-full rounded-full bg-lime"
                      style={{ width: n < i ? "100%" : n > i ? "0%" : `${Math.min(100, (t / dur) * 100)}%` }}
                    />
                  </span>
                </button>
              ))}
            </div>
            <span className="shrink-0 font-mono text-xs tabular-nums text-white/70">
              {formatDuration(elapsed)} / {formatDuration(total)}
            </span>
          </div>
        </div>
      </div>

      {chapters && (
        <ol className="space-y-1 self-start rounded-2xl border border-line p-2">
          {steps.map((s, n) => (
            <li key={n}>
              <button
                type="button"
                onClick={() => {
                  go(n);
                  setPlaying(true);
                }}
                className={`flex w-full gap-3 rounded-xl px-3 py-2.5 text-left text-sm leading-snug transition ${
                  n === i && started ? "bg-lime/30 text-ink" : "text-muted hover:bg-soft hover:text-ink"
                }`}
              >
                <span className="font-mono text-xs leading-5">{String(n + 1).padStart(2, "0")}</span>
                <span>{s.caption}</span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
