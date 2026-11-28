"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./motion/gsap";
import { AppWindow, Icon, Tap, INDIGO } from "./AppUI";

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
    label: "Visita",
    title: "Tu visiti. L'AI riassume. Tu confermi.",
    text: "Mentre parli con il paziente, Holyndent prende appunti e prepara il riassunto della visita. Tu lo rileggi e lo confermi con un clic.",
  },
  {
    label: "Burocrazia",
    title: "Meno carte. Più tempo per i pazienti.",
    text: "Consensi firmati dal paziente con un codice sul telefono, fatture dei fornitori lette e registrate dall'AI, spese sanitarie inviate al Sistema TS. La parte noiosa la sbriga Holyndent.",
  },
];

function SceneAgenda() {
  const docs = [
    { n: "Bianchi Laura", c: "#8b5cf6" },
    { n: "Neri Giovanni", c: "#f97316" },
    { n: "Ricci Marta", c: "#14b8a6" },
  ];
  const appts = [
    { col: 0, s: 0, d: 0.5, t: "09:00 LUCA BARBIERI", sub: "controllo" },
    { col: 0, s: 1.5, d: 1, t: "10:30 LAURA BIANCO", sub: "igiene professionale", live: true },
    { col: 0, s: 2.75, d: 0.5, t: "11:45 PAOLO LOMBARDI", sub: "otturazione" },
    { col: 1, s: 0.5, d: 1, t: "09:30 ANNA MARIANI", sub: "prima visita" },
    { col: 1, s: 2, d: 0.5, t: "11:00 MARCO BIANCHI", sub: "controllo" },
    { col: 2, s: 0.25, d: 0.5, t: "09:15 ELENA GALLO", sub: "sbiancamento" },
    { col: 2, s: 1.75, d: 1, t: "10:45 GIORGIO FONTANA", sub: "impianto" },
  ];
  const hours = ["09:00", "10:00", "11:00", "12:00"];
  return (
    <div className="relative h-full w-full">
      <AppWindow active="Calendario" className="relative sm:absolute sm:inset-0 sm:bottom-8 sm:right-10">
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-2 text-[10px]">
            <span className="rounded-md border border-black/10 bg-white px-2 py-1 font-medium">Oggi</span>
            <span className="text-[12px] font-bold">Martedì 3 Dicembre</span>
            <span className={`ml-auto rounded-md ${INDIGO} px-2 py-1 font-semibold text-white`}>+ Nuovo</span>
            <span className="hidden rounded-md border border-black/10 bg-white px-2 py-1 sm:inline">Giorno</span>
          </div>
          <div className="mt-3 flex h-[250px] min-h-0 flex-col overflow-hidden rounded-lg border border-black/10 bg-white sm:h-auto sm:flex-1">
            <div className="flex border-b border-black/10 text-[9px]">
              <div className="w-9 shrink-0" />
              {docs.map((d, i) => (
                <div key={d.n} className={`flex-1 border-l border-black/5 px-2 py-1.5 ${i === 2 ? "hidden sm:block" : ""}`}>
                  <div className="flex items-center gap-1 font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: d.c }} />
                    {d.n}
                  </div>
                  <div className="text-black/40">Dentista</div>
                </div>
              ))}
            </div>
            <div className="relative flex min-h-0 flex-1">
              <div className="w-9 shrink-0 text-[8px] text-black/40">
                {hours.map((h, i) => (
                  <div key={h} className="absolute pl-1.5" style={{ top: `${i * 25}%` }}>
                    {h}
                  </div>
                ))}
              </div>
              {docs.map((d, ci) => (
                <div key={d.n} className={`relative flex-1 border-l border-black/5 ${ci === 2 ? "hidden sm:block" : ""}`}>
                  {hours.map((h, i) => (
                    <div key={h} className="absolute inset-x-0 border-t border-black/5" style={{ top: `${i * 25}%` }} />
                  ))}
                  {appts
                    .filter((a) => a.col === ci)
                    .map((a) => (
                      <div
                        key={a.t}
                        data-a={a.live ? "live" : "appt"}
                        className={`absolute inset-x-1 overflow-hidden rounded-[5px] border-l-[3px] px-1.5 py-1 text-[8px] leading-tight ${
                          a.live ? "bg-[#e7f0ff] ring-1 ring-[#4e40d3]/40" : "bg-[#eceef3]"
                        }`}
                        style={{ top: `calc(${a.s * 25}% + 2px)`, height: `calc(${a.d * 25}% - 4px)`, borderColor: d.c }}
                      >
                        <div className="truncate font-bold">{a.t}</div>
                        <div className="truncate text-black/45">{a.sub}</div>
                        {a.live && (
                          <span className="mt-1 grid">
                            <span
                              data-a="pending"
                              className="col-start-1 row-start-1 flex items-center gap-1 font-semibold text-[#c026d3] opacity-0"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[#c026d3]" /> Da confermare
                            </span>
                            <span data-a="ok" className="col-start-1 row-start-1 flex items-center gap-1 font-semibold text-[#16a34a]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" /> Confermato
                            </span>
                          </span>
                        )}
                      </div>
                    ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </AppWindow>

      {/* La pagina di conferma che il paziente apre dal link */}
      <div
        data-a="msg"
        className="relative mx-auto mt-4 w-[230px] rounded-[26px] border-[5px] border-[#121828] bg-white p-3.5 font-[ui-sans-serif,system-ui,sans-serif] text-[#1a1f2e] shadow-2xl shadow-black/25 sm:absolute sm:bottom-0 sm:right-0 sm:mt-0"
      >
        <div className="mx-auto h-1 w-10 rounded-full bg-black/10" />
        <div className="mt-3 flex items-center gap-2 text-[10px] text-black/50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/mark.svg" alt="" className="h-5 w-5 rounded" />
          Studio Dentistico Demo
        </div>
        <div className="mt-2 text-[13px] font-bold leading-snug">Ciao Laura, confermi il tuo appuntamento?</div>
        <div className="mt-2 rounded-lg bg-[#f4f5f8] px-2.5 py-2 text-[10px]">
          <div className="font-semibold">Mercoledì 4 dicembre · 10:30</div>
          <div className="text-black/50">Igiene professionale</div>
        </div>
        <div className="relative mt-3 space-y-1.5 text-center text-[11px] font-semibold">
          <div className={`relative rounded-lg ${INDIGO} py-2 text-white`}>
            Confermo
            <Tap className="-right-1 -top-1" />
          </div>
          <div className="rounded-lg border border-black/10 py-2 text-black/60">Vorrei spostarlo</div>
        </div>
      </div>
    </div>
  );
}

function ScenePreventivo() {
  const lines = [
    { t: "36", d: "Impianto", p: "1.200 €" },
    { t: "36", d: "Corona in ceramica", p: "650 €" },
    { t: "", d: "Igiene professionale", p: "80 €" },
  ];
  const rate = [
    { r: "Rata 1 di 3", w: "oggi", first: true },
    { r: "Rata 2 di 3", w: "15 gen" },
    { r: "Rata 3 di 3", w: "15 feb" },
  ];
  return (
    <div className="relative h-full w-full">
      <AppWindow
        active="Pazienti"
        sub={["Lista pazienti", "Percorso pazienti", "Scadenzario"]}
        className="relative sm:absolute sm:inset-0 sm:bottom-10 sm:right-12"
      >
        <div className="flex items-center justify-between text-[10px]">
          <span className="text-black/50">Marco Rossi · 2 preventivi</span>
          <span className={`rounded-md ${INDIGO} px-2 py-1 font-semibold text-white`}>+ Nuovo preventivo</span>
        </div>
        <div className="mt-2.5 rounded-lg border border-black/10 bg-white p-3 text-[10px]">
          <div className="flex items-center gap-1.5">
            <Icon d="M7 3h7l5 5v13H7zM14 3v5h5" className="h-3 w-3 text-amber-500" />
            <span className="text-[11px] font-bold">Preventivo 2041</span>
            <span className="hidden text-black/40 sm:inline">n. 2041/2026</span>
            <span className="grid">
              <span data-a="pending" className="col-start-1 row-start-1 rounded-full bg-[#eef0ff] px-1.5 py-0.5 text-[9px] font-semibold text-[#4e40d3] opacity-0">
                ➤ Inviato
              </span>
              <span data-a="ok" className="col-start-1 row-start-1 rounded-full bg-[#e8f7ee] px-1.5 py-0.5 text-[9px] font-semibold text-[#16a34a]">
                ✓ Accettato
              </span>
            </span>
            <span data-a="total" className="ml-auto font-bold">1.930 €</span>
          </div>
          <div className="mt-2 flex justify-between border-b border-black/10 pb-1 text-[9px] text-black/45">
            <span>Descrizione</span>
            <span>Prezzo</span>
          </div>
          {lines.map((l) => (
            <div key={l.d} data-a="line" className="flex items-center justify-between border-b border-black/5 py-1.5">
              <span className="flex items-center gap-1.5">
                {l.t ? (
                  <span className="rounded bg-[#eef0ff] px-1 text-[9px] font-bold text-[#4e40d3]">{l.t}</span>
                ) : (
                  <span className="w-[17px]" />
                )}
                {l.d}
              </span>
              <span className="tabular-nums">{l.p}</span>
            </div>
          ))}
          <div className="flex justify-between py-1.5 font-bold">
            <span>Totale</span>
            <span>1.930 €</span>
          </div>
          <div className="rounded-md bg-[#f4f5f8] px-2 py-1 text-[9px] text-black/50">
            Finanziamento · 3 rate da 643 € <span className="float-right text-[#4e40d3]">Modifica</span>
          </div>
          <div data-a="btns" className="mt-2 flex flex-wrap gap-1.5 text-[9px] font-semibold">
            <span className="relative rounded-md border border-[#16a34a]/40 px-2 py-1 text-[#16a34a]">
              ✍︎ Firma in studio
              <Tap className="-right-2 -top-2" />
            </span>
            <span className="rounded-md bg-[#3b82f6] px-2 py-1 text-white">Reinvia via WhatsApp</span>
            <span className="hidden rounded-md bg-[#16a34a] px-2 py-1 text-white sm:inline">Preventivo accettato</span>
          </div>
        </div>
      </AppWindow>

      {/* Scadenzario: le rate del preventivo da incassare */}
      <div
        data-a="pay"
        className="relative ml-auto mt-4 w-[92%] overflow-hidden rounded-xl border border-black/10 bg-white font-[ui-sans-serif,system-ui,sans-serif] text-[10px] text-[#1a1f2e] shadow-2xl shadow-black/20 sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[52%]"
      >
        <div className="flex items-center gap-2 px-3 py-2.5">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-amber-50 text-amber-600">
            <Icon d="M12 8v4l2 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" className="h-3.5 w-3.5" />
          </span>
          <span className="text-[12px] font-bold">Scadenzario</span>
        </div>
        <div className="flex justify-between bg-amber-50 px-3 py-1 text-[8px] font-semibold uppercase tracking-wide text-amber-700">
          <span>Paziente</span>
          <span>Da incassare</span>
        </div>
        {rate.map((r) => (
          <div key={r.r} data-a="payrow" className="flex items-center gap-2 border-t border-black/5 px-3 py-1.5">
            <span className="flex-1">
              <span className="block font-semibold">Marco Rossi</span>
              <span className="text-black/45">
                {r.r} · {r.w}
              </span>
            </span>
            <span className="font-bold tabular-nums">643 €</span>
            {r.first ? (
              <span className="grid w-[74px] whitespace-nowrap text-right">
                <span data-a="paid-pending" className="col-start-1 row-start-1 font-semibold text-[#4e40d3] opacity-0">
                  Incassa →
                </span>
                <span data-a="paid-ok" className="col-start-1 row-start-1 rounded-full bg-[#e8f7ee] px-1.5 text-center font-semibold text-[#16a34a]">
                  Incassata ✓
                </span>
              </span>
            ) : (
              <span className="w-[74px] whitespace-nowrap text-right font-semibold text-[#4e40d3]">Incassa →</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SceneVisit() {
  const bars = Array.from({ length: 22 }, (_, i) => 30 + ((i * 37) % 70));
  const draft = [
    "Il paziente racconta un fastidio al freddo da circa una settimana.",
    "Spiegati i passaggi della seduta e i tempi.",
    "Da fissare: prossimo controllo tra 6 mesi.",
  ];
  return (
    <div className="relative h-full w-full">
      <AppWindow
        active="Pazienti"
        sub={["Lista pazienti", "Percorso pazienti", "Scadenzario"]}
        className="relative sm:absolute sm:inset-0 sm:bottom-12 sm:left-10"
      >
        <div className="flex items-center gap-2.5 rounded-lg border border-black/10 bg-white p-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#eef0ff] text-[10px] font-bold text-[#4e40d3]">MR</span>
          <div className="leading-tight">
            <div className="text-[12px] font-bold">MARCO ROSSI</div>
            <div className="text-[9px] text-black/45">Nato il 04/06/1978</div>
          </div>
          <div className="ml-auto hidden gap-3 text-center sm:flex">
            {[
              ["12", "Appuntamenti"],
              ["8", "Trattamenti"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="text-[12px] font-bold">{n}</div>
                <div className="text-[8px] text-black/45">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1 rounded-lg border border-black/10 bg-white p-1 text-center text-[9px]">
          <span className="py-1 text-black/50">Anagrafica</span>
          <span className={`rounded-md ${INDIGO} py-1 font-semibold text-white`}>Visite</span>
          <span className="py-1 text-black/50">Preventivi</span>
        </div>
        <div data-a="draft" className="mt-2 rounded-lg border border-black/10 bg-white p-3 text-[10px]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold">Riassunto visita · oggi</span>
            <span data-a="ai" className="rounded-full bg-[#eef0ff] px-1.5 py-0.5 text-[9px] font-semibold text-[#4e40d3]">
              ✦ Riassunto AI
            </span>
          </div>
          <ul className="mt-2 space-y-1.5 leading-snug">
            {draft.map((d) => (
              <li key={d} data-a="line" className="flex gap-1.5">
                <span className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-[#4e40d3]" />
                {d}
              </li>
            ))}
          </ul>
          <div className="relative mt-3 grid text-center text-[10px] font-semibold">
            <span data-a="pending" className="col-start-1 row-start-1 rounded-md border border-[#4e40d3]/40 py-1.5 text-[#4e40d3] opacity-0">
              Rileggi e conferma
            </span>
            <span data-a="ok" className="col-start-1 row-start-1 rounded-md bg-[#16a34a] py-1.5 text-white">
              ✓ Confermato dal dentista
            </span>
          </div>
        </div>
      </AppWindow>

      {/* Appunti della visita */}
      <div
        data-a="rec"
        className="relative mr-auto mt-4 w-[88%] rounded-xl bg-[#121828] p-3 font-[ui-sans-serif,system-ui,sans-serif] text-white shadow-2xl shadow-black/30 sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:w-[48%]"
      >
        <div className="flex items-center gap-2 text-[10px] font-semibold">
          <span className="h-2 w-2 animate-pulse rounded-full bg-red-500 motion-reduce:animate-none" />
          Appunti della visita
          <span className="ml-auto font-mono text-white/50">02:14</span>
        </div>
        <div className="mt-2 flex h-7 items-center gap-[3px]">
          {bars.map((h, i) => (
            <span
              key={i}
              data-a="bar"
              className="wave-bar w-full rounded-full bg-[#dddc00]"
              style={{ height: `${h}%`, animationDelay: `${(i % 7) * 0.12}s` }}
            />
          ))}
        </div>
        <p data-a="raw" className="mt-2 text-[10px] italic leading-snug text-white/60">
          &ldquo;…mi dà fastidio soprattutto quando bevo qualcosa di freddo, da una settimana circa…&rdquo;
        </p>
      </div>
    </div>
  );
}

function SceneAdmin() {
  const tasks = [
    {
      t: "Consenso informato · Marco Rossi",
      d: "Inviato al paziente via link",
      icon: "M7 3h7l5 5v13H7zM14 3v5h5M10 14l2 2 4-4",
      ok: "Firmato con OTP",
      key: "c",
    },
    {
      t: "Fattura fornitore materiali",
      d: "Letta dall'AI: 12 righe, 1.284,60 €",
      icon: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
      ok: "Registrata",
      key: "f",
      ai: true,
    },
    {
      t: "Spese sanitarie di novembre",
      d: "148 documenti per il Sistema TS",
      icon: "M4 7h16v12H4zM8 7V5h8v2M4 12h16",
      ok: "Inviate",
      key: "t",
    },
  ];
  return (
    <div className="relative h-full w-full">
      <AppWindow active="Home" className="relative sm:absolute sm:inset-0 sm:bottom-12 sm:left-14">
        <div className="text-[15px] font-bold">Buongiorno</div>
        <div className="text-[10px] text-black/45">Le pratiche dello studio di oggi</div>
        <div className="mt-3 space-y-2">
          {tasks.map((k) => (
            <div key={k.key} data-a="task" className="flex items-center gap-2.5 rounded-lg border border-black/10 bg-white p-2.5 text-[10px]">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-[#eef0ff] text-[#4e40d3]">
                <Icon d={k.icon} className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 truncate font-semibold">
                  {k.t}
                  {k.ai && <span className="rounded bg-[#eef0ff] px-1 text-[8px] font-bold text-[#4e40d3]">✦ AI</span>}
                </span>
                <span className="block truncate text-black/45">{k.d}</span>
              </span>
              <span className="grid shrink-0 justify-items-end text-[9px] font-semibold">
                <span data-a={`p-${k.key}`} className="col-start-1 row-start-1 rounded-full bg-amber-50 px-1.5 py-0.5 text-amber-700 opacity-0">
                  Da fare
                </span>
                <span data-a={`o-${k.key}`} className="col-start-1 row-start-1 rounded-full bg-[#e8f7ee] px-1.5 py-0.5 text-[#16a34a]">
                  ✓ {k.ok}
                </span>
              </span>
            </div>
          ))}
        </div>
      </AppWindow>

      {/* Il paziente firma il consenso dal telefono */}
      <div
        data-a="phone"
        className="relative mx-auto mt-4 w-[220px] rounded-[26px] border-[5px] border-[#121828] bg-white p-3.5 font-[ui-sans-serif,system-ui,sans-serif] text-[#1a1f2e] shadow-2xl shadow-black/25 sm:absolute sm:bottom-0 sm:left-0 sm:mt-0"
      >
        <div className="mx-auto h-1 w-10 rounded-full bg-black/10" />
        <div className="mt-3 text-[12px] font-bold leading-snug">Consenso informato</div>
        <div className="mt-1 space-y-1">
          {[100, 92, 96, 70].map((w, i) => (
            <span key={i} className="block h-1.5 rounded-full bg-black/10" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="mt-3 text-[10px] text-black/55">Inserisci il codice ricevuto sul telefono</div>
        <div className="mt-1.5 grid grid-cols-6 gap-1">
          {["4", "8", "1", "9", "2", "7"].map((d, i) => (
            <span key={i} data-a="otp" className="grid h-7 place-items-center rounded-md border border-black/15 text-[12px] font-bold">
              {d}
            </span>
          ))}
        </div>
        <div className="relative mt-3 rounded-lg bg-[#4e40d3] py-2 text-center text-[11px] font-semibold text-white">
          Firma il consenso
          <Tap className="-right-1 -top-1" />
        </div>
      </div>
    </div>
  );
}

const scenes = [SceneAgenda, ScenePreventivo, SceneVisit, SceneAdmin];

/** Mostra subito lo stato "prima" (a) e nasconde lo stato "dopo" (b). Il DOM parte dallo stato finale. */
function before(tl: gsap.core.Timeline, a: Element[], b: Element[]) {
  tl.fromTo(a, { opacity: 1 }, { opacity: 1, duration: 0.01 }, 0).fromTo(b, { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0);
}
function swap(tl: gsap.core.Timeline, a: Element[], b: Element[], pos?: string) {
  tl.to(a, { opacity: 0, duration: 0.25 }, pos)
    .to(b, { opacity: 1, scale: 1.08, duration: 0.25 }, "<")
    .to(b, { scale: 1, duration: 0.2 });
}
function tap(tl: gsap.core.Timeline, el: Element[], pos?: string) {
  tl.fromTo(el, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(3)" }, pos).to(el, {
    opacity: 0,
    scale: 1.8,
    duration: 0.3,
  });
}

/** Aggiunge alla timeline l'animazione di costruzione di una scena. */
function build(tl: gsap.core.Timeline, scene: Element, i: number) {
  const q = gsap.utils.selector(scene);
  const pop = { opacity: 0, y: 30, scale: 0.97, duration: 0.6, ease: "power3.out" };
  if (i === 0) {
    before(tl, q('[data-a="pending"]'), q('[data-a="ok"]'));
    tl.from(q('[data-a="card"]'), pop)
      .from(q('[data-a="appt"], [data-a="live"]'), { opacity: 0, y: -8, stagger: 0.06, duration: 0.3 }, "-=0.2")
      .from(q('[data-a="msg"]'), { ...pop, y: 60 }, "+=0.15");
    tap(tl, q('[data-a="tap"]'), "+=0.15");
    swap(tl, q('[data-a="pending"]'), q('[data-a="ok"]'));
  } else if (i === 1) {
    before(tl, q('[data-a="pending"]'), q('[data-a="ok"]'));
    before(tl, q('[data-a="paid-pending"]'), q('[data-a="paid-ok"]'));
    tl.from(q('[data-a="card"]'), pop)
      .from(q('[data-a="line"]'), { opacity: 0, x: -12, stagger: 0.12, duration: 0.3 }, "-=0.2")
      .from(q('[data-a="btns"]'), { opacity: 0, y: 6, duration: 0.3 });
    tap(tl, q('[data-a="tap"]'), "+=0.1");
    swap(tl, q('[data-a="pending"]'), q('[data-a="ok"]'));
    tl.from(q('[data-a="pay"]'), pop, "+=0.1").from(q('[data-a="payrow"]'), { opacity: 0, y: 8, stagger: 0.1, duration: 0.3 }, "-=0.2");
    swap(tl, q('[data-a="paid-pending"]'), q('[data-a="paid-ok"]'), "+=0.2");
  } else if (i === 2) {
    before(tl, q('[data-a="pending"]'), q('[data-a="ok"]'));
    tl.from(q('[data-a="card"]'), pop)
      .from(q('[data-a="rec"]'), { ...pop, y: 60 }, "-=0.2")
      .from(q('[data-a="bar"]'), { scaleY: 0.1, stagger: 0.015, duration: 0.3 }, "-=0.3")
      .from(q('[data-a="raw"]'), { opacity: 0, duration: 0.4 })
      .from(q('[data-a="draft"]'), { opacity: 0, y: 16, duration: 0.4 }, "+=0.1")
      .from(q('[data-a="ai"]'), { scale: 0, duration: 0.3, ease: "back.out(3)" }, "-=0.1")
      .from(q('[data-a="line"]'), { opacity: 0, y: 6, stagger: 0.15, duration: 0.3 });
    swap(tl, q('[data-a="pending"]'), q('[data-a="ok"]'), "+=0.2");
  } else {
    const keys = ["c", "f", "t"];
    keys.forEach((k) => before(tl, q(`[data-a="p-${k}"]`), q(`[data-a="o-${k}"]`)));
    tl.from(q('[data-a="card"]'), pop)
      .from(q('[data-a="task"]'), { opacity: 0, x: -12, stagger: 0.1, duration: 0.3 }, "-=0.2")
      .from(q('[data-a="phone"]'), { ...pop, y: 60 }, "+=0.1")
      .from(q('[data-a="otp"]'), { opacity: 0, y: -6, stagger: 0.08, duration: 0.2 });
    tap(tl, q('[data-a="tap"]'), "+=0.1");
    keys.forEach((k, i) => swap(tl, q(`[data-a="p-${k}"]`), q(`[data-a="o-${k}"]`), i === 0 ? undefined : "+=0.15"));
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
            end: "+=3500",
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
                className="relative min-w-0 rounded-[28px] bg-[radial-gradient(80%_80%_at_70%_20%,#f4f4d6,#f1f2f6)] p-4 sm:aspect-[4/3] sm:p-7 lg:col-span-3"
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
