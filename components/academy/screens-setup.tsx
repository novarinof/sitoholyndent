"use client";

/**
 * Schermate dei video dell'Academy, ridisegnate a 760x475 con dati di esempio
 * (nomi, numeri e studi inventati). Ogni schermata riceve lo stato "s" del passo;
 * gli elementi indicati dal cursore hanno l'attributo data-t.
 */
import { useEffect, useState } from "react";
import { AppWindow, Icon, INDIGO } from "../AppUI";
import { Avatar, Btn, Card, DashboardScreen, Kpi, Pill, Title } from "../screens/Screens";
import Typed from "./Typed";

export const STUDIO = "Studio Sorriso";
export const PAZ = ["Lista pazienti", "Percorso pazienti", "Scadenzario", "Laboratorio", "Registro radiologico", "Controlli cartella"];
const IMP = ["Studio", "Persone", "Clinica e listino", "Fatture e fisco", "Comunicazioni", "Sicurezza e privacy", "Integrazioni"];
export const ANALISI = ["Il mese", "Fatturato", "Pazienti", "Preventivi", "Agenda"];
export const COM = ["Da inviare", "Campagne", "Automatiche", "Modelli", "Storico"];

export type P = { s: number };

/* ---------------- Mattoncini ---------------- */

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

export function Shell({
  active,
  sub,
  subActive,
  overlay,
  children,
}: {
  active: string;
  sub?: string[];
  subActive?: number;
  overlay?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="relative h-full w-full">
      <AppWindow bare active={active} sub={sub} subActive={subActive} studio={STUDIO}>
        {children}
      </AppWindow>
      {overlay}
    </div>
  );
}

export function Modal({ title, children, w = 380, t }: { title: string; children: React.ReactNode; w?: number; t?: string }) {
  return (
    <div className="academy-fade absolute inset-0 z-10 grid place-items-center bg-[#121828]/30 font-[ui-sans-serif,system-ui,sans-serif] text-[#1a1f2e]">
      <div data-t={t} className="rounded-xl bg-white p-4 shadow-2xl" style={{ width: w }}>
        <div className="text-[13px] font-bold">{title}</div>
        <div className="mt-3 space-y-2.5 text-[10px]">{children}</div>
      </div>
    </div>
  );
}

export function Field({
  label,
  value,
  typed = false,
  t,
  placeholder = "",
  className = "",
  delay,
}: {
  label: string;
  value?: string;
  typed?: boolean;
  t?: string;
  placeholder?: string;
  className?: string;
  delay?: number;
}) {
  return (
    <label className={`block ${className}`} data-t={t}>
      <span className="text-[9px] font-semibold text-black/55">{label}</span>
      <span className="mt-0.5 flex h-7 items-center rounded-md border border-black/15 bg-white px-2 text-[10px]">
        {value ? typed ? <Typed text={value} delay={delay} /> : value : <span className="text-black/30">{placeholder}</span>}
      </span>
    </label>
  );
}

export function Toggle({ on, t }: { on: boolean; t?: string }) {
  return (
    <span data-t={t} className={`inline-block h-3.5 w-6 shrink-0 rounded-full p-0.5 transition ${on ? "bg-[#4e40d3]" : "bg-black/20"}`}>
      <span className={`block h-2.5 w-2.5 rounded-full bg-white transition ${on ? "ml-auto" : ""}`} />
    </span>
  );
}

export function Chips({ items, sel, t }: { items: string[]; sel?: string; t?: string }) {
  return (
    <span data-t={t} className="flex flex-wrap gap-1">
      {items.map((x) => (
        <span key={x} className={`rounded-md border px-2 py-1 text-[9px] font-semibold ${x === sel ? "border-[#4e40d3] bg-[#eef0ff] text-[#4e40d3]" : "border-black/10 text-black/55"}`}>
          {x}
        </span>
      ))}
    </span>
  );
}

export function Phone({ children, t = "phone", title = STUDIO }: { children: React.ReactNode; t?: string; title?: string }) {
  return (
    <div className="academy-fade absolute bottom-3 right-6 top-3 z-10 w-[190px] font-[ui-sans-serif,system-ui,sans-serif]">
      <div data-t={t} className="flex h-full flex-col overflow-hidden rounded-[26px] border-[5px] border-[#121828] bg-[#efeae2] shadow-2xl">
        <div className="flex items-center gap-1.5 bg-[#075e54] px-3 pb-2 pt-3 text-[9px] font-semibold text-white">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-white/90 text-[7px] font-bold text-[#075e54]">SS</span>
          {title}
        </div>
        <div className="flex-1 space-y-1.5 p-2 text-[8.5px] leading-snug text-[#1a1f2e]">{children}</div>
      </div>
    </div>
  );
}

export function Bubble({ children }: { children: React.ReactNode }) {
  return <div className="max-w-[92%] rounded-lg rounded-tl-none bg-white p-2 shadow-sm">{children}</div>;
}

export function Check() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

/* ---------------- Impostazioni condivise ---------------- */

const GROUP_TABS: Record<string, string[]> = {
  Studio: ["Anagrafica e orari", "Sale e poltrone", "Turni poltrona", "Importa dati"],
  Persone: ["Il mio profilo", "Staff"],
  "Clinica e listino": ["Trattamenti", "Listino prezzi", "Modulistica"],
  Comunicazioni: ["Messaggi e canali", "Email"],
};

export function Settings({
  group,
  tab,
  children,
  overlay,
  right,
}: {
  group: string;
  tab: string;
  children: React.ReactNode;
  overlay?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <Shell active="Impostazioni" sub={IMP} subActive={IMP.indexOf(group)} overlay={overlay}>
      <Title t={group} right={right} />
      <div className="mt-2 flex gap-1 border-b border-black/10 text-[9px]">
        {GROUP_TABS[group].map((x) => (
          <span key={x} data-t={`tab-${x}`} className={`-mb-px border-b-2 px-2 py-1.5 ${x === tab ? "border-[#4e40d3] font-semibold text-[#4e40d3]" : "border-transparent text-black/50"}`}>
            {x}
          </span>
        ))}
      </div>
      <div className="mt-2">{children}</div>
    </Shell>
  );
}

/* ---------------- 1. Configura lo studio ---------------- */

function SetupScreen({ s }: P) {
  if (s === 0) return <DashboardScreen />;
  if (s <= 3)
    return (
      <Settings group="Studio" tab="Anagrafica e orari">
        <div className="grid grid-cols-[1.25fr_1fr] gap-2 text-[10px]">
          <Card className="space-y-2 p-3">
            <div className="text-[11px] font-bold">Dati dello studio</div>
            <Field label="Ragione sociale / Nome studio" value="Studio Dentistico Sorriso" typed={s === 1} t="field-nome" />
            <Field label="Titolare / medico responsabile" value="Dott.ssa Laura Bianchi" typed={s === 1} delay={2200} />
            <Field label="Indirizzo" value="Via Roma 12, 20121 Milano (MI)" typed={s === 1} delay={3300} />
            <div className="grid grid-cols-2 gap-2">
              <Field label="Telefono studio" value="02 1234 5678" typed={s === 1} delay={4500} />
              <Field label="Email studio" value="info@studiosorriso.it" typed={s === 1} delay={5100} />
            </div>
            <div className="text-[9px] font-semibold text-black/55">Logo studio</div>
            <div data-t="logo" className="flex h-12 items-center gap-3 rounded-lg border border-dashed border-black/20 px-3">
              {s >= 2 ? (
                <Later delay={s === 2 ? 1500 : 0} before={<span className="font-semibold text-[#4e40d3]">Carica logo</span>}>
                  <span className="academy-fade grid h-8 w-8 place-items-center rounded-full bg-[#eef0ff] text-[13px] font-bold text-[#4e40d3]">☺</span>
                  <span>
                    <b>logo-studio.png</b>
                    <span className="block text-[9px] text-black/45">Compare su preventivi, fatture e stampe</span>
                  </span>
                </Later>
              ) : (
                <span className="font-semibold text-[#4e40d3]">Carica logo</span>
              )}
            </div>
          </Card>
          <Card className="p-3" t="orari">
            <div className="text-[11px] font-bold">Orari di apertura</div>
            <div className="mt-1.5 divide-y divide-black/5">
              {[
                ["Lun", "09:00 – 19:00"],
                ["Mar", "09:00 – 19:00"],
                ["Mer", "09:00 – 19:00"],
                ["Gio", "09:00 – 19:00"],
                ["Ven", "09:00 – 18:00"],
                ["Sab", "09:00 – 13:00"],
                ["Dom", ""],
              ].map(([d, h]) => (
                <div key={d} className="flex items-center gap-2 py-1.5">
                  <Toggle on={!!h} />
                  <b className="w-7">{d}</b>
                  {h ? <span className="rounded border border-black/10 px-1.5 py-0.5">{h}</span> : <span className="text-black/40">Chiuso</span>}
                </div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Field label="Inizio griglia agenda" value="08:30" />
              <Field label="Fine griglia agenda" value="19:30" />
            </div>
          </Card>
        </div>
      </Settings>
    );
  if (s === 4)
    return (
      <Settings group="Studio" tab="Sale e poltrone">
        <Card className="w-[440px] p-3 text-[10px]">
          <div className="text-[9px] font-semibold text-black/55">Nello studio li chiamate</div>
          <div className="mt-1">
            <Chips items={["Poltrona", "Sala", "Riunito"]} sel="Poltrona" />
          </div>
          <div className="mt-3 space-y-1.5">
            {["Poltrona 1", "Poltrona 2"].map((p) => (
              <div key={p} className="flex items-center gap-2 rounded-lg border border-black/10 px-3 py-2">
                <Icon d="M6 4v9h12M6 13l-2 7M18 13v7M10 9h8" className="h-4 w-4 text-[#4e40d3]" />
                <b>{p}</b>
              </div>
            ))}
            <Later delay={1500}>
              <div className="academy-fade flex items-center gap-2 rounded-lg border border-[#4e40d3]/40 bg-[#f6f5ff] px-3 py-2">
                <Icon d="M6 4v9h12M6 13l-2 7M18 13v7M10 9h8" className="h-4 w-4 text-[#4e40d3]" />
                <b>
                  <Typed text="Poltrona 3" delay={200} />
                </b>
              </div>
            </Later>
            <div data-t="add-poltrona" className="rounded-lg border border-dashed border-black/20 py-2 text-center font-semibold text-[#4e40d3]">
              + Aggiungi
            </div>
          </div>
        </Card>
      </Settings>
    );
  return (
    <Settings group="Studio" tab="Importa dati">
      <Card className="w-[460px] p-4 text-[10px]" t="done">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#eef0ff] text-[#4e40d3]">
          <Icon d="M12 3v12M7 10l5 5 5-5M5 21h14" className="h-4 w-4" />
        </span>
        <div className="mt-2 text-[13px] font-bold">Hai già un gestionale? Ci pensiamo noi.</div>
        <div className="mt-1 leading-relaxed text-black/60">
          Pazienti, appuntamenti, preventivi e storico li importa il team Holyndent dal tuo vecchio gestionale. Tu non devi fare niente: ti avvisiamo quando è tutto pronto.
        </div>
        <div className="mt-3 space-y-1">
          {["Pazienti e anagrafiche", "Appuntamenti futuri", "Storico delle cure e preventivi"].map((x) => (
            <div key={x} className="flex items-center gap-2">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-[#e8f7ee] text-[#16a34a]">
                <Check />
              </span>
              {x}
            </div>
          ))}
        </div>
      </Card>
    </Settings>
  );
}

/* ---------------- 2. Team ---------------- */

export const COLORS = ["#8b5cf6", "#f97316", "#14b8a6", "#3b82f6", "#ec4899", "#22c55e"];

function TeamScreen({ s }: P) {
  if (s === 0) return <DashboardScreen />;
  const staff: [string, string, string][] = [
    ["Laura Bianchi", "Titolare", COLORS[0]],
    ["Sara Colombo", "Segreteria", "#9aa0ad"],
    ["Marta Ricci", "Igienista", COLORS[2]],
  ];
  if (s >= 5) staff.push(["Giovanni Neri", "Dentista", COLORS[1]]);

  const modal =
    s >= 2 && s <= 4 ? (
      <Modal title="Crea nuovo account" w={420}>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Nome completo" value="Giovanni Neri" typed={s === 2} />
          <Field label="Email" value="giovanni.neri@email.it" typed={s === 2} delay={1700} t="field-email" />
        </div>
        <Field label="Password iniziale" value="••••••••••" typed={s === 2} delay={3200} />
        <div data-t="perms" className="space-y-2">
          <div>
            <div className="mb-1 text-[9px] font-semibold text-black/55">Ruolo</div>
            <Chips items={["Titolare", "Dentista", "Igienista", "Assistente", "Segreteria"]} sel={s >= 3 ? "Dentista" : undefined} />
          </div>
          <div>
            <div className="mb-1 text-[9px] font-semibold text-black/55">Macro aree coperte</div>
            <Chips items={["Visite", "Conservativa", "Endodonzia", "Protesi", "Implantologia", "Igiene"]} sel={s >= 3 ? "Conservativa" : undefined} />
          </div>
        </div>
        <div>
          <div className="mb-1 text-[9px] font-semibold text-black/55">Colore calendario</div>
          <div className="flex gap-2">
            {COLORS.map((c, n) => (
              <span key={c} className={`h-5 w-5 rounded-full ${n === 1 && s >= 4 ? "ring-2 ring-[#f97316] ring-offset-2" : ""}`} style={{ background: c }} />
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-1.5 pt-1">
          <Btn>Annulla</Btn>
          <Btn primary t="send">
            Crea account
          </Btn>
        </div>
      </Modal>
    ) : null;

  return (
    <Settings group="Persone" tab="Staff" overlay={modal} right={<Btn primary t="invite">+ Nuovo membro</Btn>}>
      <Card className="overflow-hidden text-[10px]">
        <div className="grid grid-cols-[1.6fr_1fr_1.4fr] bg-[#f4f5f8] px-3 py-1.5 text-[8px] font-semibold uppercase tracking-wide text-black/50">
          <span>Persona</span>
          <span>Ruolo</span>
          <span>Colore in agenda</span>
        </div>
        {staff.map(([n, r, c]) => (
          <div key={n} data-t={n === "Giovanni Neri" ? "row-new" : undefined} className={`grid grid-cols-[1.6fr_1fr_1.4fr] items-center border-t border-black/5 px-3 py-2 ${n === "Giovanni Neri" ? "academy-fade bg-[#f6f5ff]" : ""}`}>
            <span className="flex items-center gap-2 font-semibold">
              <Avatar n={n} />
              {n}
            </span>
            <span>
              <Pill tone={r === "Titolare" ? "green" : r === "Dentista" ? "indigo" : "gray"}>{r}</Pill>
            </span>
            <span className="flex items-center gap-1.5 text-black/50">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
              {r === "Segreteria" ? "non in agenda" : "colonna in agenda"}
            </span>
          </div>
        ))}
      </Card>
      <div className="mt-2 grid grid-cols-3 gap-2 text-[10px]">
        {[
          ["Ruoli", "ognuno vede solo quello che gli serve"],
          ["Badge e PIN", "per il prelievo in magazzino"],
          ["Registro attività", "chi ha fatto cosa"],
        ].map(([t, d]) => (
          <Card key={t} className="p-2.5">
            <div className="font-bold">{t}</div>
            <div className="text-[9px] text-black/50">{d}</div>
          </Card>
        ))}
      </div>
    </Settings>
  );
}

/* ---------------- 3. Prestazioni e listino ---------------- */

function ListinoScreen({ s }: P) {
  if (s === 0) return <Settings group="Studio" tab="Anagrafica e orari"><Card className="h-[360px]">{null}</Card></Settings>;
  const listini = s === 5;
  const rows: [string, string, string, string][] = [
    ["Visita di controllo", "Visite", "50 €", "30 min"],
    ["Seduta di igiene orale professionale", "Igiene", s >= 3 ? "90 €" : "80 €", "45 min"],
    ["Otturazione in composito", "Conservativa", "120 €", "45 min"],
    ["Devitalizzazione monoradicolare", "Endodonzia", "250 €", "60 min"],
    ["Corona in zirconia", "Protesi", "650 €", "60 min"],
    ["Impianto in titanio", "Implantologia", "1.100 €", "90 min"],
  ];
  const modal =
    s === 2 ? (
      <Modal title="Seduta di igiene orale professionale" w={340}>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Prezzo" value="90 €" typed />
          <Field label="Durata" value="45 min" />
        </div>
        <Field label="Macro area" value="Igiene" />
        <div className="flex justify-end gap-1.5 pt-1">
          <Btn>Annulla</Btn>
          <Btn primary t="save">
            Salva
          </Btn>
        </div>
      </Modal>
    ) : null;
  return (
    <Settings group="Clinica e listino" tab={listini ? "Listino prezzi" : "Trattamenti"} overlay={modal} right={!listini && <Btn primary t="new">+ Nuovo</Btn>}>
      {listini ? (
        <Later delay={1450} before={<Card className="h-[330px]">{null}</Card>}>
          <div className="academy-fade text-[10px]">
            <div className="flex items-center gap-1.5">
              <span className="rounded-md border border-black/15 bg-white px-2 py-1 font-semibold">Convenzione aziendale ▾</span>
              <Btn>Nuovo</Btn>
              <Btn>Rinomina</Btn>
              <Btn>Predefinito</Btn>
              <Btn>Adegua %</Btn>
            </div>
            <Card className="mt-2 overflow-hidden">
              {rows.slice(1, 5).map(([n, , p]) => (
                <div key={n} className="flex items-center border-t border-black/5 px-3 py-2 first:border-0">
                  <span className="flex-1 font-semibold">{n}</span>
                  <span className="w-16 text-right text-black/40 line-through">{p}</span>
                  <span className="w-16 text-right font-bold text-[#4e40d3]">−10%</span>
                </div>
              ))}
            </Card>
            <div className="mt-2 rounded-lg bg-[#f6f5ff] p-2.5 text-black/60">Il listino si sceglie nella scheda del paziente: i preventivi useranno questi prezzi.</div>
          </div>
        </Later>
      ) : (
        <div className="grid grid-cols-[130px_1fr] gap-2 text-[10px]">
          <Card className="p-2">
            <div className="px-1 text-[8px] font-semibold uppercase tracking-wide text-black/45">Macro aree</div>
            {["Tutte", "Visite", "Igiene", "Conservativa", "Endodonzia", "Protesi", "Implantologia", "Ortodonzia", "Chirurgia"].map((x) => (
              <div key={x} className={`mt-0.5 rounded-md px-2 py-1 ${x === "Tutte" ? "bg-[#eef0ff] font-semibold text-[#4e40d3]" : "text-black/60"}`}>
                {x}
              </div>
            ))}
          </Card>
          <Card className="overflow-hidden">
            <div className="grid grid-cols-[2fr_1fr_0.7fr_0.7fr] bg-[#f4f5f8] px-3 py-1.5 text-[8px] font-semibold uppercase tracking-wide text-black/50">
              <span>Prestazione</span>
              <span>Macro area</span>
              <span className="text-right">Prezzo</span>
              <span className="text-right">Durata</span>
            </div>
            {rows.map(([n, a, p, d]) => (
              <div key={n} data-t={n.startsWith("Seduta") ? "row-igiene" : undefined} className="grid grid-cols-[2fr_1fr_0.7fr_0.7fr] items-center border-t border-black/5 px-3 py-2">
                <span className="font-semibold">{n}</span>
                <span className="text-black/50">{a}</span>
                <span className="text-right font-bold">{p}</span>
                <span className="text-right text-black/50">{d}</span>
              </div>
            ))}
            {s >= 4 && (
              <div data-t="row-new" className="academy-fade grid grid-cols-[2fr_1fr_0.7fr_0.7fr] items-center border-t border-black/5 bg-[#f6f5ff] px-3 py-2">
                <span className="font-semibold">
                  <Typed text="Sbiancamento professionale" delay={200} />
                </span>
                <span className="text-black/50">Igiene</span>
                <span className="text-right font-bold">250 €</span>
                <span className="text-right text-black/50">60 min</span>
              </div>
            )}
          </Card>
        </div>
      )}
    </Settings>
  );
}
/* ---------------- 4. Promemoria WhatsApp ---------------- */

function PromemoriaScreen({ s }: P) {
  if (s === 0)
    return (
      <Settings group="Comunicazioni" tab="Messaggi e canali">
        <Card className="w-[470px] p-3 text-[10px]" t="canale">
          <div className="text-[11px] font-bold">Canale dei messaggi automatici</div>
          <div className="text-[9px] text-black/50">Da qui partono promemoria, richieste di conferma e messaggi automatici.</div>
          <div className="mt-2 space-y-1.5">
            {[
              ["Email", "Parte dall'email dello studio, senza altre configurazioni", false],
              ["WhatsApp Business", "Canale ufficiale di Meta: serve un account Meta Business", true],
              ["SMS", "Di riserva, se il paziente non ha WhatsApp", false],
            ].map(([t, d, sel]) => (
              <div key={t as string} className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${sel ? "border-[#4e40d3] bg-[#f6f5ff]" : "border-black/10"}`}>
                <span className={`h-3 w-3 rounded-full border-2 ${sel ? "border-[#4e40d3] bg-[#4e40d3] shadow-[inset_0_0_0_2px_white]" : "border-black/25"}`} />
                <b>{t}</b>
                <span className="text-black/50">{d}</span>
              </div>
            ))}
          </div>
        </Card>
      </Settings>
    );
  const on = s >= 2;
  return (
    <Shell
      active="Comunicazioni"
      overlay={
        s === 5 ? (
          <Phone>
            <Bubble>
              Gentile <b>Mario</b>, le ricordiamo l&apos;appuntamento di <b>venerdì 6 dicembre alle 10:30</b> presso Studio Sorriso.
              <div className="mt-1.5 space-y-1 text-center font-semibold text-[#075e54]">
                <div className="rounded bg-[#f0f2f5] py-1">Confermo</div>
                <div className="rounded bg-[#f0f2f5] py-1">Non posso venire</div>
                <div className="rounded bg-[#f0f2f5] py-1">Vorrei spostarlo</div>
              </div>
            </Bubble>
            <Later delay={2200}>
              <div className="academy-fade ml-auto w-fit rounded-lg rounded-tr-none bg-[#d9fdd3] p-2 shadow-sm">Confermo ✓</div>
            </Later>
          </Phone>
        ) : null
      }
    >
      <Title t="Comunicazioni" s="Campagne, automazioni e storico messaggi" />
      <div className="mt-2 flex gap-1 text-[9px]">
        {COM.map((t) => (
          <span key={t} className={`rounded-md px-2 py-1 ${t === "Automatiche" ? "border border-black/10 bg-white font-semibold" : "text-black/50"}`}>
            {t}
          </span>
        ))}
      </div>
      <Card className="mt-2 p-3 text-[10px]">
        <div className="flex items-center gap-2">
          <div>
            <div className="text-[11px] font-bold">Conferma appuntamento</div>
            <div className="text-[9px] text-black/50">Il paziente conferma, disdice o chiede di spostare dal link</div>
          </div>
          <span className="ml-auto flex items-center gap-1.5 text-[9px] font-semibold">
            {s === 1 ? <Later before={<span className="text-black/45">Spento</span>}><span className="text-[#16a34a]">Attivo</span></Later> : on ? <span className="text-[#16a34a]">Attivo</span> : null}
            {s === 1 ? <Later before={<Toggle on={false} t="toggle" />}><Toggle on t="toggle" /></Later> : <Toggle on={on} t="toggle" />}
          </span>
        </div>
        <div data-t="steps" className={`mt-2 space-y-1.5 transition ${on ? "" : "opacity-40"}`}>
          {[
            ["Promemoria 3 giorni prima", "A tutti gli appuntamenti", ""],
            ["Sollecito il giorno prima", "Solo se non ha confermato", "amber"],
            ["Avviso alla segreteria", "Se non risponde: lo vedi segnato in agenda", "amber"],
          ].map(([t, d, tone], i) => (
            <div key={t} className="flex items-center gap-2.5 rounded-lg border border-black/10 bg-[#fafbfc] px-2.5 py-2">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#eef0ff] text-[9px] font-bold text-[#4e40d3]">{i + 1}</span>
              <b>{t}</b>
              <Pill tone="green">WhatsApp</Pill>
              <span className="ml-auto text-[9px] text-black/50">{d}</span>
            </div>
          ))}
        </div>
      </Card>
      <div className={`mt-2 grid grid-cols-[1.5fr_1fr] gap-2 text-[10px] transition ${on ? "" : "opacity-40"}`}>
        <Card className="p-3" t="msg">
          <div className="font-bold">Testo del promemoria</div>
          <div className="mt-1.5 rounded-md border border-black/10 bg-[#fafbfc] p-2 leading-relaxed">
            Gentile <span className="rounded bg-[#eef0ff] px-1 text-[#4e40d3]">{"{nome}"}</span>, le ricordiamo l&apos;appuntamento di{" "}
            <span className="rounded bg-[#eef0ff] px-1 text-[#4e40d3]">{"{data}"}</span> alle <span className="rounded bg-[#eef0ff] px-1 text-[#4e40d3]">{"{ora}"}</span>. Confermi dal link qui sotto.
          </div>
        </Card>
        <Card className="p-3" t="fascia">
          <div className="font-bold">Fascia oraria degli invii</div>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className="rounded border border-black/10 px-1.5 py-0.5">09:00</span>–<span className="rounded border border-black/10 px-1.5 py-0.5">19:00</span>
          </div>
          <div className="mt-1.5 text-[9px] text-black/50">Dal lunedì al sabato.</div>
        </Card>
      </div>
    </Shell>
  );
}

export { SetupScreen, TeamScreen, ListinoScreen, PromemoriaScreen };
