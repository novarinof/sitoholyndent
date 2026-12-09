"use client";

/** Schermate dei video sulla parte medica: cartella parodontale, dati medici e anamnesi, ricette (dati di esempio). */
import { Btn, Card, Pill } from "../screens/Screens";
import Typed from "./Typed";
import { Patient, UPPER, LOWER } from "./screens-daily";
import { Chips, Field, Later, Modal, Toggle, type P } from "./screens-setup";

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

/* ---------------- Dati medici e anamnesi ---------------- */

function MedicaScreen({ s }: P) {
  if (s >= 6) {
    const done = s >= 8;
    return (
      <Patient
        tab="Documenti"
        alerts={false}
        medical={<MedStrip filled />}
        overlay={
          s === 7 ? (
            <Modal title="Anamnesi · questionario adulto" w={360}>
              <div className="text-black/50">Compilata insieme al paziente · Mario Rossi</div>
              {[
                ["Ha malattie del cuore o pressione alta?", "No"],
                ["Assume anticoagulanti?", "No"],
                ["Ha allergie a farmaci o materiali?", "Sì: penicillina, lattice"],
                ["È diabetico?", "No"],
                ["Fuma?", "Sì, meno di 10 al giorno"],
              ].map(([q, a], i) => (
                <div key={q} className="flex items-center justify-between gap-3 border-b border-black/5 pb-1.5">
                  <span className="text-black/60">{q}</span>
                  <b className="shrink-0">
                    <Typed text={a} delay={500 + i * 700} speed={30} />
                  </b>
                </div>
              ))}
              <div className="flex justify-end gap-1.5">
                <Btn>Annulla</Btn>
                <Btn primary>Salva anamnesi</Btn>
              </div>
            </Modal>
          ) : null
        }
      >
        <div className="mb-2 flex gap-1 rounded-lg bg-white p-1 text-[9px] ring-1 ring-black/10">
          <span className="flex-1 rounded-md bg-[#eef0ff] py-1 text-center font-semibold text-[#4e40d3]">Anamnesi</span>
          <span className="flex-1 py-1 text-center text-black/50">Modulistica</span>
        </div>
        {done ? (
          <Card className="academy-fade p-3 text-[10px]" t="result">
            <div className="flex items-center justify-between">
              <b className="text-[11px]">Anamnesi adulto</b>
              <Pill tone="green">Compilata oggi</Pill>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
              {[
                ["Cuore / pressione", "No"],
                ["Anticoagulanti", "No"],
                ["Allergie", "Penicillina, lattice"],
                ["Diabete", "No"],
                ["Fumo", "Meno di 10 al giorno"],
                ["Gravidanza", "—"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-black/5 py-1">
                  <span className="text-black/50">{k}</span>
                  <b>{v}</b>
                </div>
              ))}
            </div>
            <div className="mt-2 text-[9px] text-black/45">Holyndent ti ricorda quando è il momento di aggiornarla.</div>
          </Card>
        ) : (
          <Card className="p-3 text-[10px]">
            <div className="text-[11px] font-bold">Invia questionario al paziente</div>
            <div className="mt-2 text-[8px] font-semibold uppercase tracking-wide text-black/45">Invia link al paziente</div>
            <div className="mt-1">
              <Chips items={["Adulto", "Pediatrico", "Urgenze"]} />
            </div>
            <div className="mt-2 text-[8px] font-semibold uppercase tracking-wide text-black/45">Compila insieme al paziente</div>
            <div className="mt-1 flex gap-1">
              {["Adulto", "Pediatrico", "Urgenze"].map((x) => (
                <span key={x} data-t={x === "Adulto" ? "compila" : undefined} className="rounded-md border border-black/10 px-2 py-1 text-[9px] font-semibold text-[#4e40d3]">
                  {x}
                </span>
              ))}
            </div>
          </Card>
        )}
      </Patient>
    );
  }

  const filled = s >= 5;
  const editing = s >= 1 && s <= 4;
  return (
    <Patient tab="Anagrafica" alerts={false} medical={editing ? null : <MedStrip filled={filled} t={filled ? "strip" : undefined} />}>
      {editing && (
        <Card className="academy-fade -mt-1 mb-2 p-3 text-[10px]">
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5" data-t="asa">
              <div className="text-[9px] font-semibold text-black/55">Classe ASA</div>
              <span className="flex h-7 items-center justify-between rounded-md border border-black/15 px-2">
                {s === 1 ? <Typed text="ASA II · malattia sistemica lieve" delay={1100} speed={25} /> : "ASA II · malattia sistemica lieve"}
                <span className="text-black/40">▾</span>
              </span>
              <Field label="Nota (facoltativa)" value={s >= 2 ? "Ipertensione controllata" : undefined} typed={s === 1} delay={2400} placeholder="—" />
            </div>
            <div className="space-y-1.5" data-t="allergie">
              <div className="text-[9px] font-semibold text-black/55">Allergie</div>
              <div className="flex min-h-[28px] flex-wrap items-center gap-1 rounded-md border border-black/15 px-2 py-1">
                {s >= 2 ? (
                  <span className="rounded-full bg-red-50 px-1.5 py-0.5 text-[9px] font-semibold text-red-600">{s === 2 ? <Typed text="Penicillina" delay={900} /> : "Penicillina"}</span>
                ) : (
                  <span className="text-black/35">● Nessuna allergia nota</span>
                )}
              </div>
            </div>
            <div className="space-y-1.5" data-t="nonusare">
              <div className="text-[9px] font-semibold text-black/55">Da non usare</div>
              <div className="min-h-[46px] rounded-md border border-black/15 px-2 py-1">
                {s >= 3 ? s === 3 ? <Typed text="Lattice" delay={900} /> : "Lattice" : <span className="text-black/30">Separati da punto e virgola</span>}
              </div>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-3 border-t border-black/5 pt-2" data-t="rischio">
            <span className="text-[9px] font-semibold text-black/55">RISCHIO ORALE</span>
            <span>
              Carie: <b>{s >= 3 ? "Medio" : "—"}</b>
            </span>
            <span>
              Paro: <b>{s >= 3 ? "Alto" : "—"}</b>
            </span>
            <span className="ml-auto flex items-center gap-1.5" data-t="profilassi">
              {s === 4 ? <Later before={<Toggle on={false} />}><Toggle on /></Later> : <Toggle on={false} />}
              Richiede profilassi
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-black/5 pt-2 text-[9px] text-black/45">
            Classe ASA e farmaci da non usare li indica l&apos;odontoiatra
            <span className="flex gap-1.5">
              <Btn>Annulla</Btn>
              <Btn primary t="save">
                Salva
              </Btn>
            </span>
          </div>
        </Card>
      )}
      <div className="grid grid-cols-2 gap-2 text-[10px]">
        <Card className="p-3">
          <div className="text-[11px] font-bold">Dati anagrafici</div>
          {[
            ["Data di nascita", "01/01/1980"],
            ["Codice fiscale", "RSSMRA80A01F205X"],
          ].map(([k, v]) => (
            <div key={k} className="mt-1.5 flex justify-between">
              <span className="text-black/45">{k}</span>
              <span className="font-semibold">{v}</span>
            </div>
          ))}
        </Card>
        <Card className="p-3" t={s === 5 ? undefined : "docs"}>
          <div className="text-[11px] font-bold">Ultima visita</div>
          <div className="mt-1.5 text-black/50">12/06/2026 · Igiene professionale</div>
        </Card>
      </div>
    </Patient>
  );
}

/* ---------------- Ricette e certificati ---------------- */

function RicetteScreen({ s }: P) {
  const head = (
    <div className="mt-2 flex items-center justify-between rounded-lg border border-black/10 bg-white px-3 py-1.5 text-[10px]">
      <b>Ricette e certificati</b>
      <Btn t="new">+ Nuovo documento</Btn>
    </div>
  );
  const modal =
    s >= 1 && s <= 4 ? (
      <Modal title="Nuovo documento" w={400}>
        <div data-t="tipo">
          <Chips items={["Ricetta", "Attestato di presenza", "Certificato"]} sel="Ricetta" />
        </div>
        <Field label="Iscrizione all'albo (per ricette e certificati)" value="Albo degli Odontoiatri di Milano n. 1234" />
        <div data-t="farmaco" className="rounded-lg border border-black/10 p-2">
          <div className="flex items-center justify-between text-[9px] font-semibold text-black/55">
            Farmaci <span className="text-[#4e40d3]">+ Aggiungi farmaco</span>
          </div>
          {s >= 2 ? (
            <div className="mt-1.5">
              <b>{s === 2 ? <Typed text="Paracetamolo 1000 mg compresse" delay={900} speed={30} /> : "Paracetamolo 1000 mg compresse"}</b>
              <div className="text-black/55">{s === 2 ? <Typed text="1 compressa al bisogno, massimo 3 al giorno" delay={2200} speed={25} /> : "1 compressa al bisogno, massimo 3 al giorno"}</div>
            </div>
          ) : (
            <div className="mt-1.5 text-black/30">Nessun farmaco</div>
          )}
        </div>
        <Field label="Note (facoltative)" value={s >= 3 ? "Dopo l'estrazione del 38" : undefined} typed={s === 3} delay={600} placeholder="—" />
        <Field label="Ricetta bianca elettronica: codice NRBE (facoltativo)" value={s >= 3 ? "NRBE 1234 5678 90" : undefined} typed={s === 3} delay={1600} placeholder="dal portale del Sistema TS" t="nrbe" />
        <div className="flex justify-end gap-1.5 pt-1">
          <Btn>Annulla</Btn>
          <Btn primary t="emit">
            Emetti e stampa
          </Btn>
        </div>
      </Modal>
    ) : null;
  return (
    <Patient tab="Documenti" alerts={false} medical={<><MedStrip filled />{head}</>} overlay={modal}>
      <Card className="p-3 text-[10px]" t="list">
        <div className="text-[11px] font-bold">Documenti emessi</div>
        {[
          ...(s >= 5 ? [["Ricetta · Paracetamolo 1000 mg", "06/12/2026 · oggi", true]] : []),
          ["Attestato di presenza", "12/06/2026", false],
          ["Certificato", "03/02/2026", false],
        ].map(([t, d, isNew]) => (
          <div key={t as string} className={`mt-2 flex items-center justify-between border-t border-black/5 pt-2 ${isNew ? "academy-fade font-semibold" : ""}`}>
            <span>{t}</span>
            <span className="flex items-center gap-2 text-black/45">
              {d}
              <Pill tone="gray">PDF</Pill>
            </span>
          </div>
        ))}
      </Card>
    </Patient>
  );
}

export { ParoScreen, MedicaScreen, RicetteScreen };
