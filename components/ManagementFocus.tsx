"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./motion/gsap";
import { AppWindow, Icon, INDIGO } from "./AppUI";

/**
 * Controllo di gestione: riproduzione animata della pagina "Il mese" del gestionale.
 * I numeri sono di esempio. Senza JS o con "Riduci movimento" si vede lo stato finale.
 */

const kpis = [
  { l: "Produzione", v: 48320, s: "€", d: "+6,2% sul mese prima", up: true },
  { l: "Incassato", v: 41950, s: "€", d: "+3,1% sul mese prima", up: true },
  { l: "Margine", v: 19480, s: "€", d: "ricavi meno costi", up: true },
  { l: "Preventivi accettati", v: 64, s: "%", d: "38 su 59 presentati" },
];

const months = [
  { m: "Giu", p: 62, i: 55 },
  { m: "Lug", p: 70, i: 64 },
  { m: "Ago", p: 34, i: 40 },
  { m: "Set", p: 74, i: 66 },
  { m: "Ott", p: 81, i: 72 },
  { m: "Nov", p: 88, i: 76 },
];

const summary = [
  "Produzione in crescita del 6%, trainata dall'implantologia.",
  "21 preventivi aspettano risposta da oltre 30 giorni: una telefonata può sbloccarli.",
  "Ci sono 96 ore libere nelle prossime due settimane: è il momento dei richiami.",
];

const QUESTION = "Quanto abbiamo speso di laboratorio quest'anno?";

const fmt = (n: number) => Math.round(n).toLocaleString("it-IT");

export default function ManagementFocus() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        });
        tl.from(q('[data-a="card"]'), { opacity: 0, y: 40, scale: 0.97, duration: 0.7, ease: "power3.out" }).from(
          q('[data-a="kpi"]'),
          { opacity: 0, y: 14, stagger: 0.08, duration: 0.4 },
          "-=0.3",
        );
        q('[data-count]').forEach((el, i) => {
          const end = Number((el as HTMLElement).dataset.count);
          const o = { v: 0 };
          tl.to(
            o,
            { v: end, duration: 1.1, ease: "power1.out", onUpdate: () => (el.textContent = fmt(o.v)) },
            i === 0 ? "-=0.3" : "<0.05",
          );
        });
        tl.from(q('[data-a="bar"]'), { scaleY: 0, transformOrigin: "50% 100%", stagger: 0.04, duration: 0.45 }, "-=0.9")
          .from(q('[data-a="ai"]'), { opacity: 0, y: 16, duration: 0.45 }, "-=0.2")
          .from(q('[data-a="sum"]'), { opacity: 0, x: -10, stagger: 0.25, duration: 0.35 })
          .from(q('[data-a="ask"]'), { opacity: 0, y: 12, duration: 0.4 }, "+=0.1");
        const typed = q('[data-a="typed"]')[0];
        const t = { n: 0 };
        tl.to(t, {
          n: QUESTION.length,
          duration: 1.2,
          ease: "none",
          onUpdate: () => {
            if (typed) typed.textContent = QUESTION.slice(0, Math.round(t.n));
          },
        })
          .fromTo(q('[data-a="btn"]'), { scale: 1 }, { scale: 0.92, duration: 0.12, yoyo: true, repeat: 1 })
          .from(q('[data-a="answer"]'), { opacity: 0, y: 8, duration: 0.4 });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      <AppWindow active="Analisi" sub={["Il mese", "Produzione e fatturato", "Preventivi", "Agenda", "Commercialista"]}>
        <div className="flex flex-wrap items-start gap-2">
          <div>
            <div className="text-[15px] font-bold">Il mese</div>
            <div className="text-[10px] text-black/45">Numeri del mese, cose da fare e domande</div>
          </div>
          <div className="ml-auto flex items-center gap-1.5 text-[10px]">
            <span className="rounded-md border border-black/10 bg-white px-2 py-1 font-semibold">‹ Novembre 2026 ›</span>
            <span className="hidden rounded-md border border-black/10 bg-white px-2 py-1 sm:inline">
              Pacchetto per il commercialista
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.l} data-a="kpi" className="rounded-lg border border-black/10 bg-white p-2.5">
              <div className="text-[9px] text-black/50">{k.l}</div>
              <div className="mt-0.5 text-[15px] font-bold tabular-nums">
                <span data-count={k.v}>{fmt(k.v)}</span>
                {k.s === "%" ? "%" : " €"}
              </div>
              <div className={`text-[9px] ${k.up ? "text-[#16a34a]" : "text-black/45"}`}>{k.d}</div>
            </div>
          ))}
        </div>

        <div className="mt-2 grid gap-2 md:grid-cols-5">
          <div className="rounded-lg border border-black/10 bg-white p-3 md:col-span-2">
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-bold">Produzione e incassato</span>
              <span className="flex gap-2 text-[8px] text-black/45">
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-sm bg-[#a5a0ec]" /> Prod.
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-sm bg-[#22c55e]" /> Inc.
                </span>
              </span>
            </div>
            <div className="mt-3 flex h-28 items-end gap-2">
              {months.map((m) => (
                <div key={m.m} className="flex flex-1 flex-col items-center gap-1">
                  <div className="flex h-24 w-full items-end justify-center gap-[2px]">
                    <span data-a="bar" className="w-1/2 rounded-t-[3px] bg-[#a5a0ec]" style={{ height: `${m.p}%` }} />
                    <span data-a="bar" className="w-1/2 rounded-t-[3px] bg-[#22c55e]" style={{ height: `${m.i}%` }} />
                  </div>
                  <span className="text-[8px] text-black/45">{m.m}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 md:col-span-3">
            <div data-a="ai" className="rounded-lg border border-[#4e40d3]/20 bg-[#f4f3ff] p-3 text-[10px]">
              <div className="flex items-center gap-1.5 font-bold">
                <span className="text-[#4e40d3]">✦</span> Il mese in breve
                <span className="ml-auto rounded-md border border-black/10 bg-white px-1.5 py-0.5 text-[9px] font-semibold">
                  Scritto dall&apos;AI
                </span>
              </div>
              <ul className="mt-2 space-y-1.5 leading-snug text-black/75">
                {summary.map((s) => (
                  <li key={s} data-a="sum" className="flex gap-1.5">
                    <span className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-[#4e40d3]" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div data-a="ask" className="rounded-lg border border-black/10 bg-white p-3 text-[10px]">
              <div className="flex items-center gap-1.5 font-bold">
                <Icon d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01" className="h-3 w-3 text-[#4e40d3]" />
                Fai una domanda sui numeri
              </div>
              <div className="mt-2 flex gap-1.5">
                <span className="min-h-[26px] flex-1 truncate rounded-md border border-black/10 px-2 py-1.5">
                  <span data-a="typed">{QUESTION}</span>
                </span>
                <span data-a="btn" className={`rounded-md ${INDIGO} px-2.5 py-1.5 font-semibold text-white`}>
                  Chiedi
                </span>
              </div>
              <p data-a="answer" className="mt-2 rounded-md bg-[#f4f5f8] px-2 py-1.5 leading-snug">
                Da gennaio a oggi <b>18.430 €</b> di laboratorio, l&apos;8% della produzione. Calcolato sulle fatture di
                acquisto registrate.
              </p>
            </div>
          </div>
        </div>
      </AppWindow>
    </div>
  );
}
