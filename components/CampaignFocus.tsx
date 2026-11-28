"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./motion/gsap";
import { AppWindow, Tap, INDIGO } from "./AppUI";

/**
 * Comunicazione: riproduzione animata di "Nuova campagna" del gestionale.
 * Si sceglie a chi scrivere (tutti, da richiamare, o un criterio sui dati),
 * l'AI scrive il testo e prepara un messaggio personalizzato per ogni paziente.
 * Senza JS o con "Riduci movimento" si vede lo stato finale.
 */

const segments = [
  { t: "Tutti i pazienti", n: "1.240" },
  { t: "Da richiamare", n: "312" },
  { t: "Igiene da più di 6 mesi", n: "186", filter: "Ultima igiene > 6 mesi" },
];

const personal = [
  { n: "Giulia R.", m: "Ciao Giulia, sono passati 7 mesi dalla tua ultima igiene…" },
  { n: "Paolo M.", m: "Ciao Paolo, sono passati 9 mesi dalla tua ultima igiene…" },
  { n: "Elena G.", m: "Ciao Elena, sono passati 8 mesi dalla tua ultima igiene…" },
];

export default function CampaignFocus() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const sel = q('[data-a="sel"]');
        const cnt = q('[data-a="cnt"]');
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        });
        // stato iniziale: selezionato "Tutti i pazienti", testo vuoto
        tl.set(sel, { opacity: 0 }, 0)
          .set(sel[0], { opacity: 1 }, 0)
          .set(cnt, { opacity: 0 }, 0)
          .set(cnt[0], { opacity: 1 }, 0)
          .set(q('[data-a="pending"]'), { opacity: 1 }, 0)
          .set(q('[data-a="ok"]'), { opacity: 0 }, 0)
          .from(q('[data-a="card"]'), { opacity: 0, y: 40, scale: 0.97, duration: 0.7, ease: "power3.out" }, 0);
        [1, 2].forEach((i) => {
          tl.to(sel[i - 1], { opacity: 0, duration: 0.25 }, "+=0.7")
            .to(sel[i], { opacity: 1, duration: 0.25 }, "<")
            .to(cnt[i - 1], { opacity: 0, duration: 0.2 }, "<")
            .to(cnt[i], { opacity: 1, duration: 0.2 }, "<");
        });
        tl.from(q('[data-a="filter"]'), { opacity: 0, scale: 0.8, duration: 0.3, ease: "back.out(3)" }, "<")
          .fromTo(q('[data-a="tap"]'), { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(3)" }, "+=0.5")
          .to(q('[data-a="tap"]'), { opacity: 0, scale: 1.8, duration: 0.3 })
          .from(q('[data-a="txt"]'), { opacity: 0, y: 6, stagger: 0.25, duration: 0.35 }, "-=0.1")
          .from(q('[data-a="list"]'), { opacity: 0, y: 50, scale: 0.97, duration: 0.6, ease: "power3.out" }, "+=0.2")
          .from(q('[data-a="row"]'), { opacity: 0, x: -10, stagger: 0.15, duration: 0.3 }, "-=0.2")
          .to(q('[data-a="pending"]'), { opacity: 0, duration: 0.25 }, "+=0.3")
          .to(q('[data-a="ok"]'), { opacity: 1, duration: 0.25 }, "<");
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative pb-0 sm:pb-24">
      <AppWindow active="Comunicazioni" className="relative sm:mr-16">
        <div className="text-[15px] font-bold">Comunicazioni</div>
        <div className="text-[10px] text-black/45">Campagne, automazioni e storico messaggi</div>
        <div className="mt-2 flex gap-1 overflow-hidden text-[9px]">
          {["Da inviare", "Campagne", "Automatiche", "Modelli", "Storico"].map((t) => (
            <span
              key={t}
              className={`shrink-0 rounded-md px-2 py-1 ${t === "Campagne" ? "border border-black/10 bg-white font-semibold" : "text-black/50"}`}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-2 rounded-lg border border-black/10 bg-white p-3 text-[10px]">
          <div className="text-[11px] font-bold">➤ Nuova campagna</div>
          <div className="mt-2.5 flex items-center justify-between">
            <span className="font-semibold">A chi vuoi scrivere?</span>
            <span className="rounded-md border border-black/10 px-1.5 py-0.5 text-[9px]">Canale: WhatsApp ▾</span>
          </div>
          <div className="mt-1.5 grid gap-1.5 sm:grid-cols-3">
            {segments.map((s) => (
              <div key={s.t} className="relative rounded-md border border-black/10 px-2 py-1.5">
                <span data-a="sel" className={`pointer-events-none absolute inset-0 rounded-md border-2 border-[#4e40d3] bg-[#4e40d3]/5 ${s.filter ? "" : "opacity-0"}`} />
                <div className="relative font-semibold">{s.t}</div>
                <div className="relative text-[9px] text-black/45">{s.n} pazienti</div>
                {s.filter && (
                  <span data-a="filter" className="relative mt-1 inline-block rounded bg-[#eef0ff] px-1 text-[8px] font-semibold text-[#4e40d3]">
                    {s.filter}
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="mt-1.5 grid text-[9px] text-black/55">
            {segments.map((s, i) => (
              <span key={s.t} data-a="cnt" className={`col-start-1 row-start-1 ${i === 2 ? "" : "opacity-0"}`}>
                <b className="text-[#4e40d3]">{s.n} pazienti</b> in questo segmento · solo chi ha dato il consenso
              </span>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between">
            <span className="font-semibold">Testo del messaggio</span>
            <span className="relative rounded-md border border-[#4e40d3]/30 px-1.5 py-0.5 text-[9px] font-semibold text-[#4e40d3]">
              ✦ Genera con AI
              <Tap className="-right-2 -top-2" />
            </span>
          </div>
          <div className="mt-1.5 min-h-[54px] rounded-md border border-black/10 px-2 py-1.5 leading-snug">
            <span data-a="txt">Ciao {"{nome}"}, sono passati più di 6 mesi dalla tua ultima seduta di igiene. </span>
            <span data-a="txt">Vuoi prenotare la prossima? Rispondi a questo messaggio e ti troviamo un orario.</span>
          </div>
          <div className="mt-1 text-[9px] text-[#4e40d3]">✦ Il testo proposto dall&apos;AI va riletto prima dell&apos;invio</div>
        </div>
      </AppWindow>

      {/* Messaggi personalizzati per ogni paziente */}
      <div
        data-a="list"
        className="relative ml-auto mt-4 w-[94%] rounded-xl border border-black/10 bg-white p-3 font-[ui-sans-serif,system-ui,sans-serif] text-[10px] text-[#1a1f2e] shadow-2xl shadow-black/20 sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[52%]"
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold">Messaggi personalizzati</span>
          <span className="text-[9px] text-black/45">uno per paziente</span>
        </div>
        <div className="mt-2 space-y-1.5">
          {personal.map((p) => (
            <div key={p.n} data-a="row" className="flex items-start gap-2 rounded-md bg-[#f4f5f8] px-2 py-1.5">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#eef0ff] text-[8px] font-bold text-[#4e40d3]">
                {p.n[0]}
                {p.n.split(" ")[1][0]}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{p.n}</span>
                <span className="block truncate text-black/55">{p.m}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="relative mt-2.5 grid text-center text-[10px] font-semibold">
          <span data-a="pending" className="col-start-1 row-start-1 rounded-md border border-[#4e40d3]/40 py-1.5 text-[#4e40d3] opacity-0">
            Bozze da rileggere
          </span>
          <span data-a="ok" className={`col-start-1 row-start-1 rounded-md ${INDIGO} py-1.5 text-white`}>
            ✓ 186 messaggi pronti da inviare
          </span>
        </div>
      </div>
    </div>
  );
}
