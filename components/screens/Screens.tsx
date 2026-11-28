/**
 * Schermate del gestionale ridisegnate (dati di esempio, nessun dato reale).
 * Ogni schermata è pensata a 760x475 e viene scalata da <Scaled>.
 */
import { AppWindow, Icon, INDIGO } from "../AppUI";

const PAZ = ["Lista pazienti", "Percorso pazienti", "Scadenzario"];
const ANALISI = ["Il mese", "Fatturato", "Pazienti", "Preventivi", "Agenda"];

function Title({ t, s, right }: { t: string; s?: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <div>
        <div className="text-[16px] font-bold leading-tight">{t}</div>
        {s && <div className="mt-0.5 text-[10px] text-black/45">{s}</div>}
      </div>
      {right && <div className="ml-auto flex items-center gap-1.5 text-[10px]">{right}</div>}
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-lg border border-black/10 bg-white ${className}`}>{children}</div>;
}

function Btn({ children, primary = false }: { children: React.ReactNode; primary?: boolean }) {
  return (
    <span
      className={`whitespace-nowrap rounded-md px-2 py-1 text-[10px] font-semibold ${
        primary ? `${INDIGO} text-white` : "border border-black/10 bg-white text-[#1a1f2e]"
      }`}
    >
      {children}
    </span>
  );
}

function Pill({ children, tone = "gray" }: { children: React.ReactNode; tone?: "green" | "indigo" | "amber" | "red" | "gray" }) {
  const t = {
    green: "bg-[#e8f7ee] text-[#16a34a]",
    indigo: "bg-[#eef0ff] text-[#4e40d3]",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-600",
    gray: "bg-[#f1f2f5] text-black/55",
  }[tone];
  return <span className={`inline-block rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${t}`}>{children}</span>;
}

function Kpi({ l, v, d, tone }: { l: string; v: string; d?: string; tone?: "green" | "red" }) {
  return (
    <Card className="p-2.5">
      <div className="text-[9px] text-black/50">{l}</div>
      <div className="mt-0.5 text-[16px] font-bold tabular-nums">{v}</div>
      {d && <div className={`text-[9px] ${tone === "green" ? "text-[#16a34a]" : tone === "red" ? "text-red-500" : "text-black/45"}`}>{d}</div>}
    </Card>
  );
}

function Avatar({ n }: { n: string }) {
  const [a, b] = n.split(" ");
  return (
    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#eef0ff] text-[8px] font-bold text-[#4e40d3]">
      {a[0]}
      {b?.[0]}
    </span>
  );
}

/* ---------------- Home ---------------- */

export function DashboardScreen() {
  const today = [
    { h: "09:00", n: "Luca Barbieri", p: "Controllo", d: "#8b5cf6", s: "Confermato" },
    { h: "09:30", n: "Anna Mariani", p: "Prima visita", d: "#f97316", s: "Confermato" },
    { h: "10:30", n: "Laura Bianco", p: "Igiene", d: "#8b5cf6", s: "Da confermare" },
    { h: "11:00", n: "Marco Bianchi", p: "Otturazione", d: "#14b8a6", s: "Confermato" },
    { h: "11:45", n: "Paolo Lombardi", p: "Impianto", d: "#f97316", s: "Confermato" },
  ];
  return (
    <AppWindow bare active="Home">
      <Title t="Buongiorno, Dottore" s="Martedì 3 dicembre · ecco la giornata dello studio" right={<Btn primary>+ Nuovo appuntamento</Btn>} />
      <div className="mt-3 grid grid-cols-4 gap-2">
        <Kpi l="Appuntamenti oggi" v="18" d="3 da confermare" />
        <Kpi l="Incassato del mese" v="41.950 €" d="+3,1% sul mese prima" tone="green" />
        <Kpi l="Da incassare" v="6.820 €" d="14 pazienti" tone="red" />
        <Kpi l="Pazienti attivi" v="1.240" d="+22 questo mese" tone="green" />
      </div>
      <div className="mt-2 grid grid-cols-5 gap-2">
        <Card className="col-span-3 p-3">
          <div className="flex items-center justify-between text-[11px] font-bold">
            Oggi in agenda <span className="text-[9px] font-semibold text-[#4e40d3]">Apri calendario →</span>
          </div>
          <div className="mt-2 divide-y divide-black/5 text-[10px]">
            {today.map((a) => (
              <div key={a.h} className="flex items-center gap-2 py-1.5">
                <span className="w-9 font-mono text-[9px] text-black/45">{a.h}</span>
                <span className="h-5 w-[3px] rounded-full" style={{ background: a.d }} />
                <span className="flex-1">
                  <span className="font-semibold">{a.n}</span> <span className="text-black/45">· {a.p}</span>
                </span>
                <Pill tone={a.s === "Confermato" ? "green" : "amber"}>{a.s}</Pill>
              </div>
            ))}
          </div>
        </Card>
        <div className="col-span-2 space-y-2">
          <Card className="p-3 text-[10px]">
            <div className="text-[11px] font-bold">Da ricontattare</div>
            {[
              ["Giulia Russo", "igiene scaduta da 7 mesi"],
              ["Paolo Marino", "preventivo in attesa"],
              ["Elena Gallo", "controllo annuale"],
            ].map(([n, d]) => (
              <div key={n} className="mt-1.5 flex items-center gap-2">
                <Avatar n={n} />
                <span className="min-w-0">
                  <span className="block font-semibold">{n}</span>
                  <span className="block text-[9px] text-black/45">{d}</span>
                </span>
              </div>
            ))}
          </Card>
          <Card className="p-3 text-[10px]">
            <div className="text-[11px] font-bold">Sotto scorta</div>
            {[
              ["Guanti nitrile M", "2 conf."],
              ["Composito A2", "1 sir."],
            ].map(([n, q]) => (
              <div key={n} className="mt-1.5 flex justify-between">
                <span>{n}</span>
                <Pill tone="red">{q}</Pill>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </AppWindow>
  );
}

/* ---------------- Agenda ---------------- */

export function AgendaScreen() {
  const docs = [
    { n: "Bianchi Laura", c: "#8b5cf6" },
    { n: "Neri Giovanni", c: "#f97316" },
    { n: "Ricci Marta", c: "#14b8a6" },
    { n: "Colombo Luca", c: "#3b82f6" },
  ];
  const appts = [
    [0, 0, 0.5, "09:00 LUCA BARBIERI", "controllo"],
    [0, 1.5, 1, "10:30 LAURA BIANCO", "igiene professionale"],
    [0, 2.75, 0.5, "11:45 PAOLO LOMBARDI", "otturazione"],
    [0, 3.5, 0.75, "12:30 CHIARA MARINO", "igiene"],
    [1, 0.5, 1, "09:30 ANNA MARIANI", "prima visita"],
    [1, 2, 0.5, "11:00 MARCO BIANCHI", "controllo"],
    [1, 3, 1, "12:00 SARA MARTINI", "devitalizzazione"],
    [2, 0.25, 0.5, "09:15 ELENA GALLO", "sbiancamento"],
    [2, 1.75, 1, "10:45 GIORGIO FONTANA", "impianto"],
    [3, 0.75, 0.75, "09:45 FRANCESCA RUSSO", "ortodonzia"],
    [3, 2.5, 0.5, "11:30 MATTEO GALLI", "controllo"],
  ] as const;
  const hours = ["09:00", "10:00", "11:00", "12:00", "13:00"];
  return (
    <AppWindow bare active="Calendario">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 text-[10px]">
          <Btn>Oggi</Btn>
          <span className="text-[13px] font-bold">Martedì 3 Dicembre</span>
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
            {docs.map((d) => (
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
              {hours.map((h, i) => (
                <div key={h} className="absolute pl-1.5" style={{ top: `${i * 20}%` }}>
                  {h}
                </div>
              ))}
            </div>
            {docs.map((d, ci) => (
              <div key={d.n} className="relative flex-1 border-l border-black/5">
                {hours.map((h, i) => (
                  <div key={h} className="absolute inset-x-0 border-t border-black/5" style={{ top: `${i * 20}%` }} />
                ))}
                {appts
                  .filter((a) => a[0] === ci)
                  .map((a) => (
                    <div
                      key={a[3]}
                      className="absolute inset-x-1 overflow-hidden rounded-[5px] border-l-[3px] bg-[#eceef3] px-1.5 py-1 text-[8px] leading-tight"
                      style={{ top: `calc(${a[1] * 20}% + 2px)`, height: `calc(${a[2] * 20}% - 4px)`, borderColor: d.c }}
                    >
                      <div className="truncate font-bold">{a[3]}</div>
                      <div className="truncate text-black/45">{a[4]}</div>
                    </div>
                  ))}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppWindow>
  );
}

/* ---------------- Pazienti ---------------- */

function PatientHeader() {
  return (
    <Card className="flex items-center gap-3 p-3">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-[#eef0ff] text-[12px] font-bold text-[#4e40d3]">MR</span>
      <div className="leading-tight">
        <div className="text-[15px] font-bold">MARCO ROSSI</div>
        <div className="mt-0.5 text-[9px] text-black/45">Nato il 04/06/1978 · +39 333 123 4567 · marco.rossi@email.it</div>
      </div>
      <div className="ml-auto flex gap-4 text-center">
        {[
          ["12", "Appuntamenti"],
          ["8", "Trattamenti"],
          ["5", "Fatture"],
        ].map(([n, l]) => (
          <div key={l}>
            <div className="text-[14px] font-bold">{n}</div>
            <div className="text-[8px] text-black/45">{l}</div>
          </div>
        ))}
      </div>
      <Btn primary>Nuovo appuntamento</Btn>
    </Card>
  );
}

function Tabs({ active }: { active: string }) {
  return (
    <div className="mt-2 grid grid-cols-5 gap-1 rounded-lg border border-black/10 bg-white p-1 text-center text-[9px]">
      {["Anagrafica", "Clinica", "Preventivi e fatture", "Documenti", "Relazione"].map((t) => (
        <span key={t} className={`rounded-md py-1 ${t === active ? `${INDIGO} font-semibold text-white` : "text-black/50"}`}>
          {t}
        </span>
      ))}
    </div>
  );
}

export function PatientScreen() {
  return (
    <AppWindow bare active="Pazienti" sub={PAZ}>
      <div className="text-[9px] text-black/45">← Pazienti</div>
      <div className="mt-1.5">
        <PatientHeader />
      </div>
      <div className="mt-2 flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-[9px] text-amber-800">
        ⚠ Anamnesi da aggiornare: si può inviare al paziente con un link.
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5 text-[9px]">
        <Pill tone="red">Allergia: penicillina</Pill>
        <Pill tone="gray">ASA I</Pill>
        <Pill tone="gray">Rischio carie: basso</Pill>
        <Pill tone="gray">Nessun farmaco</Pill>
      </div>
      <Tabs active="Anagrafica" />
      <div className="mt-2 grid grid-cols-2 gap-2 text-[10px]">
        <Card className="p-3">
          <div className="text-[11px] font-bold">Dati anagrafici</div>
          {[
            ["Data di nascita", "04/06/1978"],
            ["Comune di nascita", "Milano (MI)"],
            ["Codice fiscale", "RSSMRC78H04F205X"],
            ["Come ci ha conosciuto", "Passaparola"],
          ].map(([k, v]) => (
            <div key={k} className="mt-1.5 flex justify-between">
              <span className="text-black/45">{k}</span>
              <span className="font-semibold">{v}</span>
            </div>
          ))}
        </Card>
        <Card className="p-3">
          <div className="text-[11px] font-bold">Consensi e documenti</div>
          {[
            ["Privacy e trattamento dati", "Firmato con OTP", "green"],
            ["Consenso informato implantologia", "Firmato con OTP", "green"],
            ["Questionario anamnesi", "Inviato via link", "amber"],
            ["Consenso marketing", "Sì", "indigo"],
          ].map(([k, v, t]) => (
            <div key={k} className="mt-1.5 flex items-center justify-between">
              <span>{k}</span>
              <Pill tone={t as "green"}>{v}</Pill>
            </div>
          ))}
        </Card>
      </div>
    </AppWindow>
  );
}

/* ---------------- Odontogramma ---------------- */

const UP = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const DOWN = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];
const DONE = new Set([16, 26, 46, 24]);
const PLAN = new Set([36, 14]);
const IMPL = new Set([37]);
const MISSING = new Set([18, 48]);

function Tooth({ n, up }: { n: number; up: boolean }) {
  const molar = [6, 7, 8].includes(n % 10);
  const pre = [4, 5].includes(n % 10);
  const w = molar ? 30 : pre ? 24 : 20;
  const state = MISSING.has(n) ? "missing" : IMPL.has(n) ? "impl" : DONE.has(n) ? "done" : PLAN.has(n) ? "plan" : "ok";
  const fill = { done: "#dcfce7", plan: "#ffffff", impl: "#e5e7eb", ok: "#ffffff", missing: "transparent" }[state];
  const stroke = { done: "#16a34a", plan: "#4e40d3", impl: "#6b7280", ok: "#cbd0da", missing: "#e5e7eb" }[state];
  return (
    <div className={`flex flex-col items-center gap-1 ${up ? "" : "flex-col-reverse"}`}>
      <span className="text-[8px] font-semibold text-black/45">{n}</span>
      <svg width={w} height="44" viewBox={`0 0 ${w} 44`}>
        <path
          d={
            up
              ? `M2 30 Q${w / 2} 44 ${w - 2} 30 L${w - 4} 6 Q${w / 2} 0 4 6 Z`
              : `M2 14 Q${w / 2} 0 ${w - 2} 14 L${w - 4} 38 Q${w / 2} 44 4 38 Z`
          }
          fill={fill}
          stroke={stroke}
          strokeWidth="1.5"
          strokeDasharray={state === "plan" || state === "missing" ? "3 2" : undefined}
        />
        {state === "impl" && <circle cx={w / 2} cy="22" r="4" fill="#6b7280" />}
        {state === "done" && <rect x={w / 2 - 4} y={up ? 26 : 10} width="8" height="8" rx="2" fill="#16a34a" />}
        {state === "plan" && <rect x={w / 2 - 4} y={up ? 26 : 10} width="8" height="8" rx="2" fill="#4e40d3" />}
      </svg>
    </div>
  );
}

export function OdontogramScreen() {
  return (
    <AppWindow bare active="Pazienti" sub={PAZ}>
      <PatientHeader />
      <Tabs active="Clinica" />
      <div className="mt-2 grid grid-cols-4 gap-2">
        <Card className="col-span-3 p-3">
          <div className="flex items-center justify-between text-[11px] font-bold">
            Odontogramma
            <span className="flex overflow-hidden rounded-md border border-black/10 text-[9px] font-normal">
              <span className="bg-[#f1f2f5] px-1.5 py-0.5 font-semibold">Permanente</span>
              <span className="px-1.5 py-0.5 text-black/50">Mista</span>
              <span className="px-1.5 py-0.5 text-black/50">Decidua</span>
            </span>
          </div>
          <div className="mt-2 flex justify-center gap-[3px]">
            {UP.map((n) => (
              <Tooth key={n} n={n} up />
            ))}
          </div>
          <div className="mx-auto my-1.5 h-px w-[92%] bg-black/10" />
          <div className="flex justify-center gap-[3px]">
            {DOWN.map((n) => (
              <Tooth key={n} n={n} up={false} />
            ))}
          </div>
          <div className="mt-3 flex justify-center gap-4 text-[9px] text-black/55">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-[#16a34a]" /> Eseguito</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-[#4e40d3]" /> Preventivato</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#6b7280]" /> Impianto</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm border border-dashed border-black/30" /> Assente</span>
          </div>
        </Card>
        <Card className="p-3 text-[9px]">
          <div className="text-[11px] font-bold">Prestazioni</div>
          {[
            ["16", "Otturazione", "green", "Eseguito"],
            ["26", "Otturazione", "green", "Eseguito"],
            ["46", "Corona", "green", "Eseguito"],
            ["36", "Impianto", "indigo", "Preventivato"],
            ["14", "Otturazione", "indigo", "Preventivato"],
          ].map(([t, p, tone, s]) => (
            <div key={t + p} className="mt-1.5 flex items-center gap-1.5">
              <Pill tone="indigo">{t}</Pill>
              <span className="flex-1">{p}</span>
              <Pill tone={tone as "green"}>{s}</Pill>
            </div>
          ))}
        </Card>
      </div>
    </AppWindow>
  );
}

/* ---------------- Preventivi e incassi ---------------- */

export function PreventiviScreen() {
  const others = [
    ["Preventivo 1987", "Accettato", "80 €", "12/09/2026"],
    ["Preventivo 1840", "Accettato", "650 €", "03/05/2026"],
    ["Preventivo 1702", "Accettato", "1.120 €", "18/01/2026"],
  ];
  return (
    <AppWindow bare active="Pazienti" sub={PAZ}>
      <Title t="Preventivi · Marco Rossi" s="4 preventivi" right={<Btn primary>+ Nuovo preventivo</Btn>} />
      <Card className="mt-3 p-3 text-[10px]">
        <div className="flex items-center gap-1.5">
          <Icon d="M7 3h7l5 5v13H7zM14 3v5h5" className="h-3.5 w-3.5 text-amber-500" />
          <span className="text-[12px] font-bold">Preventivo 2041</span>
          <span className="text-black/40">n. 2041/2026</span>
          <Pill tone="indigo">➤ Inviato</Pill>
          <span className="ml-auto text-[12px] font-bold">1.930 €</span>
        </div>
        <div className="mt-2 flex justify-between border-b border-black/10 pb-1 text-[9px] text-black/45">
          <span>Descrizione</span>
          <span className="flex gap-10">
            <span>Qt.</span>
            <span>Prezzo</span>
          </span>
        </div>
        {[
          ["36", "Impianto", "1.200 €"],
          ["36", "Corona in ceramica", "650 €"],
          ["", "Igiene professionale", "80 €"],
        ].map(([t, d, p]) => (
          <div key={d} className="flex items-center justify-between border-b border-black/5 py-1.5">
            <span className="flex items-center gap-1.5">
              {t ? <Pill tone="indigo">{t}</Pill> : <span className="w-[22px]" />}
              {d}
            </span>
            <span className="flex gap-10 tabular-nums">
              <span>1</span>
              <span className="w-12 text-right">{p}</span>
            </span>
          </div>
        ))}
        <div className="flex justify-between py-1.5 text-[11px] font-bold">
          <span>Totale</span>
          <span>1.930 €</span>
        </div>
        <div className="rounded-md bg-[#f4f5f8] px-2 py-1 text-[9px] text-black/50">
          Finanziamento · 3 rate da 643 € <span className="float-right text-[#4e40d3]">Modifica</span>
        </div>
        <div className="mt-2 flex gap-1.5 text-[9px] font-semibold">
          <span className="rounded-md border border-[#16a34a]/40 px-2 py-1 text-[#16a34a]">✍︎ Firma in studio</span>
          <span className="rounded-md bg-[#3b82f6] px-2 py-1 text-white">Reinvia via WhatsApp</span>
          <span className="rounded-md bg-[#16a34a] px-2 py-1 text-white">Preventivo accettato</span>
          <span className="rounded-md border border-black/10 px-2 py-1 text-black/55">Stampa/PDF</span>
        </div>
      </Card>
      {others.map(([t, s, p, d]) => (
        <Card key={t} className="mt-1.5 flex items-center gap-1.5 px-3 py-2 text-[10px]">
          <Icon d="M7 3h7l5 5v13H7zM14 3v5h5" className="h-3.5 w-3.5 text-amber-500" />
          <span className="font-bold">{t}</span>
          <Pill tone="green">✓ {s}</Pill>
          <span className="ml-auto font-bold">{p}</span>
          <span className="text-black/40">{d}</span>
        </Card>
      ))}
    </AppWindow>
  );
}

export function ScadenzarioScreen() {
  const rows = [
    ["Fabrizio Leone", "FT-2026-1268 · 10/10/2026", "668 €", "49gg"],
    ["Martina Moretti", "FT-2026-1301 · 17/10/2026", "95 €", "42gg"],
    ["Roberto Santoro", "FT-2026-1339 · 24/10/2026", "167 €", "35gg"],
    ["Federica Rossi", "FT-2026-1365 · 31/10/2026", "231 €", "28gg"],
    ["Simone Greco", "FT-2026-1402 · 07/11/2026", "440 €", "21gg"],
    ["Elisa Rizzo", "FT-2026-1438 · 14/11/2026", "59 €", "14gg"],
    ["Fabio Leone", "FT-2026-1451 · 18/11/2026", "320 €", "10gg"],
    ["Paola Fabbri", "FT-2026-1467 · 21/11/2026", "71 €", "7gg"],
    ["Riccardo Romano", "FT-2026-1480 · 24/11/2026", "860 €", "4gg"],
  ];
  return (
    <AppWindow bare active="Pazienti" sub={PAZ} subActive={2}>
      <Title t="Scadenzario" s="14 pazienti con pagamenti in sospeso" />
      <div className="mt-3 grid grid-cols-3 gap-2">
        <Kpi l="Da incassare" v="6.820 €" />
        <Kpi l="Pazienti in ritardo" v="14" />
        <Kpi l="Più vecchio" v="49 giorni" />
      </div>
      <Card className="mt-2 overflow-hidden text-[10px]">
        <div className="grid grid-cols-[1.3fr_1.5fr_0.7fr_0.7fr_0.6fr] bg-amber-50 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-wide text-amber-700">
          <span>Paziente</span>
          <span>Documento</span>
          <span className="text-right">Da incassare</span>
          <span className="text-center">Dall&apos;emissione</span>
          <span />
        </div>
        {rows.map(([n, d, v, g]) => (
          <div key={n} className="grid grid-cols-[1.3fr_1.5fr_0.7fr_0.7fr_0.6fr] items-center border-t border-black/5 px-3 py-1.5">
            <span className="font-semibold">{n}</span>
            <span className="text-black/50">{d}</span>
            <span className="text-right font-bold">{v}</span>
            <span className="text-center">
              <Pill tone="red">{g}</Pill>
            </span>
            <span className="text-right font-semibold text-[#4e40d3]">Incassa →</span>
          </div>
        ))}
      </Card>
    </AppWindow>
  );
}

/* ---------------- Comunicazione ---------------- */

export function PromemoriaScreen() {
  const steps = [
    ["Promemoria 3 giorni prima", "Gentile {nome}, le ricordiamo il suo appuntamento di {data} alle {ora}.", ""],
    ["Sollecito il giorno prima", "Gentile {nome}, domani alle {ora} ha un appuntamento: confermi dal link.", "Solo se non confermato"],
    ["Avviso alla segreteria", "Il paziente non ha confermato: l'appuntamento viene segnalato in agenda.", "Solo se non confermato"],
  ];
  return (
    <AppWindow bare active="Comunicazioni">
      <Title t="Comunicazioni" s="Campagne, automazioni e storico messaggi" />
      <div className="mt-2 flex gap-1 text-[9px]">
        {["Da inviare", "Campagne", "Automatiche", "Modelli", "Storico"].map((t) => (
          <span key={t} className={`rounded-md px-2 py-1 ${t === "Automatiche" ? "border border-black/10 bg-white font-semibold" : "text-black/50"}`}>
            {t}
          </span>
        ))}
      </div>
      <Card className="mt-2 p-3 text-[10px]">
        <div className="text-[11px] font-bold">Conferma appuntamento</div>
        <div className="mt-0.5 text-[9px] text-black/50">
          Il paziente risponde dal link: «Confermo», «Non posso venire» o «Vorrei spostarlo». In agenda vedi subito la risposta.
        </div>
        <div className="mt-2 space-y-1.5">
          {steps.map(([t, d, tag], i) => (
            <div key={t} className="flex items-start gap-2.5 rounded-lg border border-black/10 bg-[#fafbfc] p-2.5">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#eef0ff] text-[9px] font-bold text-[#4e40d3]">{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 font-semibold">
                  {t} <Pill tone="green">WhatsApp</Pill>
                  {tag && <Pill tone="amber">{tag}</Pill>}
                </span>
                <span className="mt-0.5 block truncate text-[9px] text-black/50">{d}</span>
              </span>
              <span className="mt-0.5 h-3.5 w-6 rounded-full bg-[#4e40d3] p-0.5">
                <span className="ml-auto block h-2.5 w-2.5 rounded-full bg-white" />
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 rounded-md border border-dashed border-black/15 py-1.5 text-center text-[9px] text-black/50">
          + Aggiungi un passo al flusso
        </div>
      </Card>
      <Card className="mt-2 flex items-center gap-2 p-2.5 text-[9px]">
        <Icon d="M12 8v4l2 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" className="h-3.5 w-3.5 text-[#4e40d3]" />
        <span className="font-semibold">Fascia oraria degli invii</span>
        <span className="text-black/50">dalle 9:00 alle 19:00, dal lunedì al sabato</span>
      </Card>
    </AppWindow>
  );
}

/* ---------------- Magazzino ---------------- */

export function MagazzinoScreen() {
  const items = [
    ["Guanti nitrile M", "Monouso", "2 conf.", "10", "red"],
    ["Composito A2", "Conservativa", "1 sir.", "4", "red"],
    ["Anestetico articaina", "Farmaci", "6 tub.", "10", "amber"],
    ["Frese diamantate", "Strumenti", "24 pz", "10", "green"],
    ["Mascherine FFP2", "Monouso", "180 pz", "50", "green"],
    ["Impronte alginato", "Protesi", "3 conf.", "2", "green"],
  ];
  return (
    <AppWindow bare active="Acquisti" sub={["Magazzino", "Fornitori", "Fatture di acquisto", "Laboratorio"]}>
      <Title t="Magazzino" s="Materiali, scorte minime e movimenti" right={<><Btn>Inventario</Btn><Btn primary>+ Carico</Btn></>} />
      <div className="mt-3 grid grid-cols-3 gap-2">
        <Kpi l="Articoli" v="214" />
        <Kpi l="Sotto scorta" v="2" d="da riordinare" tone="red" />
        <Kpi l="Valore a magazzino" v="8.940 €" />
      </div>
      <Card className="mt-2 overflow-hidden text-[10px]">
        <div className="grid grid-cols-[1.6fr_1fr_0.8fr_0.8fr_0.8fr] bg-[#f4f5f8] px-3 py-1.5 text-[8px] font-semibold uppercase tracking-wide text-black/50">
          <span>Articolo</span>
          <span>Categoria</span>
          <span className="text-right">Disponibile</span>
          <span className="text-right">Scorta min.</span>
          <span className="text-right">Stato</span>
        </div>
        {items.map(([n, c, q, m, t]) => (
          <div key={n} className="grid grid-cols-[1.6fr_1fr_0.8fr_0.8fr_0.8fr] items-center border-t border-black/5 px-3 py-1.5">
            <span className="font-semibold">{n}</span>
            <span className="text-black/50">{c}</span>
            <span className="text-right font-bold">{q}</span>
            <span className="text-right text-black/50">{m}</span>
            <span className="text-right">
              <Pill tone={t as "red"}>{t === "red" ? "Sotto scorta" : t === "amber" ? "In esaurimento" : "Ok"}</Pill>
            </span>
          </div>
        ))}
      </Card>
    </AppWindow>
  );
}

/* ---------------- Analisi ---------------- */

export function ConversioniScreen() {
  const rows = [
    ["Bianchi Laura", "#8b5cf6", 38, 31, 22, 58],
    ["Neri Giovanni", "#f97316", 29, 24, 13, 45],
    ["Ricci Marta", "#14b8a6", 21, 17, 11, 52],
    ["Colombo Luca", "#3b82f6", 17, 12, 6, 35],
    ["Marchetti Paolo", "#22c55e", 7, 6, 4, 57],
    ["Serra Chiara", "#ec4899", 6, 5, 4, 67],
  ] as const;
  return (
    <AppWindow bare active="Analisi" sub={ANALISI} subActive={3}>
      <Title
        t="Conversioni"
        s="Prime visite → preventivo → accettazione, per dentista"
        right={
          <span className="flex overflow-hidden rounded-md border border-black/10 bg-white">
            <span className="px-2 py-1 text-black/50">3 mesi</span>
            <span className="bg-[#f1f2f5] px-2 py-1 font-semibold">6 mesi</span>
            <span className="px-2 py-1 text-black/50">12 mesi</span>
          </span>
        }
      />
      <div className="mt-3 grid grid-cols-4 gap-2">
        <Kpi l="Prime visite" v="105" />
        <Kpi l="Prima visita → accettato" v="50%" d="52 pazienti" />
        <Kpi l="Preventivi accettati" v="61%" d="52 su 85" />
        <Kpi l="Valore accettato" v="148.300 €" d="su 241.900 € presentati" />
      </div>
      <Card className="mt-2 p-3 text-[10px]">
        <div className="text-[11px] font-bold">Per dentista</div>
        <div className="mt-2 grid grid-cols-[1.4fr_0.7fr_0.8fr_0.7fr_1.6fr] border-b border-black/10 pb-1 text-[8px] font-semibold uppercase tracking-wide text-black/45">
          <span>Dentista</span>
          <span className="text-right">Prime visite</span>
          <span className="text-right">Con preventivo</span>
          <span className="text-right">Accettati</span>
          <span className="pl-4">Conversione</span>
        </div>
        {rows.map(([n, c, v, p, a, pct]) => (
          <div key={n} className="grid grid-cols-[1.4fr_0.7fr_0.8fr_0.7fr_1.6fr] items-center border-b border-black/5 py-2">
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
              {n}
            </span>
            <span className="text-right">{v}</span>
            <span className="text-right">{p}</span>
            <span className="text-right">{a}</span>
            <span className="flex items-center gap-2 pl-4">
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#eef0ff]">
                <span className="block h-full rounded-full bg-[#4e40d3]" style={{ width: `${pct}%` }} />
              </span>
              <b className="w-8 text-right">{pct}%</b>
            </span>
          </div>
        ))}
      </Card>
    </AppWindow>
  );
}

export function PazientiAnalisiScreen() {
  const months = [14, 18, 11, 9, 16, 21, 19, 12, 7, 20, 24, 22];
  const labels = ["G", "F", "M", "A", "M", "G", "L", "A", "S", "O", "N", "D"];
  return (
    <AppWindow bare active="Analisi" sub={ANALISI} subActive={2}>
      <Title t="Pazienti" s="Attivi, a rischio e persi, e da dove arrivano i nuovi" />
      <div className="mt-3 grid grid-cols-4 gap-2">
        <Kpi l="Attivi" v="1.240" d="visti negli ultimi 18 mesi" />
        <Kpi l="A rischio" v="186" d="nessuna visita da 12 mesi" tone="red" />
        <Kpi l="Tasso di ritorno" v="78%" d="+4 punti sull'anno prima" tone="green" />
        <Kpi l="Nuovi quest'anno" v="193" />
      </div>
      <div className="mt-2 grid grid-cols-5 gap-2">
        <Card className="col-span-3 p-3">
          <div className="text-[11px] font-bold">Nuovi pazienti per mese</div>
          <div className="mt-3 flex h-52 items-end gap-1.5">
            {months.map((m, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <span className="w-full rounded-t-[3px] bg-[#a5a0ec]" style={{ height: `${(m / 24) * 100}%` }} />
                <span className="text-[8px] text-black/45">{labels[i]}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="col-span-2 p-3 text-[10px]">
          <div className="text-[11px] font-bold">Da dove arrivano</div>
          {[
            ["Passaparola", 46],
            ["Google", 28],
            ["Sito dello studio", 14],
            ["Convenzioni", 8],
            ["Altro", 4],
          ].map(([k, v]) => (
            <div key={k} className="mt-2">
              <div className="flex justify-between">
                <span>{k}</span>
                <b>{v}%</b>
              </div>
              <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-[#eef0ff]">
                <span className="block h-full rounded-full bg-[#4e40d3]" style={{ width: `${v}%` }} />
              </span>
            </div>
          ))}
        </Card>
      </div>
    </AppWindow>
  );
}

/* ---------------- Impostazioni ---------------- */

export function SettingsScreen() {
  const staff = [
    ["Laura Bianchi", "Dentista", "Titolare", "green"],
    ["Giovanni Neri", "Dentista", "Collaboratore", "indigo"],
    ["Marta Ricci", "Igienista", "Collaboratore", "indigo"],
    ["Sara Colombo", "Segreteria", "Segreteria", "gray"],
    ["Luca Fontana", "ASO", "Assistente", "gray"],
  ];
  return (
    <AppWindow bare active="Impostazioni" sub={["Staff e permessi", "Studio e poltrone", "Prestazioni e listini", "Consensi e moduli"]}>
      <Title t="Staff e permessi" s="Chi lavora nello studio e cosa può vedere" right={<Btn primary>+ Invita</Btn>} />
      <Card className="mt-3 overflow-hidden text-[10px]">
        <div className="grid grid-cols-[1.6fr_1fr_1fr_1.4fr] bg-[#f4f5f8] px-3 py-1.5 text-[8px] font-semibold uppercase tracking-wide text-black/50">
          <span>Persona</span>
          <span>Ruolo</span>
          <span>Permessi</span>
          <span>Accesso a</span>
        </div>
        {staff.map(([n, r, p, t]) => (
          <div key={n} className="grid grid-cols-[1.6fr_1fr_1fr_1.4fr] items-center border-t border-black/5 px-3 py-2">
            <span className="flex items-center gap-2 font-semibold">
              <Avatar n={n} />
              {n}
            </span>
            <span>{r}</span>
            <span>
              <Pill tone={t as "green"}>{p}</Pill>
            </span>
            <span className="text-black/50">
              {p === "Titolare" ? "Tutto, anche le analisi" : p === "Segreteria" ? "Agenda, pazienti, incassi" : p === "Assistente" ? "Agenda e magazzino" : "Agenda e i propri pazienti"}
            </span>
          </div>
        ))}
      </Card>
      <div className="mt-2 grid grid-cols-3 gap-2 text-[10px]">
        {[
          ["Poltrone", "3 poltrone · 2 sale"],
          ["Orari e ferie", "per ogni dentista"],
          ["Dati in cloud", "in UE, con backup"],
        ].map(([t, d]) => (
          <Card key={t} className="p-2.5">
            <div className="font-bold">{t}</div>
            <div className="text-[9px] text-black/50">{d}</div>
          </Card>
        ))}
      </div>
    </AppWindow>
  );
}

export const SCREENS = {
  dashboard: DashboardScreen,
  agenda: AgendaScreen,
  paziente: PatientScreen,
  odontogramma: OdontogramScreen,
  preventivi: PreventiviScreen,
  scadenzario: ScadenzarioScreen,
  promemoria: PromemoriaScreen,
  magazzino: MagazzinoScreen,
  conversioni: ConversioniScreen,
  pazientiAnalisi: PazientiAnalisiScreen,
  impostazioni: SettingsScreen,
};

export type ScreenId = keyof typeof SCREENS;
