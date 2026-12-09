"use client";

/** Schermate dei video su preventivi, incassi, comunicazione, magazzino e analisi (dati di esempio). */
import { Icon } from "../AppUI";
import { Btn, Card, ConversioniScreen, DashboardScreen, Kpi, Pill, Title } from "../screens/Screens";
import Typed from "./Typed";
import { Patient } from "./screens-daily";
import { ANALISI, COM, Field, Later, Modal, PAZ, Shell, Toggle, type P } from "./screens-setup";

/* ---------------- 9. Fare un preventivo ---------------- */

function PreventivoScreen({ s }: P) {
  const voci = [
    ["36", "Otturazione in composito", "120 €"],
    ["46", "Devitalizzazione pluriradicolare", "350 €"],
    ["—", "Seduta di igiene orale professionale", "90 €"],
  ];
  if (s === 0)
    return (
      <Patient tab="Preventivi e fatture" alerts={false}>
        <Card className="p-3 text-[10px]">
          <div className="flex items-center justify-between text-[11px] font-bold">
            Preventivi
            <Btn primary t="new">
              + Nuovo preventivo
            </Btn>
          </div>
          {[
            ["Preventivo 1840", "Accettato", "650 €", "03/05/2026"],
            ["Preventivo 1987", "Accettato", "80 €", "12/09/2026"],
          ].map(([n, st, v, d]) => (
            <div key={n} className="mt-2 flex items-center gap-3 border-t border-black/5 pt-2">
              <b className="flex-1">{n}</b>
              <span className="text-black/45">{d}</span>
              <Pill tone="green">{st}</Pill>
              <b className="w-14 text-right">{v}</b>
            </div>
          ))}
        </Card>
      </Patient>
    );
  return (
    <Patient tab="Preventivi e fatture" alerts={false}>
      <div className="grid grid-cols-[1.5fr_1fr] gap-2 text-[10px]">
        <Card className="p-3" t="voci">
          <div className="flex items-center justify-between text-[11px] font-bold">
            Preventivo 2031
            {s >= 4 ? (
              <span data-t="status">
                <Pill tone="green">Accettato ✓</Pill>
              </span>
            ) : (
              <Pill tone="gray">Bozza</Pill>
            )}
          </div>
          <div className="mt-2 grid grid-cols-[34px_1fr_54px] border-b border-black/10 pb-1 text-[8px] font-semibold uppercase tracking-wide text-black/45">
            <span>Dente</span>
            <span>Prestazione</span>
            <span className="text-right">Prezzo</span>
          </div>
          {voci.map(([d, p, v], n) => (
            <div key={p} className={`grid grid-cols-[34px_1fr_54px] items-center border-b border-black/5 py-1.5 ${s === 1 ? "academy-fade" : ""}`} style={s === 1 ? { animationDelay: `${0.6 + n * 0.9}s` } : undefined}>
              <span className="font-bold text-[#4e40d3]">{d}</span>
              <span>{s === 1 ? <Typed text={p} delay={600 + n * 900} speed={22} /> : p}</span>
              <span className="text-right font-semibold">{v}</span>
            </div>
          ))}
          <div className="mt-2 flex justify-between text-[12px] font-bold">
            Totale <span>560 €</span>
          </div>
        </Card>
        <div className="space-y-2">
          <Card className="p-3" t="rate">
            <div className="text-[11px] font-bold">Pagamento</div>
            <div className="mt-1.5 space-y-1">
              {["Unica soluzione", "In 3 rate mensili", "Finanziamento"].map((x) => {
                const sel = x === "In 3 rate mensili" && s >= 3;
                const pending = x === "In 3 rate mensili" && s === 2;
                return (
                  <div key={x} className={`flex items-center gap-2 rounded-md border px-2 py-1.5 ${sel ? "border-[#4e40d3] bg-[#f6f5ff]" : "border-black/10"}`}>
                    {pending ? (
                      <Later before={<span className="h-3 w-3 rounded-full border-2 border-black/25" />}>
                        <span className="h-3 w-3 rounded-full border-2 border-[#4e40d3] bg-[#4e40d3] shadow-[inset_0_0_0_2px_white]" />
                      </Later>
                    ) : (
                      <span className={`h-3 w-3 rounded-full border-2 ${sel ? "border-[#4e40d3] bg-[#4e40d3] shadow-[inset_0_0_0_2px_white]" : "border-black/25"}`} />
                    )}
                    {x}
                    {x === "In 3 rate mensili" && <span className="ml-auto text-black/45">3 × 186,67 €</span>}
                  </div>
                );
              })}
            </div>
          </Card>
          <Card className="space-y-1.5 p-3">
            <div className="text-[11px] font-bold">Firma del paziente</div>
            {s >= 3 ? (
              <div className={`grid place-items-center rounded-md border border-black/10 bg-[#fafbfc] ${s >= 4 ? "h-8" : "h-12"}`}>
                <Later delay={s === 3 ? 1500 : 0} before={<span className="text-black/30">Firma qui</span>}>
                  <svg viewBox="0 0 120 30" className="academy-fade h-8 w-28" fill="none" stroke="#121828" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
                    <path d="M4 22c8-14 12-16 14-8s-2 10 4 2 10-14 12-6-4 12 4 6 8-10 12-4 6 6 12 0 10-8 14-2 8 4 14-2 12-6 20-4" />
                  </svg>
                </Later>
              </div>
            ) : (
              <div className="grid h-12 place-items-center rounded-md border border-dashed border-black/15 text-black/30">Firma qui</div>
            )}
            <div className="grid grid-cols-2 gap-1.5 text-center text-[9px] font-semibold">
              <span data-t="sign" className="rounded-md bg-[#4e40d3] py-1.5 text-white">
                Firma in studio
              </span>
              <span className="rounded-md border border-black/10 py-1.5">Invia su WhatsApp</span>
            </div>
          </Card>
          {s >= 4 && (
            <div className="academy-fade rounded-lg bg-[#e8f7ee] px-2.5 py-1.5 text-[#166534]">
              Piano di trattamento creato · 3 rate nello scadenzario
            </div>
          )}
        </div>
      </div>
    </Patient>
  );
}

/* ---------------- 10. Incassare e fatturare ---------------- */

function ScadenzarioTable({ paid = false }: { paid?: boolean }) {
  const rows = [
    ["Fabrizio Leone", "FT-2026-1268 · 10/10/2026", "668 €", "49gg"],
    ["Martina Moretti", "FT-2026-1301 · 17/10/2026", "95 €", "42gg"],
    ["Roberto Santoro", "FT-2026-1339 · 24/10/2026", "167 €", "35gg"],
    ["Federica Rossi", "FT-2026-1365 · 31/10/2026", "231 €", "28gg"],
    ["Simone Greco", "FT-2026-1402 · 07/11/2026", "440 €", "21gg"],
    ["Elisa Rizzo", "FT-2026-1438 · 14/11/2026", "59 €", "14gg"],
    ["Paola Fabbri", "FT-2026-1467 · 21/11/2026", "71 €", "7gg"],
  ];
  return (
    <Shell active="Pazienti" sub={PAZ} subActive={2}>
      <Title t="Scadenzario" s="Chi deve ancora pagare, e da quanto" />
      <div className="mt-3 grid grid-cols-3 gap-2">
        <Kpi l="Da incassare" v={paid ? "6.152 €" : "6.820 €"} />
        <Kpi l="Pazienti in ritardo" v={paid ? "13" : "14"} />
        <Kpi l="Più vecchio" v={paid ? "42 giorni" : "49 giorni"} />
      </div>
      <Card className="mt-2 overflow-hidden text-[10px]">
        <div className="grid grid-cols-[1.3fr_1.5fr_0.7fr_0.7fr_0.6fr] bg-amber-50 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-wide text-amber-700">
          <span>Paziente</span>
          <span>Documento</span>
          <span className="text-right">Da incassare</span>
          <span className="text-center">Dall&apos;emissione</span>
          <span />
        </div>
        {rows.map(([n, d, v, g], i) => (
          <div
            key={n}
            data-t={i === 0 ? "row-0" : undefined}
            className={`grid grid-cols-[1.3fr_1.5fr_0.7fr_0.7fr_0.6fr] items-center border-t border-black/5 px-3 py-1.5 transition-all duration-500 ${i === 0 && paid ? "bg-[#e8f7ee] opacity-40" : ""}`}
          >
            <span className="font-semibold">{n}</span>
            <span className="text-black/50">{d}</span>
            <span className="text-right font-bold">{v}</span>
            <span className="text-center">
              <Pill tone="red">{g}</Pill>
            </span>
            <span className="text-right font-semibold text-[#4e40d3]">{i === 0 && paid ? <span className="text-[#16a34a]">Incassato ✓</span> : "Incassa →"}</span>
          </div>
        ))}
      </Card>
    </Shell>
  );
}

function IncassoScreen({ s }: P) {
  if (s === 6)
    return (
      <Later delay={2200} before={<ScadenzarioTable />}>
        <ScadenzarioTable paid />
      </Later>
    );
  const modal =
    s >= 1 && s <= 3 ? (
      <Modal title="Incassa · Mario Rossi" w={360}>
        <Field label="Importo" value="120,00 €" />
        <div>
          <div className="mb-1 text-[9px] font-semibold text-black/55">Metodo di pagamento</div>
          <div data-t="metodo" className="grid grid-cols-3 gap-1.5 text-center text-[9px] font-semibold">
            {["POS", "Contanti", "Bonifico"].map((x) => {
              const on = x === "POS" && s >= 2;
              return (
                <span key={x} className={`rounded-md border py-1.5 ${on ? "border-[#4e40d3] bg-[#eef0ff] text-[#4e40d3]" : "border-black/10 text-black/55"}`}>
                  {x === "POS" && s === 1 ? <Later before="POS">✓ POS</Later> : on ? "✓ POS" : x}
                </span>
              );
            })}
          </div>
        </div>
        <div data-t="ts" className="space-y-1.5 rounded-lg bg-[#f4f5f8] p-2.5">
          <div className="flex items-center gap-2">
            <Toggle on />
            Emetti fattura sanitaria (esente IVA, bollo automatico)
          </div>
          <div className="flex items-center gap-2">
            <Toggle on />
            Invia la spesa al Sistema TS
          </div>
        </div>
        <div className="flex justify-end gap-1.5 pt-1">
          <Btn>Annulla</Btn>
          <Btn primary t="confirm">
            Conferma incasso
          </Btn>
        </div>
      </Modal>
    ) : null;
  return (
    <Patient tab="Preventivi e fatture" alerts={false} overlay={modal}>
      <div className="grid grid-cols-2 gap-2 text-[10px]">
        <Card className="p-3">
          <div className="text-[11px] font-bold">Da incassare</div>
          {s < 4 ? (
            <div className="mt-2 flex items-center gap-2 border-t border-black/5 pt-2">
              <span className="flex-1">
                <b>Otturazione 36</b>
                <span className="block text-[9px] text-black/45">eseguita oggi · Bianchi Laura</span>
              </span>
              <b>120 €</b>
              <Btn primary t="incassa">
                Incassa
              </Btn>
            </div>
          ) : (
            <div className="mt-2 border-t border-black/5 pt-2 text-black/45">Niente da incassare ✓</div>
          )}
        </Card>
        <Card className="p-3" t={s >= 4 ? "fattura" : undefined}>
          <div className="text-[11px] font-bold">Fatture</div>
          {s >= 4 && (
            <div className="academy-fade mt-2 rounded-lg border border-[#4e40d3]/30 bg-[#f6f5ff] p-2.5">
              <div className="flex items-center justify-between">
                <b>FT-2026-1502</b>
                <b>120,00 €</b>
              </div>
              <div className="text-[9px] text-black/50">06/12/2026 · Pagata con POS</div>
              <div className="mt-1.5 flex flex-wrap gap-1">
                <Pill tone="green">Inviata al Sistema TS</Pill>
                <Pill tone="gray">PDF</Pill>
                <Pill tone="indigo">Invia al paziente</Pill>
              </div>
            </div>
          )}
          {[
            ["FT-2026-1290", "650,00 €", "15/10/2026"],
            ["FT-2026-0844", "80,00 €", "12/06/2026"],
          ].map(([n, v, d]) => (
            <div key={n} className="mt-2 flex items-center justify-between border-t border-black/5 pt-2">
              <span>
                <b>{n}</b> <span className="text-black/45">· {d}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Pill tone="green">TS ✓</Pill>
                <b>{v}</b>
              </span>
            </div>
          ))}
        </Card>
      </div>
    </Patient>
  );
}

/* ---------------- 11. Campagne di richiamo ---------------- */

function CampagnaScreen({ s }: P) {
  const head = (
    <>
      <Title t="Comunicazioni" s="Campagne, automazioni e storico messaggi" />
      <div className="mt-2 flex gap-1 text-[9px]">
        {COM.map((t) => (
          <span key={t} className={`rounded-md px-2 py-1 ${t === "Campagne" ? "border border-black/10 bg-white font-semibold" : "text-black/50"}`}>
            {t}
          </span>
        ))}
      </div>
    </>
  );
  if (s === 0 || s === 5)
    return (
      <Shell active="Comunicazioni">
        {head}
        <div className="mt-2 flex justify-end">
          <Btn primary t="new">
            + Nuova campagna
          </Btn>
        </div>
        <Card className="mt-2 overflow-hidden text-[10px]" t={s === 5 ? "results" : undefined}>
          <div className="grid grid-cols-[2fr_0.8fr_0.8fr_1fr] bg-[#f4f5f8] px-3 py-1.5 text-[8px] font-semibold uppercase tracking-wide text-black/50">
            <span>Campagna</span>
            <span className="text-right">Inviati</span>
            <span className="text-right">Letti</span>
            <span className="text-right">Appuntamenti presi</span>
          </div>
          {[
            ...(s === 5 ? [["Richiamo igiene · dicembre", "104", "91", "17", true]] : []),
            ["Controllo annuale · ottobre", "62", "55", "9", false],
            ["Sbiancamento · estate", "140", "118", "12", false],
          ].map(([n, a, b, c, isNew]) => (
            <div key={n as string} className={`grid grid-cols-[2fr_0.8fr_0.8fr_1fr] items-center border-t border-black/5 px-3 py-2 ${isNew ? "academy-fade bg-[#f6f5ff]" : ""}`}>
              <b>{n}</b>
              <span className="text-right">{a}</span>
              <span className="text-right">{b}</span>
              <span className="text-right font-bold text-[#16a34a]">{c}</span>
            </div>
          ))}
        </Card>
      </Shell>
    );
  const text =
    "Ciao {nome}, è passato un po' dalla tua ultima pulizia dei denti. Ti va di fissare un appuntamento? Puoi prenotare dal link qui sotto o rispondere a questo messaggio.";
  return (
    <Shell active="Comunicazioni">
      {head}
      <div className="mt-2 grid grid-cols-[1fr_1.2fr] gap-2 text-[10px]">
        <Card className="space-y-1.5 p-3">
          <div className="text-[11px] font-bold">A chi scrivere</div>
          {[
            ["Igiene scaduta da più di 6 mesi", "128 pazienti"],
            ["Preventivo in attesa da 30 giorni", "41 pazienti"],
            ["Nessuna visita da 12 mesi", "186 pazienti"],
          ].map(([t, n], i) => {
            const sel = i === 0 && s >= 2;
            return (
              <div key={t} data-t={i === 0 ? "segment" : undefined} className={`rounded-md border px-2 py-1.5 ${sel ? "border-[#4e40d3] bg-[#f6f5ff]" : "border-black/10"}`}>
                <b>{t}</b>
                <span className="block text-[9px] text-black/45">{n}</span>
              </div>
            );
          })}
          {s >= 2 && (
            <div data-t="consent" className="academy-fade rounded-md bg-[#e8f7ee] p-2 text-[#166534]">
              <b>104 pazienti</b> hanno dato il consenso ai messaggi. Gli altri 24 non riceveranno nulla.
            </div>
          )}
        </Card>
        <Card className="p-3">
          <div className="flex items-center justify-between text-[11px] font-bold">
            Messaggio
            <span data-t="ai" className="rounded-md border border-black/10 px-2 py-1 text-[9px] font-semibold text-[#4e40d3]">
              ✦ Aiutami a scrivere
            </span>
          </div>
          <div className="mt-1.5 min-h-[84px] rounded-md border border-black/10 bg-[#fafbfc] p-2 leading-relaxed">
            {s === 3 ? <Typed text={text} delay={1600} speed={18} /> : s > 3 ? text : <span className="text-black/30">Scrivi il messaggio…</span>}
          </div>
          {s >= 4 && (
            <div className="academy-fade mt-2">
              <div className="text-[9px] font-semibold text-black/55">Anteprima per Giulia Russo</div>
              <div className="mt-1 rounded-lg rounded-tl-none bg-[#d9fdd3] p-2">Ciao Giulia, è passato un po&apos; dalla tua ultima pulizia dei denti…</div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-black/50">Invio: domani alle 10:00 · WhatsApp</span>
                <Btn primary t="send">
                  Programma invio
                </Btn>
              </div>
            </div>
          )}
          <div className="mt-2 text-[8px] text-black/40">Ogni messaggio contiene il link per non ricevere più comunicazioni.</div>
        </Card>
      </div>
    </Shell>
  );
}

/* ---------------- 12. Magazzino ---------------- */

const ACQ = ["Fornitori", "Magazzino", "Fatture di acquisto", "Ordini e arrivi"];

function MagazzinoScreen({ s }: P) {
  if (s === 0) return <DashboardScreen />;
  const restocked = s >= 4;
  const items: [string, string, string, string, "red" | "amber" | "green"][] = [
    ["Guanti nitrile M", "Monouso", restocked ? "22 conf." : "2 conf.", "10", restocked ? "green" : "red"],
    ["Composito A2", "Conservativa", "1 sir.", "4", "red"],
    ["Anestetico articaina", "Farmaci", "6 tub.", "10", "amber"],
    ["Frese diamantate", "Strumenti", "24 pz", "10", "green"],
    ["Mascherine FFP2", "Monouso", "180 pz", "50", "green"],
    ["Alginato per impronte", "Protesi", "3 conf.", "2", "green"],
  ];
  const overlay =
    s === 3 ? (
      <Modal title="Carico di magazzino" w={340}>
        <Field label="Articolo" value="Guanti nitrile M" />
        <div className="grid grid-cols-2 gap-2">
          <Field label="Quantità" value="20 conf." typed />
          <Field label="Lotto" value="L2412-08" typed delay={1500} />
        </div>
        <Field label="Fornitore" value="Forniture Dentali Rossi" />
        <div className="flex justify-end gap-1.5 pt-1">
          <Btn>Annulla</Btn>
          <Btn primary t="save">
            Salva carico
          </Btn>
        </div>
      </Modal>
    ) : s === 5 ? (
      <div className="academy-fade absolute bottom-6 right-8 z-10 w-[250px] rounded-[18px] border-[6px] border-[#121828] bg-white p-3 text-[10px] shadow-2xl" data-t="tablet">
        <div className="text-[11px] font-bold">Prelievo materiale</div>
        <div className="text-[9px] text-black/45">Postazione magazzino · Poltrona 2</div>
        <div className="mt-2 grid h-14 place-items-center rounded-lg bg-[#121828]">
          <svg viewBox="0 0 120 30" className="h-8 w-28" aria-hidden>
            {Array.from({ length: 30 }, (_, i) => (
              <rect key={i} x={i * 4} y="2" width={i % 3 === 0 ? 2.5 : 1.2} height="26" fill="white" />
            ))}
            <rect x="0" y="14" width="120" height="1.5" fill="#ef4444" className="animate-pulse" />
          </svg>
        </div>
        <Later delay={1600} before={<div className="mt-2 text-center text-black/45">Avvicina il codice a barre…</div>}>
          <div className="academy-fade mt-2 rounded-md bg-[#e8f7ee] p-2 text-[#166534]">
            <b>Composito A2</b> · −1 siringa
            <span className="block text-[9px]">Scaricato da Marta Ricci ✓</span>
          </div>
        </Later>
      </div>
    ) : null;
  return (
    <Shell active="Acquisti" sub={ACQ} subActive={1} overlay={overlay}>
      <Title t="Magazzino" s="Articoli, scorte, lotti e scadenze" right={<><Btn>Inventario</Btn><Btn primary t="carico">+ Carico</Btn></>} />
      <div className="mt-3 grid grid-cols-3 gap-2">
        <Kpi l="Articoli" v="214" />
        <Kpi l="Sotto scorta" v={restocked ? "1" : "2"} d="da riordinare" tone="red" />
        <Kpi l="Valore a magazzino" v={restocked ? "9.080 €" : "8.940 €"} />
      </div>
      <Card className="mt-2 overflow-hidden text-[10px]">
        <div className="grid grid-cols-[1.6fr_1fr_0.8fr_0.8fr_0.8fr] bg-[#f4f5f8] px-3 py-1.5 text-[8px] font-semibold uppercase tracking-wide text-black/50">
          <span>Articolo</span>
          <span>Categoria</span>
          <span className="text-right">Disponibile</span>
          <span className="text-right">Scorta min.</span>
          <span className="text-right">Stato</span>
        </div>
        {items.map(([n, c, q, m, t], i) => (
          <div key={n} data-t={i === 0 ? "row-0" : undefined} className={`grid grid-cols-[1.6fr_1fr_0.8fr_0.8fr_0.8fr] items-center border-t border-black/5 px-3 py-1.5 ${i === 0 && s === 4 ? "academy-fade bg-[#e8f7ee]" : ""}`}>
            <span className="font-semibold">{n}</span>
            <span className="text-black/50">{c}</span>
            <span className="text-right font-bold">{q}</span>
            <span className="text-right text-black/50">{m}</span>
            <span className="text-right">
              <Pill tone={t}>{t === "red" ? "Sotto scorta" : t === "amber" ? "In esaurimento" : "Ok"}</Pill>
            </span>
          </div>
        ))}
      </Card>
    </Shell>
  );
}

/* ---------------- 13. I numeri dello studio ---------------- */

function AnalisiScreen({ s }: P) {
  if (s === 0) return <DashboardScreen />;
  if (s >= 4) return s === 4 ? <Later delay={1450} before={<MeseScreen s={3} />}><ConversioniScreen /></Later> : <ConversioniScreen />;
  return <MeseScreen s={s} />;
}

function MeseScreen({ s }: P) {
  const q = "Quanto abbiamo speso di laboratorio quest'anno?";
  return (
    <Shell active="Analisi" sub={ANALISI} subActive={0}>
      <Title t="Il mese" s="Novembre 2026 · confronto con ottobre" />
      <div className="mt-3 grid grid-cols-3 gap-2" data-t="kpi">
        <Kpi l="Produzione" v="52.400 €" d="+6,2%" tone="green" />
        <Kpi l="Incassato" v="41.950 €" d="+3,1%" tone="green" />
        <Kpi l="Costi" v="18.300 €" d="+1,4%" tone="red" />
        <Kpi l="Margine" v="23.650 €" d="+5,0%" tone="green" />
        <Kpi l="Nuovi pazienti" v="22" d="+4" tone="green" />
        <Kpi l="Preventivi accettati" v="61%" d="52 su 85" />
      </div>
      <Card className="mt-2 p-3 text-[10px]">
        <div className="flex items-center gap-2 text-[11px] font-bold">
          <Icon d="M4 5h16v11H9l-5 4z" className="h-3.5 w-3.5 text-[#4e40d3]" />
          Chiedi ai tuoi numeri
        </div>
        <div data-t="ask" className="mt-1.5 flex items-center gap-2 rounded-md border border-black/15 bg-white px-2 py-1.5">
          <span className="flex-1">{s === 2 ? <Typed text={q} delay={900} speed={35} /> : s > 2 ? q : <span className="text-black/30">Scrivi una domanda…</span>}</span>
          <Btn primary>Chiedi</Btn>
        </div>
        {s >= 3 && (
          <div data-t="answer" className="academy-fade mt-2 rounded-lg bg-[#f6f5ff] p-2.5 leading-relaxed">
            Da gennaio a novembre avete speso <b>21.480 €</b> di laboratorio, il <b>9% in meno</b> dello stesso periodo dell&apos;anno scorso. Il mese più alto è stato marzo (2.940 €).
            <span className="mt-1 block text-[8px] text-black/45">Calcolato dalle fatture di acquisto registrate.</span>
          </div>
        )}
      </Card>
    </Shell>
  );
}

export { PreventivoScreen, IncassoScreen, CampagnaScreen, MagazzinoScreen, AnalisiScreen };
