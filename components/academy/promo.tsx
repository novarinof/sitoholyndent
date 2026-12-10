"use client";

/**
 * Video "Perché Holyndent" in motion graphics: scene a tutto schermo (760x475) con testo
 * animato, piccole interfacce e numeri. Ogni scena riparte quando cambia lo stato "s".
 */
import { useEffect, useState } from "react";
import Typed from "./Typed";
export type P = { s: number };

/** Mostra il contenuto dopo un attimo: è il risultato di un clic fatto nello stesso passo. */
export function Later({ children, delay = 1450, before = null }: { children: React.ReactNode; delay?: number; before?: React.ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOn(true);
    const id = setTimeout(() => setOn(true), delay);
    return () => clearTimeout(id);
  }, [delay]);
  return <>{on ? children : before}</>;
}

const d = (s: number) => ({ animationDelay: `${s}s` });

function Scene({ children, dark = false, lime = false }: { children: React.ReactNode; dark?: boolean; lime?: boolean }) {
  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-14 text-center font-sans ${
        lime ? "bg-[#dddc00] text-[#0a0a0a]" : dark ? "bg-[#121828] text-white" : "bg-[#f8f8f8] text-[#0a0a0a]"
      }`}
    >
      {children}
    </div>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`pm-up font-mono text-[11px] uppercase tracking-[0.2em] ${light ? "text-[#dddc00]" : "text-black/50"}`} style={d(0.1)}>
      {children}
    </p>
  );
}

function Big({ children, delay = 0.25, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <h3 className={`pm-up mt-3 text-[40px] font-bold leading-[1.05] tracking-[-0.03em] ${className}`} style={d(delay)}>
      {children}
    </h3>
  );
}

function Count({ to, ms = 1400, delay = 600, suffix = "" }: { to: number; ms?: number; delay?: number; suffix?: string }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setV(to);
    let raf = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - start) / ms));
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, ms, delay]);
  return (
    <span className="tabular-nums">
      {String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
      {suffix}
    </span>
  );
}

function Mark() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/mark.svg" alt="" className="pm-pop h-14 w-14 rounded-2xl bg-white p-2 shadow-xl" style={d(0.1)} />;
}

function EndCard({ line }: { line: React.ReactNode }) {
  return (
    <Scene dark>
      <Mark />
      <Big delay={0.35} className="max-w-[560px]">
        {line}
      </Big>
      <span className="pm-up mt-6 rounded-full bg-[#dddc00] px-6 py-3 text-[14px] font-semibold text-[#0a0a0a]" style={d(0.8)}>
        Richiedi una demo →
      </span>
    </Scene>
  );
}

function Pill({ children, tone = "green", delay = 0 }: { children: React.ReactNode; tone?: "green" | "amber"; delay?: number }) {
  return (
    <span className={`pm-pop inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${tone === "green" ? "bg-[#e8f7ee] text-[#16a34a]" : "bg-amber-100 text-amber-700"}`} style={d(delay)}>
      {children}
    </span>
  );
}

/* ---------------- 1. Dalla carta al digitale ---------------- */

export function PromoCarta({ s }: P) {
  const k = `c${s}`;
  if (s === 0)
    return (
      <Scene key={k}>
        {[
          ["-left-6 top-10 -rotate-12", 0.1],
          ["right-10 top-16 rotate-6", 0.3],
          ["bottom-10 left-20 rotate-3", 0.5],
          ["-right-4 bottom-14 -rotate-6", 0.7],
        ].map(([c, t]) => (
          <div key={c as string} className={`pm-float absolute h-28 w-24 rounded-md border border-black/10 bg-white p-2 shadow-lg ${c}`} style={d(t as number)}>
            {Array.from({ length: 7 }, (_, i) => (
              <div key={i} className="mt-1.5 h-1 rounded bg-black/10" style={{ width: `${55 + ((i * 17) % 40)}%` }} />
            ))}
          </div>
        ))}
        <Eyebrow>Perché passare a un gestionale</Eyebrow>
        <Big>
          Ancora tutto
          <br />
          su carta?
        </Big>
        <p className="pm-up mt-4 max-w-[420px] text-[15px] text-black/60" style={d(0.7)}>
          Non sei l&apos;unico. Vediamo cosa cambia, davvero, dal primo giorno.
        </p>
      </Scene>
    );
  if (s === 1)
    return (
      <Scene key={k}>
        <Eyebrow>Oggi</Eyebrow>
        <div className="mt-5 w-[460px] space-y-2.5 text-left">
          {["Cercare una cartella nell'archivio", "Ricordarsi chi deve tornare per l'igiene", "Telefonare per confermare ogni appuntamento", "Ricopiare preventivi e fatture a mano"].map((x, i) => (
            <div key={x} className="pm-up relative rounded-xl bg-white px-4 py-3 text-[15px] font-semibold shadow-sm" style={d(0.2 + i * 0.35)}>
              {x}
              <span className="pm-strike absolute left-3 right-3 top-1/2 h-[2px] origin-left bg-[#ef4444]" style={d(2 + i * 0.3)} />
            </div>
          ))}
        </div>
      </Scene>
    );
  if (s === 2)
    return (
      <Scene key={k} dark>
        <Eyebrow light>Con Holyndent</Eyebrow>
        <Big className="max-w-[520px]">L&apos;agenda è di tutti, ed è sempre aggiornata.</Big>
        <div className="mt-6 flex gap-4">
          {[
            ["Computer", "w-[230px] h-[120px]"],
            ["Tablet", "w-[120px] h-[120px]"],
            ["Telefono", "w-[64px] h-[120px]"],
          ].map(([n, sz], i) => (
            <div key={n} className="pm-up flex flex-col items-center gap-1.5" style={d(0.5 + i * 0.25)}>
              <div className={`${sz} overflow-hidden rounded-lg border-[3px] border-white/80 bg-white p-1.5`}>
                {Array.from({ length: 5 }, (_, j) => (
                  <div
                    key={j}
                    className="pm-pop mb-1 h-[16px] rounded-[3px] border-l-[3px] bg-[#eceef3]"
                    style={{ ...d(1 + j * 0.15 + i * 0.1), borderColor: ["#8b5cf6", "#f97316", "#14b8a6", "#3b82f6", "#ec4899"][j], width: `${70 + ((j * 13) % 30)}%` }}
                  />
                ))}
              </div>
              <span className="text-[10px] text-white/60">{n}</span>
            </div>
          ))}
        </div>
      </Scene>
    );
  if (s === 3)
    return (
      <Scene key={k}>
        <Eyebrow>Trovare un paziente</Eyebrow>
        <div className="pm-up mt-5 flex w-[420px] items-center gap-3 rounded-full border border-black/15 bg-white px-5 py-3 text-left text-[16px] shadow-sm" style={d(0.2)}>
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-black/40" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3" />
          </svg>
          <Typed text="Rossi Mario" delay={700} speed={70} />
        </div>
        <Later delay={2000}>
          <div className="pm-pop mt-4 w-[420px] rounded-2xl bg-white p-4 text-left shadow-xl">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#eef0ff] text-[13px] font-bold text-[#4e40d3]">MR</span>
              <div>
                <div className="text-[15px] font-bold">Mario Rossi</div>
                <div className="text-[11px] text-black/45">Ultima visita: 12 giugno · Igiene</div>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-semibold">
              <span className="rounded-full bg-red-50 px-2 py-0.5 text-red-600">Allergia: penicillina</span>
              <span className="rounded-full bg-[#f1f2f5] px-2 py-0.5 text-black/55">Odontogramma</span>
              <span className="rounded-full bg-[#f1f2f5] px-2 py-0.5 text-black/55">2 preventivi</span>
              <span className="rounded-full bg-[#f1f2f5] px-2 py-0.5 text-black/55">Consensi firmati</span>
            </div>
          </div>
        </Later>
        <p className="pm-up mt-5 font-mono text-[12px] text-black/50" style={d(2.6)}>
          2 secondi, non 10 minuti in archivio.
        </p>
      </Scene>
    );
  if (s === 4)
    return (
      <Scene key={k} lime>
        <Eyebrow>Richiami</Eyebrow>
        <Big className="max-w-[540px]">Nessun paziente dimenticato.</Big>
        <div className="mt-6 flex items-end gap-3">
          {["Giulia", "Paolo", "Elena", "Luca"].map((n, i) => (
            <div key={n} className="pm-up w-[120px] rounded-xl bg-white p-2.5 text-left text-[10px] shadow-md" style={d(0.6 + i * 0.3)}>
              <div className="font-semibold">Ciao {n}, è ora del controllo dei denti</div>
              <div className="mt-1.5 flex justify-end">
                <Pill delay={1.6 + i * 0.3}>Prenotato ✓</Pill>
              </div>
            </div>
          ))}
        </div>
      </Scene>
    );
  if (s === 5)
    return (
      <Scene key={k}>
        <Eyebrow>E non sei da solo</Eyebrow>
        <div className="mt-6 grid w-[600px] grid-cols-3 gap-3 text-left">
          {[
            ["01", "Persone vere", "che rispondono e ascoltano, quando hai un dubbio."],
            ["02", "Academy", "un video breve per ogni funzione, da guardare quando vuoi."],
            ["03", "Un'app sola", "agenda, pazienti, preventivi, fatture e richiami."],
          ].map(([n, t, x], i) => (
            <div key={n} className="pm-up rounded-2xl bg-white p-4 shadow-sm" style={d(0.3 + i * 0.3)}>
              <div className="font-mono text-[11px] text-black/40">{n}</div>
              <div className="mt-2 text-[16px] font-bold">{t}</div>
              <div className="mt-1 text-[12px] leading-snug text-black/55">{x}</div>
            </div>
          ))}
        </div>
      </Scene>
    );
  return (
    <EndCard
      line={
        <>
          Meno carta.
          <br />
          <em>Più tempo per i pazienti.</em>
        </>
      }
    />
  );
}

/* ---------------- 2. La segreteria ---------------- */

export function PromoSegreteria({ s }: P) {
  const k = `g${s}`;
  if (s === 0)
    return (
      <Scene key={k} dark>
        <Eyebrow light>Il cuore dello studio</Eyebrow>
        <Big>Chi tiene in piedi lo studio?</Big>
        <Later delay={1700}>
          <p className="pm-pop mt-5 rounded-full bg-[#dddc00] px-6 py-2 text-[26px] font-bold text-[#0a0a0a]">La segreteria.</p>
        </Later>
      </Scene>
    );
  if (s === 1)
    return (
      <Scene key={k}>
        {["Conferme", "Spostamenti", "Disdette", "Pagamenti", "Richiami", "Fatture", "Consensi", "Chi c'è domani?"].map((x, i) => (
          <span
            key={x}
            className="pm-pop absolute rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold shadow-md"
            style={{ ...d(0.2 + i * 0.25), left: `${[8, 64, 14, 70, 36, 4, 58, 30][i]}%`, top: `${[12, 10, 70, 66, 6, 40, 38, 80][i]}%` }}
          >
            {x}
          </span>
        ))}
        <Big delay={0.1} className="relative z-10 max-w-[440px] rounded-3xl bg-[#f8f8f8]/90 px-4 py-2">
          Una giornata attaccata al telefono.
        </Big>
      </Scene>
    );
  if (s === 2) {
    const rows = ["09:00 Luca Barbieri", "09:30 Anna Mariani", "10:30 Laura Bianco", "11:00 Marco Bianchi", "11:45 Paolo Lombardi"];
    return (
      <Scene key={k}>
        <Eyebrow>Conferme automatiche</Eyebrow>
        <Big className="max-w-[540px]">I pazienti confermano da soli.</Big>
        <div className="mt-5 w-[380px] space-y-1.5 text-left">
          {rows.map((r, i) => (
            <div key={r} className="pm-up flex items-center justify-between rounded-lg bg-white px-3 py-2 text-[12px] font-semibold shadow-sm" style={d(0.5 + i * 0.12)}>
              {r}
              <Later delay={1500 + i * 450} before={<Pill tone="amber">Da confermare</Pill>}>
                <Pill>Confermato ✓</Pill>
              </Later>
            </div>
          ))}
        </div>
      </Scene>
    );
  }
  if (s === 3)
    return (
      <Scene key={k} dark>
        <Eyebrow light>Incassi</Eyebrow>
        <Big className="max-w-[560px]">Chi deve pagare? Lo sai al primo sguardo.</Big>
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            ["Da incassare", 6820, " €"],
            ["Pazienti in ritardo", 14, ""],
            ["Incassato oggi", 1240, " €"],
          ].map(([l, v, u], i) => (
            <div key={l as string} className="pm-up w-[160px] rounded-2xl bg-white/10 p-4 text-left" style={d(0.5 + i * 0.25)}>
              <div className="text-[11px] text-white/60">{l}</div>
              <div className="mt-1 text-[26px] font-bold">
                <Count to={v as number} delay={700 + i * 250} suffix={u as string} />
              </div>
            </div>
          ))}
        </div>
      </Scene>
    );
  if (s === 4)
    return (
      <Scene key={k}>
        <Eyebrow>Fatture</Eyebrow>
        <Big className="max-w-[560px]">Incasso, fattura e Sistema TS in un passaggio.</Big>
        <div className="mt-6 flex items-center gap-3 text-[13px] font-semibold">
          {["Incasso", "Fattura", "Sistema TS"].map((x, i) => (
            <div key={x} className="flex items-center gap-3">
              <span className="pm-pop flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-md" style={d(0.6 + i * 0.5)}>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#16a34a] text-[10px] text-white">✓</span>
                {x}
              </span>
              {i < 2 && (
                <span className="pm-up text-black/30" style={d(0.85 + i * 0.5)}>
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </Scene>
    );
  if (s === 5)
    return (
      <Scene key={k} lime>
        <Eyebrow>Consensi</Eyebrow>
        <Big className="max-w-[560px]">Firmati sul telefono del paziente. Zero fotocopie.</Big>
        <div className="pm-up mt-6 w-[200px] rounded-[22px] border-[5px] border-[#121828] bg-white p-3 text-left text-[11px]" style={d(0.6)}>
          <div className="font-bold">Firma del consenso</div>
          <div className="mt-2 rounded border border-black/15 py-1.5 text-center font-mono text-[15px] tracking-[0.3em]">
            <Typed text="482913" delay={1200} speed={110} />
          </div>
          <Later delay={2300} before={<div className="mt-2 rounded bg-[#4e40d3] py-1 text-center font-semibold text-white">Firma</div>}>
            <div className="pm-pop mt-2 rounded bg-[#16a34a] py-1 text-center font-semibold text-white">Firmato ✓</div>
          </Later>
        </div>
      </Scene>
    );
  return (
    <EndCard
      line={
        <>
          Meno telefono.
          <br />
          <em>Più sorrisi in sala d&apos;attesa.</em>
        </>
      }
    />
  );
}

/* ---------------- 3. Il tempo risparmiato ---------------- */

function Calc({ a, b, res, unit, label }: { a: string; b: string; res: number; unit: string; label: string }) {
  return (
    <>
      <Eyebrow>{label}</Eyebrow>
      <div className="mt-5 flex items-center gap-3 text-[22px] font-bold">
        <span className="pm-up rounded-2xl bg-white px-4 py-3 shadow-sm" style={d(0.3)}>
          {a}
        </span>
        <span className="pm-up text-black/30" style={d(0.6)}>
          ×
        </span>
        <span className="pm-up rounded-2xl bg-white px-4 py-3 shadow-sm" style={d(0.8)}>
          {b}
        </span>
      </div>
      <div className="pm-up mt-6 text-[64px] font-bold leading-none tracking-[-0.04em]" style={d(1.2)}>
        <Count to={res} delay={1300} />
        <span className="ml-2 text-[24px] tracking-normal">{unit}</span>
      </div>
    </>
  );
}

export function PromoTempo({ s }: P) {
  const k = `t${s}`;
  if (s === 0)
    return (
      <Scene key={k} dark>
        <div className="pm-spin absolute -right-16 -top-16 h-64 w-64 rounded-full border-[18px] border-white/5 border-t-[#dddc00]/60" />
        <Eyebrow light>Facciamo due conti</Eyebrow>
        <Big className="max-w-[560px]">Quanto tempo perdi in cose che può fare un gestionale?</Big>
      </Scene>
    );
  if (s === 1)
    return (
      <Scene key={k}>
        <Calc label="Telefonate per confermare" a="25 appuntamenti al giorno" b="2 minuti" res={50} unit="minuti al giorno" />
      </Scene>
    );
  if (s === 2)
    return (
      <Scene key={k}>
        <Calc label="Richiami fatti a mano" a="20 richiami a settimana" b="3 minuti" res={60} unit="minuti a settimana" />
      </Scene>
    );
  if (s === 3)
    return (
      <Scene key={k}>
        <Calc label="Cercare cartelle e documenti" a="15 ricerche al giorno" b="1 minuto" res={15} unit="minuti al giorno" />
      </Scene>
    );
  if (s === 4)
    return (
      <Scene key={k} lime>
        <Eyebrow>Nel nostro esempio, ogni settimana</Eyebrow>
        <div className="pm-up mt-4 text-[96px] font-bold leading-none tracking-[-0.05em]" style={d(0.3)}>
          <Count to={6} delay={400} ms={900} />
          <span className="text-[40px] tracking-normal"> ore</span> <Count to={25} delay={900} ms={900} />
          <span className="text-[40px] tracking-normal"> min</span>
        </div>
        <p className="pm-up mt-5 max-w-[460px] text-[16px] font-semibold" style={d(1.6)}>
          Quasi una giornata di lavoro, tutte le settimane.
        </p>
      </Scene>
    );
  if (s === 5)
    return (
      <Scene key={k}>
        <Eyebrow>E adesso, i tuoi numeri</Eyebrow>
        <Big className="max-w-[560px]">Ogni studio è diverso. Facciamo il conto insieme.</Big>
        <p className="pm-up mt-4 max-w-[440px] text-[13px] text-black/55" style={d(0.8)}>
          I numeri del video sono un esempio. In demo li rifacciamo con quelli del tuo studio.
        </p>
      </Scene>
    );
  return (
    <EndCard
      line={
        <>
          Il tempo che risparmi
          <br />
          <em>è tempo per i pazienti.</em>
        </>
      }
    />
  );
}
