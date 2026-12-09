"use client";

/** Schermate del video sulla cartella parodontale (dati di esempio). */
import { Btn, Card, Pill } from "../screens/Screens";
import { Patient, UPPER, LOWER } from "./screens-daily";
import { type P } from "./screens-setup";

const CLIN_TABS = ["Odontogramma", "Piano", "Diario", "Cartelle", "Impianti", "Imaging", "Laboratorio"];

function ClinTabs({ active }: { active: string }) {
  return (
    <div className="flex gap-1 rounded-lg bg-white p-1 text-[9px] ring-1 ring-black/10">
      {CLIN_TABS.map((x) => (
        <span key={x} data-t={`clin-${x}`} className={`flex-1 rounded-md py-1 text-center ${x === active ? "bg-[#eef0ff] font-semibold text-[#4e40d3]" : "text-black/50"}`}>
          {x}
        </span>
      ))}
    </div>
  );
}

/** Striscia con i dati medici sotto l'intestazione del paziente (come nell'app). */
function MedStrip({ filled, t }: { filled: boolean; t?: string }) {
  return (
    <div data-t={t} className="mt-2 overflow-hidden rounded-lg border border-black/10 bg-white text-[9px]">
      {!filled && <div className="bg-amber-50 px-3 py-1.5 text-amber-800">⚠ Anamnesi non compilata. Si può inviare al paziente dalla scheda Anamnesi.</div>}
      <div className="flex flex-wrap items-center gap-1.5 px-3 py-1.5">
        {filled ? (
          <>
            <Pill tone="red">Allergia: penicillina</Pill>
            <Pill tone="amber">ASA II</Pill>
            <Pill tone="red">Da non usare: lattice</Pill>
            <Pill tone="gray">Rischio carie: medio · paro: alto</Pill>
            <Pill tone="red">Profilassi antibiotica richiesta</Pill>
          </>
        ) : (
          <>
            <span className="text-black/50">● Nessuna allergia nota</span>
            <span className="text-black/35">ASA non indicata</span>
            <span className="text-black/35">Nessun farmaco da non usare</span>
          </>
        )}
        <span data-t="edit-med" className="ml-auto font-semibold text-[#4e40d3]">
          ✎ Inserisci ASA e farmaci
        </span>
      </div>
    </div>
  );
}

/* ---------------- Cartella parodontale ---------------- */

// Profondità di sondaggio di esempio (3 punti vestibolari per dente).
const DEPTH: Record<number, number[]> = {
  17: [3, 4, 5], 16: [5, 6, 4], 15: [3, 2, 3], 14: [2, 3, 2], 13: [2, 2, 3], 12: [2, 3, 2], 11: [2, 2, 2],
  21: [2, 2, 3], 22: [3, 2, 2], 23: [3, 3, 2], 24: [3, 4, 3], 25: [3, 3, 3], 26: [4, 5, 6], 27: [4, 4, 3],
  47: [4, 3, 3], 46: [5, 5, 4], 45: [3, 2, 3], 44: [2, 2, 2], 43: [2, 2, 2], 42: [3, 2, 2], 41: [2, 3, 2],
  31: [2, 2, 3], 32: [2, 2, 2], 33: [2, 3, 2], 34: [3, 3, 2], 35: [3, 3, 4], 36: [6, 5, 5], 37: [4, 4, 3],
};
const BLEED = new Set(["16-0", "16-1", "17-2", "26-1", "26-2", "46-0", "46-1", "36-0", "36-1", "24-1", "47-0"]);
const PLAQUE = new Set(["16-2", "26-0", "36-2", "46-2", "47-1", "15-0", "37-0"]);

function ParoRow({ teeth, from = 0, show, bop, mob, t }: { teeth: number[]; from?: number; show: boolean; bop: boolean; mob?: boolean; t?: string }) {
  return (
    <div data-t={t} className="flex justify-center gap-[2px]">
      {teeth.map((n, i) => {
        const v = DEPTH[n];
        return (
          <div key={n} className="w-[30px] text-center">
            <div className="text-[8px] font-bold text-black/50">{n}</div>
            {v ? (
              <>
                <div className="mt-0.5 flex justify-center gap-[1px]">
                  {v.map((d, k) => (
                    <span
                      key={k}
                      className={`w-[9px] rounded-[2px] text-[8px] font-semibold leading-[13px] ${show ? "academy-fade" : "opacity-0"} ${
                        d >= 5 ? "bg-red-100 text-red-600" : d === 4 ? "bg-amber-100 text-amber-700" : "bg-[#f4f5f8]"
                      }`}
                      style={show ? { animationDelay: `${0.6 + (i - from) * 0.12 + k * 0.03}s` } : undefined}
                    >
                      {d}
                    </span>
                  ))}
                </div>
                <div className="mt-[3px] flex justify-center gap-[3px]">
                  {[0, 1, 2].map((k) => {
                    const b = bop && BLEED.has(`${n}-${k}`);
                    const p = bop && PLAQUE.has(`${n}-${k}`);
                    return <span key={k} className={`h-[6px] w-[6px] rounded-full ${b ? "bg-red-500" : p ? "bg-amber-400" : "border border-black/15"}`} />;
                  })}
                </div>
                {mob && <div className="mt-[3px] text-[7px] font-bold text-[#4e40d3]">{n === 36 ? "M1 · F2" : n === 46 ? "M1" : n === 16 ? "F1" : ""}&nbsp;</div>}
              </>
            ) : (
              <div className="mt-0.5 text-[8px] text-black/25">—</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ParoScreen({ s }: P) {
  if (s <= 1)
    return (
      <Patient tab="Clinica" alerts={false} medical={<MedStrip filled />}>
        <ClinTabs active={s === 0 ? "Odontogramma" : "Cartelle"} />
        {s === 0 ? (
          <Card className="mt-2 grid h-[190px] place-items-center text-[10px] text-black/40">Odontogramma</Card>
        ) : (
          <>
            <div className="mt-2 flex items-center gap-1 text-[9px]">
              <span className="rounded-md bg-[#4e40d3] px-2 py-1 font-semibold text-white">Parodontale</span>
              <span className="rounded-md px-2 py-1 text-black/50">Igiene, endo, ATM, orto</span>
              <span className="ml-auto">
                <Btn primary t="new">
                  + Nuova rilevazione
                </Btn>
              </span>
            </div>
            <Card className="mt-2 grid h-[150px] place-items-center text-center text-[10px] text-black/45">
              <div>
                <b className="text-black/70">Nessuna cartella parodontale</b>
                <div>Crea la prima rilevazione per questo paziente</div>
              </div>
            </Card>
          </>
        )}
      </Patient>
    );

  if (s === 7)
    return (
      <Patient tab="Clinica" alerts={false} medical={<MedStrip filled />}>
        <ClinTabs active="Cartelle" />
        <Card className="mt-2 p-3 text-[10px]" t="compare">
          <div className="text-[11px] font-bold">Rilevazioni a confronto</div>
          <div className="mt-2 grid grid-cols-[1.2fr_1fr_1fr_1fr] border-b border-black/10 pb-1 text-[8px] font-semibold uppercase tracking-wide text-black/45">
            <span>Data</span>
            <span className="text-right">Sanguinamento</span>
            <span className="text-right">Placca</span>
            <span className="text-right">Tasche ≥ 4 mm</span>
          </div>
          {[
            ["06/12/2026 · oggi", "13%", "8%", "18", true],
            ["10/06/2026", "24%", "19%", "27", false],
            ["15/01/2026", "31%", "26%", "34", false],
          ].map(([d, b, p, t, now]) => (
            <div key={d as string} className={`grid grid-cols-[1.2fr_1fr_1fr_1fr] border-b border-black/5 py-2 ${now ? "font-bold" : ""}`}>
              <span>{d}</span>
              <span className="text-right">{b}</span>
              <span className="text-right">{p}</span>
              <span className="text-right">{t}</span>
            </div>
          ))}
          <div className="mt-2 rounded-md bg-[#e8f7ee] px-2.5 py-1.5 text-[#166534]">Rispetto a giugno: sanguinamento e tasche profonde in calo.</div>
        </Card>
      </Patient>
    );

  return (
    <Patient tab="Clinica" alerts={false} medical={<MedStrip filled />}>
      <Card className="space-y-1.5 p-2.5">
        <div className="flex items-center justify-between text-[10px]">
          <b>Nuova rilevazione · 06/12/2026</b>
          <span className="flex gap-2 text-[8px] text-black/50">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" /> Sanguinamento
            </span>
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Placca
            </span>
            <span>M = mobilità · F = forcazione</span>
          </span>
        </div>
        <div className="text-[8px] font-semibold uppercase tracking-wide text-black/40">Arcata superiore · vestibolare</div>
        <ParoRow teeth={UPPER} show={s >= 2} bop={s >= 3} mob={s >= 4} t="upper" />
        <div className="border-t border-dashed border-black/10 pt-1 text-[8px] font-semibold uppercase tracking-wide text-black/40">Arcata inferiore · vestibolare</div>
        <ParoRow teeth={LOWER} show={s >= 4} bop={s >= 4} mob={s >= 4} t="lower" />
      </Card>
      <div className="mt-2 flex items-stretch gap-2 text-[9px]">
        <span data-t="bop" className="flex items-center rounded-lg border border-black/10 bg-white px-2 font-semibold text-black/60">
          Clic sul punto: sanguinamento · doppio clic: placca
        </span>
        <div data-t="summary" className="flex flex-1 items-center justify-around rounded-lg border border-black/10 bg-white px-2 py-1.5">
          {[
            ["Sanguinamento", "13%"],
            ["Placca", "8%"],
            ["Tasche ≥ 4 mm", "18"],
            ["Tasche ≥ 6 mm", "3"],
          ].map(([k, v]) => (
            <span key={k} className="text-center">
              <b className={`block text-[11px] ${s === 5 ? "academy-fade" : ""}`}>{s >= 5 ? v : "—"}</b>
              <span className="text-black/50">{k}</span>
            </span>
          ))}
        </div>
        <span className="flex items-center">
          <Btn primary t="save">
            Salva
          </Btn>
        </span>
      </div>
    </Patient>
  );
}

export { ParoScreen };
