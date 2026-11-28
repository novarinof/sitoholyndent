"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./motion/gsap";

/**
 * "Come ti aiuta Holyndent": tre processi dello studio raccontati con piccole
 * interfacce animate (stile demo di prodotto).
 * - Computer: la sezione resta ferma e le scene avanzano mentre scorri.
 * - Telefono: ogni scena si anima quando entra nello schermo.
 * - Senza JS o con "Riduci movimento": tutte le scene sono visibili nel loro stato finale.
 */

const steps = [
  {
    label: "Appuntamenti",
    title: "Il paziente conferma, tu non telefoni.",
    text: "Holyndent ricorda l'appuntamento al paziente, che conferma con un tocco dal link. In agenda vedi subito chi ha confermato.",
    note: "Invio automatico programmato in arrivo",
  },
  {
    label: "Preventivi e incassi",
    title: "Dal preventivo all'incasso, senza fogli.",
    text: "Prepari il preventivo per dente, il paziente firma in studio e le rate finiscono nello scadenzario. Sai sempre chi deve ancora pagare.",
  },
  {
    label: "AI in studio",
    title: "L'AI scrive. Tu controlli e validi.",
    text: "Durante la visita Holyndent trascrive e prepara la bozza del diario clinico. Il dentista la rilegge, la corregge se serve e la valida.",
  },
];

function SceneAgenda() {
  const rows = [
    { t: "09:00", p: "Paolo M. · Controllo", s: "ok" },
    { t: "10:30", p: "Laura B. · Igiene", s: "live" },
    { t: "11:15", p: "Giulia R. · Otturazione", s: "ok" },
    { t: "12:00", p: "Andrea V. · Prima visita", s: "ok" },
  ];
  return (
    <div className="relative h-full w-full">
      <div data-a="card" className="relative w-full sm:absolute sm:left-0 sm:top-0 sm:w-[78%] rounded-2xl border border-line bg-white p-5 shadow-xl shadow-black/5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold">Agenda · Martedì</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">Poltrona 1</span>
        </div>
        <div className="mt-4 space-y-2">
          {rows.map((r) => (
            <div
              key={r.t}
              data-a="row"
              className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm ${
                r.s === "live" ? "border-ink bg-soft" : "border-line"
              }`}
            >
              <span className="w-12 font-mono text-xs text-muted">{r.t}</span>
              <span className="flex-1 truncate font-medium">{r.p}</span>
              {r.s === "live" ? (
                <span className="relative grid">
                  <span
                    data-a="pending"
                    className="col-start-1 row-start-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-700 opacity-0"
                  >
                    Da confermare
                  </span>
                  <span
                    data-a="ok"
                    className="col-start-1 row-start-1 rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold text-ink"
                  >
                    Confermato ✓
                  </span>
                </span>
              ) : (
                <span className="rounded-full bg-soft px-2 py-0.5 text-[11px] font-semibold text-muted">Confermato</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div data-a="msg" className="relative ml-auto mt-4 w-[94%] sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[62%] rounded-[22px] border border-line bg-white p-4 shadow-2xl shadow-black/10">
        <div className="flex items-center gap-2 text-xs text-muted">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-[10px] font-bold text-lime">H</span>
          Studio Dentistico · promemoria
        </div>
        <p className="mt-3 rounded-2xl rounded-tl-sm bg-soft p-3 text-sm leading-snug">
          Ciao Laura, ti ricordiamo l&apos;appuntamento di domani alle 10:30. Confermi?
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-semibold">
          <span className="relative rounded-full bg-lime py-2 text-center">
            Confermo
            <span data-a="tap" className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-ink bg-white/60" />
          </span>
          <span className="rounded-full border border-line py-2 text-center text-muted">Vorrei spostarlo</span>
        </div>
      </div>
    </div>
  );
}

function ScenePreventivo() {
  const lines = [
    { d: "36 · Impianto", p: "1.200 €" },
    { d: "36 · Corona in ceramica", p: "650 €" },
    { d: "Igiene professionale", p: "80 €" },
  ];
  const rate = [
    { r: "Rata 1", s: "Incassata", ok: true },
    { r: "Rata 2", s: "15 gen" },
    { r: "Rata 3", s: "15 feb" },
  ];
  return (
    <div className="relative h-full w-full">
      <div data-a="card" className="relative w-full sm:absolute sm:left-0 sm:top-0 sm:w-[70%] rounded-2xl border border-line bg-white p-5 shadow-xl shadow-black/5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold">Preventivo · Marco R.</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">N. 2041</span>
        </div>
        <div className="mt-4 divide-y divide-line text-sm">
          {lines.map((l) => (
            <div key={l.d} data-a="line" className="flex justify-between py-2.5">
              <span>{l.d}</span>
              <span className="font-semibold tabular-nums">{l.p}</span>
            </div>
          ))}
          <div data-a="total" className="flex justify-between pt-3 font-bold">
            <span>Totale</span>
            <span className="tabular-nums">1.930 €</span>
          </div>
        </div>
        <div
          data-a="stamp"
          className="absolute -bottom-4 left-5 rotate-[-6deg] rounded-lg border-2 border-ink bg-lime px-3 py-1.5 text-xs font-bold uppercase tracking-wider"
        >
          Firmato in studio ✓
        </div>
      </div>

      <div data-a="pay" className="relative ml-auto mt-4 w-[94%] sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[56%] rounded-2xl bg-ink p-5 text-white shadow-2xl shadow-black/20">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold">Scadenzario</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">3 rate</span>
        </div>
        <div className="mt-3 space-y-2">
          {rate.map((r) => (
            <div key={r.r} data-a="payrow" className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-sm">
              <span>{r.r} · 643 €</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  r.ok ? "bg-lime text-ink" : "bg-white/10 text-white/70"
                }`}
              >
                {r.s}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SceneAI() {
  const bars = Array.from({ length: 28 }, (_, i) => 30 + ((i * 37) % 70));
  const draft = [
    "Dolore al 46 da circa una settimana, peggiora col freddo.",
    "Carie profonda distale sul 46, nessun gonfiore.",
    "Proposta: otturazione in composito, controllo tra 6 mesi.",
  ];
  return (
    <div className="relative h-full w-full">
      <div data-a="card" className="relative w-full sm:absolute sm:left-0 sm:top-0 sm:w-[64%] rounded-2xl border border-line bg-white p-5 shadow-xl shadow-black/5">
        <div className="flex items-center gap-2 text-sm font-bold">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500 motion-reduce:animate-none" />
          Visita in corso · trascrizione
        </div>
        <div className="mt-4 flex h-12 items-center gap-[3px]">
          {bars.map((h, i) => (
            <span
              key={i}
              data-a="bar"
              className="wave-bar w-full rounded-full bg-ink/80"
              style={{ height: `${h}%`, animationDelay: `${(i % 7) * 0.12}s` }}
            />
          ))}
        </div>
        <p data-a="raw" className="mt-4 text-sm italic leading-relaxed text-muted">
          &ldquo;…allora, il paziente riferisce dolore sul 46, soprattutto con il freddo, da una
          settimana circa…&rdquo;
        </p>
      </div>

      <div data-a="draft" className="relative ml-auto mt-4 w-[94%] sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[66%] rounded-2xl border-2 border-ink bg-white p-5 shadow-2xl shadow-black/10">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold">Bozza diario clinico</span>
          <span data-a="ai" className="rounded-full bg-lime px-2 py-0.5 text-[11px] font-bold">
            ✦ AI
          </span>
        </div>
        <ul className="mt-3 space-y-2 text-sm leading-snug">
          {draft.map((d) => (
            <li key={d} data-a="line" className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
              {d}
            </li>
          ))}
        </ul>
        <div className="relative mt-4 grid text-center text-xs font-semibold">
          <span data-a="pending" className="col-start-1 row-start-1 rounded-full border border-ink py-2 opacity-0">
            Rileggi e valida
          </span>
          <span data-a="ok" className="col-start-1 row-start-1 rounded-full bg-ink py-2 text-lime">
            Validato dal dentista ✓
          </span>
        </div>
      </div>
    </div>
  );
}

const scenes = [SceneAgenda, ScenePreventivo, SceneAI];

/** Aggiunge alla timeline l'animazione di costruzione di una scena. */
function build(tl: gsap.core.Timeline, scene: Element, i: number) {
  const q = gsap.utils.selector(scene);
  const pop = { opacity: 0, y: 30, scale: 0.96, duration: 0.6, ease: "power3.out" };
  if (i === 0) {
    tl.from(q('[data-a="card"]'), pop)
      .from(q('[data-a="row"]'), { opacity: 0, x: -16, stagger: 0.08, duration: 0.35 }, "-=0.2")
      .fromTo(q('[data-a="pending"]'), { opacity: 1 }, { opacity: 1, duration: 0.01 }, "<")
      .fromTo(q('[data-a="ok"]'), { opacity: 0 }, { opacity: 0, duration: 0.01 }, "<")
      .from(q('[data-a="msg"]'), pop, "+=0.1")
      .from(q('[data-a="tap"]'), { scale: 0, opacity: 0, duration: 0.25, ease: "back.out(3)" }, "+=0.15")
      .to(q('[data-a="pending"]'), { opacity: 0, duration: 0.25 })
      .to(q('[data-a="ok"]'), { opacity: 1, scale: 1.08, duration: 0.25 }, "<")
      .to(q('[data-a="ok"]'), { scale: 1, duration: 0.2 });
  } else if (i === 1) {
    tl.from(q('[data-a="card"]'), pop)
      .from(q('[data-a="line"]'), { opacity: 0, x: -16, stagger: 0.12, duration: 0.35 }, "-=0.2")
      .from(q('[data-a="total"]'), { opacity: 0, duration: 0.3 })
      .from(q('[data-a="stamp"]'), { opacity: 0, scale: 2.2, rotate: -30, duration: 0.35, ease: "back.out(2)" }, "+=0.1")
      .from(q('[data-a="pay"]'), pop, "+=0.1")
      .from(q('[data-a="payrow"]'), { opacity: 0, y: 10, stagger: 0.1, duration: 0.3 }, "-=0.2");
  } else {
    tl.from(q('[data-a="card"]'), pop)
      .from(q('[data-a="bar"]'), { scaleY: 0.1, stagger: 0.015, duration: 0.3 }, "-=0.3")
      .from(q('[data-a="raw"]'), { opacity: 0, duration: 0.4 })
      .from(q('[data-a="draft"]'), pop, "+=0.1")
      .from(q('[data-a="ai"]'), { scale: 0, duration: 0.3, ease: "back.out(3)" }, "-=0.2")
      .from(q('[data-a="line"]'), { opacity: 0, y: 8, stagger: 0.15, duration: 0.3 })
      .fromTo(q('[data-a="pending"]'), { opacity: 1 }, { opacity: 1, duration: 0.01 }, 0)
      .fromTo(q('[data-a="ok"]'), { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0)
      .to(q('[data-a="pending"]'), { opacity: 0, duration: 0.25 }, "+=0.2")
      .to(q('[data-a="ok"]'), { opacity: 1, duration: 0.25 }, "<");
  }
}

export default function ProcessStory() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const stepEls = gsap.utils.toArray<HTMLElement>("[data-step]", el);
      const labels = gsap.utils.toArray<HTMLElement>("[data-label]", el);
      const mm = gsap.matchMedia();

      // Computer: sezione ferma, le scene avanzano con lo scorrimento
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        gsap.set(stepEls.slice(1), { position: "absolute", inset: 0, autoAlpha: 0 });
        gsap.set(labels.slice(1), { opacity: 0.35 });
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            trigger: el,
            start: "center center+=32",
            end: "+=2600",
            pin: true,
            scrub: 0.6,
          },
        });
        stepEls.forEach((s, i) => {
          build(tl, s.querySelector("[data-stage]")!, i);
          tl.to({}, { duration: 0.9 });
          if (i < stepEls.length - 1) {
            tl.to(s, { autoAlpha: 0, y: -30, duration: 0.5 })
              .fromTo(stepEls[i + 1], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "<")
              .to(labels[i], { opacity: 0.35, duration: 0.3 }, "<")
              .to(labels[i + 1], { opacity: 1, duration: 0.3 }, "<");
          }
        });
        tl.fromTo("[data-bar]", { scaleX: 0 }, { scaleX: 1, duration: tl.duration(), ease: "none" }, 0);
      });

      // Telefono e tablet: ogni scena si anima quando arriva
      mm.add(`${MOTION_OK} and (max-width: 1023px)`, () => {
        stepEls.forEach((s, i) => {
          const tl = gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: { trigger: s.querySelector("[data-stage]"), start: "top 75%", once: true },
          });
          build(tl, s.querySelector("[data-stage]")!, i);
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      {/* Indicatore dei tre processi (solo computer) */}
      <div className="mb-8 hidden lg:block">
        <div className="flex gap-8">
          {steps.map((s, i) => (
            <span key={s.label} data-label className="font-mono text-xs font-semibold uppercase tracking-[0.12em]">
              {String(i + 1).padStart(2, "0")} · {s.label}
            </span>
          ))}
        </div>
        <div className="mt-4 h-px w-full bg-line">
          <div data-bar className="h-px origin-left bg-ink" />
        </div>
      </div>

      <div className="relative space-y-20 lg:space-y-0">
        {steps.map((s, i) => {
          const Scene = scenes[i];
          return (
            <div key={s.label} data-step className="grid grid-cols-1 items-center gap-10 lg:grid-cols-5 lg:gap-16">
              <div className="lg:col-span-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted lg:hidden">
                  {String(i + 1).padStart(2, "0")} · {s.label}
                </p>
                <h3 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-4xl lg:mt-0">
                  {s.title}
                </h3>
                <p className="mt-5 text-lg leading-relaxed text-muted">{s.text}</p>
                {s.note && (
                  <p className="mt-5 inline-flex items-center gap-2 text-sm text-muted">
                    <span className="rounded-full bg-lime px-2.5 py-0.5 text-xs font-semibold text-ink">In arrivo</span>
                    {s.note}
                  </p>
                )}
              </div>
              <div
                data-stage
                className="relative min-w-0 rounded-[28px] bg-[radial-gradient(80%_80%_at_70%_20%,#f4f4d6,#f8f8f8)] p-5 sm:aspect-[4/3] sm:p-8 lg:col-span-3"
              >
                <Scene />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
