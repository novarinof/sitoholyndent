"use client";

/** Schermate dei video su agenda, pazienti e visite (dati di esempio). */
import { Icon } from "../AppUI";
import { Avatar, Btn, Card, Pill, Title } from "../screens/Screens";
import Typed from "./Typed";
import { Bubble, Chips, Field, Later, Modal, PAZ, Phone, Shell, type P } from "./screens-setup";

/* ---------------- Agenda condivisa ---------------- */

const DOCS = [
  { n: "Bianchi Laura", c: "#8b5cf6" },
  { n: "Neri Giovanni", c: "#f97316" },
  { n: "Ricci Marta", c: "#14b8a6" },
  { n: "Colombo Luca", c: "#3b82f6" },
];
const HOURS = ["09:00", "10:00", "11:00", "12:00", "13:00"];
type Appt = { col: number; start: number; len: number; t: string; sub: string; id?: string; status?: "wait" | "ok" };
const BASE: Appt[] = [
  { col: 0, start: 0, len: 0.5, t: "09:00 LUCA BARBIERI", sub: "controllo" },
  { col: 0, start: 2.75, len: 0.5, t: "11:45 PAOLO LOMBARDI", sub: "otturazione" },
  { col: 0, start: 3.5, len: 0.75, t: "12:30 CHIARA MARINO", sub: "igiene" },
  { col: 1, start: 0.5, len: 1, t: "09:30 ANNA MARIANI", sub: "prima visita" },
  { col: 1, start: 2, len: 0.5, t: "11:00 MARCO BIANCHI", sub: "controllo" },
  { col: 1, start: 3, len: 1, t: "12:00 SARA MARTINI", sub: "devitalizzazione" },
  { col: 2, start: 0.25, len: 0.5, t: "09:15 ELENA GALLO", sub: "sbiancamento" },
  { col: 2, start: 1.75, len: 1, t: "10:45 GIORGIO FONTANA", sub: "impianto" },
  { col: 3, start: 0.75, len: 0.75, t: "09:45 FRANCESCA RUSSO", sub: "ortodonzia" },
  { col: 3, start: 2.5, len: 0.5, t: "11:30 MATTEO GALLI", sub: "controllo" },
];

function Agenda({ extra = [], slot, overlay }: { extra?: Appt[]; slot?: { col: number; start: number; len: number }; overlay?: React.ReactNode }) {
  const appts = [...BASE, ...extra];
  return (
    <Shell active="Calendario" overlay={overlay}>
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 text-[10px]">
          <Btn>Oggi</Btn>
          <span className="text-[13px] font-bold">Venerdì 6 Dicembre</span>
          <span className="ml-auto" />
          <Btn primary>+ Nuovo</Btn>
          <span className="flex overflow-hidden rounded-md border border-black/10 bg-white">
            <span className="bg-[#f1f2f5] px-2 py-1 font-semibold">Giorno</span>
            <span className="px-2 py-1 text-black/50">Settimana</span>
            <span className="px-2 py-1 text-black/50">Mese</span>
          </span>
        </div>
        <Card className="mt-2.5 flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="flex border-b border-black/10 text-[9px]">
            <div className="w-10 shrink-0" />
            {DOCS.map((d) => (
              <div key={d.n} className="flex-1 border-l border-black/5 px-2 py-1.5">
                <div className="flex items-center gap-1 font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: d.c }} />
                  {d.n}
                </div>
                <div className="text-black/40">Dentista</div>
              </div>
            ))}
          </div>
          <div className="relative flex min-h-0 flex-1">
            <div className="relative w-10 shrink-0 text-[8px] text-black/40">
              {HOURS.map((h, i) => (
                <div key={h} className="absolute pl-1.5" style={{ top: `${i * 20}%` }}>
                  {h}
                </div>
              ))}
            </div>
            {DOCS.map((d, ci) => (
              <div key={d.n} className="relative flex-1 border-l border-black/5">
                {HOURS.map((h, i) => (
                  <div key={h} className="absolute inset-x-0 border-t border-black/5" style={{ top: `${i * 20}%` }} />
                ))}
                {slot && slot.col === ci && (
                  <div
                    data-t="slot"
                    className="absolute inset-x-1 grid place-items-center rounded-[5px] border border-dashed border-[#4e40d3]/50 bg-[#f6f5ff] text-[10px] font-bold text-[#4e40d3]"
                    style={{ top: `calc(${slot.start * 20}% + 2px)`, height: `calc(${slot.len * 20}% - 4px)` }}
                  >
                    +
                  </div>
                )}
                {appts
                  .filter((a) => a.col === ci)
                  .map((a) => (
                    <div
                      key={a.t}
                      data-t={a.id}
                      className={`absolute inset-x-1 overflow-hidden rounded-[5px] border-l-[3px] px-1.5 py-1 text-[8px] leading-tight ${a.id ? "academy-fade bg-[#eef0ff]" : "bg-[#eceef3]"}`}
                      style={{ top: `calc(${a.start * 20}% + 2px)`, height: `calc(${a.len * 20}% - 4px)`, borderColor: d.c }}
                    >
                      <div className="truncate font-bold">{a.t}</div>
                      <div className="flex items-center gap-1 truncate text-black/45">
                        {a.sub}
                        {a.status === "wait" && <span className="rounded-full bg-amber-100 px-1 text-[7px] font-semibold text-amber-700">Da confermare</span>}
                        {a.status === "ok" && <span className="rounded-full bg-[#e8f7ee] px-1 text-[7px] font-semibold text-[#16a34a]">Confermato ✓</span>}
                      </div>
                    </div>
                  ))}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Shell>
  );
}

/* ---------------- 5. Fissare un appuntamento ---------------- */

function AppuntamentoScreen({ s }: P) {
  const slot = { col: 2, start: 3, len: 0.5 };
  if (s === 0) return <Agenda slot={slot} />;
  if (s >= 4) {
    const status = s === 5 ? undefined : "wait";
    const mk = (st: "wait" | "ok"): Appt => ({ ...slot, t: "12:00 MARIO ROSSI", sub: "prima visita", id: "appt", status: st });
    if (s === 5)
      return (
        <Later delay={1400} before={<Agenda extra={[mk("wait")]} />}>
          <Agenda extra={[mk("ok")]} />
        </Later>
      );
    return <Agenda extra={[mk(status as "wait")]} />;
  }
  return (
    <Agenda
      slot={slot}
      overlay={
        <Modal title="Nuovo appuntamento" w={420}>
          <div className="relative">
            <Field label="Paziente *" value={s === 1 ? "Mario Ro" : "Mario Rossi"} typed={s === 1} t="field-paziente" />
            {s === 1 && (
              <Later delay={1500}>
                <div className="academy-fade absolute inset-x-0 top-[46px] z-10 rounded-md border border-black/10 bg-white p-1 shadow-lg">
                  <div className="flex items-center gap-2 rounded bg-[#eef0ff] px-2 py-1.5">
                    <Avatar n="Mario Rossi" />
                    <span>
                      <b>Mario Rossi</b>
                      <span className="block text-[8px] text-black/45">nato il 01/01/1980 · 333 *** 1122</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1.5 text-black/50">
                    <Avatar n="Maria Romano" /> Maria Romano
                  </div>
                </div>
              </Later>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Field label="Data *" value="ven 6 dic" />
            <Field label="Ora" value="12:00" />
            <Field label="Dentista" value="Ricci Marta" />
          </div>
          <div data-t="field-prestazione" className="space-y-2">
            <div>
              <div className="mb-1 text-[9px] font-semibold text-black/55">Durata</div>
              <Chips items={["15 min", "30 min", "45 min", "60 min", "90 min"]} sel={s >= 2 ? "30 min" : undefined} />
            </div>
            <div className="grid grid-cols-[2fr_1fr] gap-2">
              <Field label="Tipo di visita" value={s >= 2 ? "Prima visita" : undefined} placeholder="Scegli…" typed={s === 2} />
              <Field label="Poltrona" value={s >= 2 ? "Poltrona 2" : undefined} placeholder="Poltrona…" />
            </div>
            <Field label="Nota segreteria — cosa è pianificato" value={s >= 2 ? "Prima visita, dolore lato sinistro" : undefined} typed={s === 2} delay={2200} placeholder="Visibile a tutto lo staff" />
          </div>
          <div className="flex justify-end gap-1.5 pt-1">
            <Btn>Annulla</Btn>
            <Btn primary t="save">
              Crea appuntamento
            </Btn>
          </div>
        </Modal>
      }
    />
  );
}

/* ---------------- Scheda paziente condivisa ---------------- */

function PatientHead({ right }: { right?: React.ReactNode }) {
  return (
    <Card className="flex items-center gap-3 p-3">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-[#eef0ff] text-[12px] font-bold text-[#4e40d3]">MR</span>
      <div className="leading-tight">
        <div className="text-[15px] font-bold">MARIO ROSSI</div>
        <div className="mt-0.5 text-[9px] text-black/45">Nato il 01/01/1980 · +39 333 000 1122 · mario.rossi@email.it</div>
      </div>
      <div className="ml-auto flex items-center gap-1.5">{right ?? <Btn primary>Nuovo appuntamento</Btn>}</div>
    </Card>
  );
}

export function PatientTabs({ active }: { active: string }) {
  return (
    <div className="mt-2 grid grid-cols-5 gap-1 rounded-lg border border-black/10 bg-white p-1 text-center text-[9px]">
      {["Anagrafica", "Clinica", "Preventivi e fatture", "Documenti", "Relazione"].map((t) => (
        <span key={t} className={`rounded-md py-1 ${t === active ? "bg-[#4e40d3] font-semibold text-white" : "text-black/50"}`}>
          {t}
        </span>
      ))}
    </div>
  );
}

export function Patient({
  tab,
  children,
  overlay,
  alerts = true,
  head,
  medical,
}: {
  tab: string;
  children: React.ReactNode;
  overlay?: React.ReactNode;
  alerts?: boolean;
  head?: React.ReactNode;
  /** Riquadro con i dati medici al posto degli avvisi standard. */
  medical?: React.ReactNode;
}) {
  return (
    <Shell active="Pazienti" sub={PAZ} overlay={overlay}>
      <div className="text-[9px] text-black/45">← Pazienti</div>
      <div className="mt-1.5">{head ?? <PatientHead />}</div>
      {medical}
      {!medical && alerts && (
        <div data-t="alerts" className="mt-2 flex w-fit flex-wrap gap-1.5 text-[9px]">
          <Pill tone="red">Allergia: penicillina</Pill>
          <Pill tone="gray">ASA I</Pill>
          <Pill tone="gray">Nessun farmaco</Pill>
          <Pill tone="gray">Rischio carie: basso</Pill>
        </div>
      )}
      <PatientTabs active={tab} />
      <div className="mt-2">{children}</div>
    </Shell>
  );
}

/* ---------------- 6. Inserire un paziente ---------------- */

function PazienteScreen({ s }: P) {
  if (s === 5)
    return (
      <Patient tab="Anagrafica" alerts={false}>
        <div data-t="anamnesi" className="academy-fade flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[10px] text-amber-800">
          ⚠ Anamnesi da compilare
          <span className="ml-auto rounded-md bg-amber-600 px-2 py-1 text-[9px] font-semibold text-white">Invia link al paziente</span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2 text-[10px]">
          <Card className="p-3">
            <div className="text-[11px] font-bold">Dati anagrafici</div>
            {[
              ["Data di nascita", "01/01/1980"],
              ["Comune di nascita", "Milano (MI)"],
              ["Codice fiscale", "RSSMRA80A01F205X"],
              ["Come ci ha conosciuto", "Passaparola"],
            ].map(([k, v]) => (
              <div key={k} className="mt-1.5 flex justify-between">
                <span className="text-black/45">{k}</span>
                <span className="font-semibold">{v}</span>
              </div>
            ))}
          </Card>
          <Card className="p-3">
            <div className="text-[11px] font-bold">Consensi</div>
            <div className="mt-1.5 flex items-center justify-between">
              <span>Privacy e trattamento dati</span>
              <Pill tone="gray">Da firmare</Pill>
            </div>
            <div className="mt-1.5 flex items-center justify-between">
              <span>Questionario anamnesi</span>
              <Pill tone="gray">Da inviare</Pill>
            </div>
          </Card>
        </div>
      </Patient>
    );

  const people = [
    ["Giulia Russo", "12/03/1991", "Igiene · 7 mesi fa"],
    ["Paolo Marino", "28/09/1975", "Controllo · 2 mesi fa"],
    ["Elena Gallo", "05/11/1988", "Sbiancamento · 3 settimane fa"],
    ["Luca Barbieri", "17/02/1969", "Controllo · oggi"],
    ["Anna Mariani", "30/06/1994", "Prima visita · oggi"],
    ["Marco Bianchi", "09/08/1982", "Otturazione · 1 mese fa"],
    ["Chiara Marino", "21/04/2001", "Igiene · 5 mesi fa"],
  ];
  if (s >= 1)
    return (
      <Shell active="Pazienti" sub={PAZ}>
        <Title t="Nuovo paziente" s="Inserisci i dati del nuovo paziente" />
        <div className="mt-2 grid grid-cols-[1.3fr_1fr] gap-2 text-[10px]">
          <Card className="space-y-2 p-3">
            <div className="text-[11px] font-bold">Dati anagrafici</div>
            <div data-t="field-nome" className="grid grid-cols-2 gap-2">
              <Field label="Nome *" value="Mario" typed={s === 1} />
              <Field label="Cognome *" value="Rossi" typed={s === 1} delay={1400} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Data di nascita" value="01/01/1980" typed={s === 1} delay={2000} />
              <Field label="Sesso" value="M" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Comune di nascita" value="Milano" typed={s === 1} delay={2700} />
              <Field label="Provincia di nascita" value="MI" />
            </div>
            <Field label="Come ci hai conosciuto" value="Passaparola" typed={s === 1} delay={3300} />
            <Field label="Listino prezzi" value="Listino predefinito dello studio" />
          </Card>
          <div className="space-y-2">
            <Card className="p-3">
              <div className="flex items-center justify-between">
                <div className="text-[11px] font-bold">Dati fiscali</div>
                <span className="flex gap-1">
                  <Btn>Leggi tessera</Btn>
                  <Btn t="cf">Calcola CF</Btn>
                </span>
              </div>
              <Field
                className="mt-2"
                label="Codice fiscale"
                value={s >= 3 ? "RSSMRA80A01F205X" : undefined}
              />
              {s === 2 && (
                <Later delay={1500}>
                  <div className="academy-fade -mt-[29px] ml-2 h-6 font-semibold leading-6">RSSMRA80A01F205X</div>
                </Later>
              )}
            </Card>
            <Card className="space-y-2 p-3" t="field-telefono">
              <div className="text-[11px] font-bold">Contatti</div>
              <Field label="Telefono principale" value={s >= 3 ? "+39 333 000 1122" : undefined} typed={s === 3} delay={300} />
              <Field label="Email principale" value={s >= 3 ? "mario.rossi@email.it" : undefined} typed={s === 3} delay={1500} />
            </Card>
            <div className="flex justify-end gap-1.5">
              <Btn>Annulla</Btn>
              <Btn primary t="save">
                Crea paziente
              </Btn>
            </div>
          </div>
        </div>
      </Shell>
    );
  return (
    <Shell active="Pazienti" sub={PAZ}>
      <Title t="Pazienti" s="1.240 pazienti" right={<><Btn>Esporta</Btn><Btn primary t="new">+ Nuovo paziente</Btn></>} />
      <div className="mt-3 flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-2 text-[10px] text-black/40">
        <Icon d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3" className="h-3.5 w-3.5" />
        Cerca per nome, telefono, data di nascita o codice fiscale
      </div>
      <Card className="mt-2 overflow-hidden text-[10px]">
        <div className="grid grid-cols-[1.6fr_1fr_1.6fr] bg-[#f4f5f8] px-3 py-1.5 text-[8px] font-semibold uppercase tracking-wide text-black/50">
          <span>Paziente</span>
          <span>Nato il</span>
          <span>Ultima visita</span>
        </div>
        {people.map(([n, d, l]) => (
          <div key={n} className="grid grid-cols-[1.6fr_1fr_1.6fr] items-center border-t border-black/5 px-3 py-1.5">
            <span className="flex items-center gap-2 font-semibold">
              <Avatar n={n} />
              {n}
            </span>
            <span className="text-black/50">{d}</span>
            <span className="text-black/50">{l}</span>
          </div>
        ))}
      </Card>
    </Shell>
  );
}

/* ---------------- 7. Gestire una visita ---------------- */

const UPPER = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const LOWER = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

function Tooth({ n, state, sel }: { n: number; state?: "done" | "todo" | "missing"; sel?: boolean }) {
  const molar = [16, 17, 18, 26, 27, 28, 36, 37, 38, 46, 47, 48].includes(n);
  const fill = state === "done" ? "#4e40d3" : state === "todo" ? "#ef4444" : "transparent";
  return (
    <div data-t={`tooth-${n}`} className={`flex flex-col items-center gap-0.5 rounded-md px-0.5 py-1 ${sel ? "bg-[#eef0ff] ring-1 ring-[#4e40d3]" : ""}`}>
      <svg viewBox="0 0 20 26" className={`${molar ? "w-[22px]" : "w-[17px]"} h-[28px]`} aria-hidden>
        <path
          d={molar ? "M3 4c0-2 3-3 7-3s7 1 7 3v9c0 3-1 5-2 8-.5 2-2 2-2.5 0L11 16H9l-1.5 5c-.5 2-2 2-2.5 0-1-3-2-5-2-8z" : "M5 3c0-1.5 2.5-2 5-2s5 .5 5 2v10c0 3-1.5 7-3 11-.5 1.5-3.5 1.5-4 0-1.5-4-3-8-3-11z"}
          fill={state === "missing" ? "#f1f2f5" : "white"}
          stroke={state === "missing" ? "#d4d6dc" : "#9aa0ad"}
          strokeWidth="1"
        />
        {(state === "done" || state === "todo") && <circle cx="10" cy="6" r="3.2" fill={fill} />}
      </svg>
      <span className="text-[8px] font-semibold text-black/50">{n}</span>
    </div>
  );
}

function VisitaScreen({ s }: P) {
  const appt: Appt = { col: 0, start: 1.5, len: 1, t: "10:30 MARIO ROSSI", sub: "controllo", id: "appt", status: "ok" };
  if (s <= 1)
    return (
      <Agenda
        extra={[appt]}
        overlay={
          s === 1 ? (
            <div className="academy-fade absolute left-[220px] top-[150px] z-10 w-[230px] rounded-xl border border-black/10 bg-white p-3 text-[10px] shadow-2xl">
              <div className="flex items-center gap-2">
                <Avatar n="Mario Rossi" />
                <div>
                  <b>Mario Rossi</b>
                  <div className="text-[9px] text-black/45">10:30 – 11:30 · Controllo · Bianchi Laura</div>
                </div>
              </div>
              <div className="mt-2 flex gap-1.5">
                <span data-t="arrived" className="flex-1 rounded-md bg-[#16a34a] py-1.5 text-center text-[9px] font-semibold text-white">
                  Paziente arrivato
                </span>
                <span className="flex-1 rounded-md border border-black/10 py-1.5 text-center text-[9px] font-semibold">Apri scheda</span>
              </div>
            </div>
          ) : null
        }
      />
    );
  if (s === 2)
    return (
      <Patient tab="Anagrafica" head={<PatientHead right={<Pill tone="green">In studio dalle 10:28</Pill>} />}>
        <div className="grid grid-cols-2 gap-2 text-[10px]">
          <Card className="p-3">
            <div className="text-[11px] font-bold">Ultime visite</div>
            {[
              ["12/06/2026", "Igiene professionale"],
              ["03/02/2026", "Controllo"],
              ["18/11/2025", "Otturazione 24"],
            ].map(([d, p]) => (
              <div key={d} className="mt-1.5 flex justify-between">
                <span className="text-black/45">{d}</span>
                <span className="font-semibold">{p}</span>
              </div>
            ))}
          </Card>
          <Card className="p-3">
            <div className="text-[11px] font-bold">Piano di trattamento</div>
            <div className="mt-1.5 flex justify-between">
              <span>Otturazione 36</span>
              <Pill tone="amber">Da fare</Pill>
            </div>
            <div className="mt-1.5 flex justify-between">
              <span>Igiene professionale</span>
              <Pill tone="gray">fra 6 mesi</Pill>
            </div>
          </Card>
        </div>
      </Patient>
    );

  const done36 = s >= 5 || s === 4;
  return (
    <Patient
      tab="Clinica"
      head={<PatientHead right={<Btn primary t="close">Chiudi appuntamento</Btn>} />}
      overlay={
        s === 6 ? (
          <Later delay={1450}>
            <Modal title="Chiudi appuntamento" w={330}>
              <div className="grid grid-cols-3 gap-1.5 text-center text-[9px] font-semibold">
                <span className="rounded-md border border-[#16a34a] bg-[#e8f7ee] py-2 text-[#16a34a]">✓ Completato</span>
                <span className="rounded-md border border-black/10 py-2 text-black/50">Assente</span>
                <span className="rounded-md border border-black/10 py-2 text-black/50">Disdetto</span>
              </div>
              <div className="rounded-lg bg-[#f6f5ff] p-2.5">
                <b>Prossimo richiamo</b>
                <div className="mt-0.5 text-black/60">Igiene professionale · tra 6 mesi · promemoria automatico</div>
              </div>
              <div className="flex justify-end">
                <Btn primary>Conferma</Btn>
              </div>
            </Modal>
          </Later>
        ) : null
      }
    >
      <div className="grid grid-cols-[1fr_190px] gap-2">
        <Card className="p-3">
          <div className="flex items-center justify-between text-[11px] font-bold">
            Odontogramma
            <span className="flex gap-1 text-[8px] font-semibold">
              <Pill tone="indigo">Permanente</Pill>
              <Pill tone="gray">Mista</Pill>
              <Pill tone="gray">Decidua</Pill>
            </span>
          </div>
          <div className="mt-2 flex justify-center gap-[1px] border-b border-dashed border-black/10 pb-2">
            {UPPER.map((n) => (
              <Tooth key={n} n={n} state={n === 24 ? "done" : n === 18 ? "missing" : undefined} />
            ))}
          </div>
          <div className="mt-2 flex justify-center gap-[1px]">
            {LOWER.map((n) => (
              <Tooth key={n} n={n} sel={n === 36 && s >= 4} state={n === 36 ? (done36 && s >= 5 ? "done" : "todo") : n === 48 ? "missing" : undefined} />
            ))}
          </div>
          <div className="mt-2 flex gap-3 text-[8px] text-black/50">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#4e40d3]" /> Eseguito
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#ef4444]" /> Da fare
            </span>
          </div>
        </Card>
        <Card className="p-3 text-[10px]">
          {s >= 4 ? (
            <div className="academy-fade space-y-2">
              <div className="text-[11px] font-bold">Dente 36</div>
              <Field label="Prestazione" value="Otturazione in composito" />
              <Field label="Superfici" value="Occlusale" />
              <div className="grid grid-cols-2 gap-1 text-center text-[9px] font-semibold">
                <span className="rounded-md border border-black/10 py-1.5 text-black/50">Da fare</span>
                <span data-t="done" className={`rounded-md border py-1.5 ${s >= 5 ? "border-[#4e40d3] bg-[#4e40d3] text-white" : "border-black/10"}`}>
                  {s === 4 ? <Later before="Eseguita oggi">✓ Eseguita oggi</Later> : "✓ Eseguita oggi"}
                </span>
              </div>
            </div>
          ) : (
            <div className="grid h-full place-items-center text-center text-black/40">Clicca un dente per vedere o segnare le prestazioni</div>
          )}
        </Card>
      </div>
      <Card className="mt-2 p-3 text-[10px]" t={s >= 5 ? "note" : undefined}>
        <div className="flex items-center justify-between text-[11px] font-bold">
          Note della visita
          <span className="text-[8px] font-normal text-black/45">Ogni modifica resta nello storico</span>
        </div>
        <div className="mt-1.5 min-h-[34px] rounded-md border border-black/10 bg-[#fafbfc] p-2">
          {s === 5 ? <Typed text="Otturazione 36 occlusale in composito A2. Nessun dolore. Ricontrollo al prossimo richiamo." delay={800} speed={30} /> : s > 5 ? "Otturazione 36 occlusale in composito A2. Nessun dolore. Ricontrollo al prossimo richiamo." : <span className="text-black/30">Scrivi qui…</span>}
        </div>
      </Card>
    </Patient>
  );
}

/* ---------------- 8. Anamnesi e consensi ---------------- */

function ConsensiScreen({ s }: P) {
  const rows: [string, string, "green" | "amber" | "gray"][] = [
    ["Privacy e trattamento dati", "Firmato con codice · 06/12 10:12", "green"],
    ["Questionario anamnesi", s >= 3 ? "Compilato · 06/12 18:40" : s >= 2 ? "Inviato via WhatsApp" : "Da compilare", s >= 3 ? "green" : s >= 2 ? "amber" : "gray"],
    ["Consenso informato conservativa", s >= 5 ? "Firmato con codice · 07/12 09:05" : "Da firmare", s >= 5 ? "green" : "gray"],
  ];
  const overlay =
    s === 1 ? (
      <Modal title="Invia anamnesi a Mario Rossi" w={330}>
        <div className="text-black/60">Il paziente riceve un link e compila il questionario dal telefono.</div>
        <div className="grid grid-cols-2 gap-1.5 text-center text-[9px] font-semibold">
          <span className="rounded-md border border-[#4e40d3] bg-[#eef0ff] py-2 text-[#4e40d3]">WhatsApp</span>
          <span className="rounded-md border border-black/10 py-2 text-black/50">Email</span>
        </div>
        <div className="flex justify-end gap-1.5">
          <Btn>Annulla</Btn>
          <Btn primary t="send">
            Invia link
          </Btn>
        </div>
      </Modal>
    ) : s === 2 ? (
      <Phone>
        <Bubble>
          Gentile <b>Mario</b>, prima della visita le chiediamo di compilare il questionario sulla sua salute. Ci vogliono 3 minuti.
          <div className="mt-1 font-semibold text-[#027eb5] underline">Compila il questionario</div>
        </Bubble>
        <div className="rounded-lg bg-white p-2 shadow-sm">
          <b>Questionario anamnesi</b>
          {[
            ["Ha allergie a farmaci?", "Sì: penicillina"],
            ["Assume farmaci ogni giorno?", "No"],
            ["È in gravidanza?", "No"],
          ].map(([q, a], n) => (
            <div key={q} className="mt-1.5">
              <div className="text-black/55">{q}</div>
              <div className="font-semibold">
                <Typed text={a} delay={900 + n * 900} />
              </div>
            </div>
          ))}
          <div className="mt-2 rounded bg-[#4e40d3] py-1 text-center font-semibold text-white">Invia</div>
        </div>
      </Phone>
    ) : s === 4 ? (
      <Phone title="Messaggi">
        <Bubble>
          Studio Sorriso: il codice per firmare il consenso informato è <b>482 913</b>
        </Bubble>
        <div className="rounded-lg bg-white p-2 shadow-sm">
          <b>Firma del consenso</b>
          <div className="mt-1 text-black/55">Consenso informato conservativa · Mario Rossi</div>
          <div className="mt-2 rounded border border-black/15 px-2 py-1.5 text-center font-mono text-[11px] tracking-[0.3em]">
            <Typed text="482913" delay={900} speed={120} />
          </div>
          <Later delay={2400} before={<div className="mt-2 rounded bg-[#4e40d3] py-1 text-center font-semibold text-white">Firma</div>}>
            <div className="academy-fade mt-2 rounded bg-[#16a34a] py-1 text-center font-semibold text-white">Firmato ✓</div>
          </Later>
        </div>
      </Phone>
    ) : null;
  return (
    <Patient
      tab="Documenti"
      overlay={overlay}
      head={
        <PatientHead
          right={
            <Btn primary t="send-anamnesi">
              Invia anamnesi
            </Btn>
          }
        />
      }
    >
      <Card className="w-[440px] p-3 text-[10px]" t="list">
        <div className="text-[11px] font-bold">Consensi e questionari</div>
        {rows.map(([k, v, t]) => (
          <div key={k} className="mt-2 flex items-center justify-between gap-2 border-t border-black/5 pt-2">
            <span className="font-semibold">{k}</span>
            <span className="flex items-center gap-1.5">
              <Pill tone={t}>{v}</Pill>
              {k.startsWith("Consenso informato") && s < 5 && (
                <span data-t="otp" className="rounded-md bg-[#4e40d3] px-2 py-1 text-[9px] font-semibold text-white">
                  Firma con codice
                </span>
              )}
            </span>
          </div>
        ))}
        <div className="mt-3 rounded-md border border-dashed border-black/20 py-1.5 text-center text-[9px] text-black/50">+ Carica un documento (radiografie, referti, PDF)</div>
      </Card>
    </Patient>
  );
}

export { AppuntamentoScreen, PazienteScreen, VisitaScreen, ConsensiScreen, PatientHead, UPPER, LOWER };
