"use client";

import { useState } from "react";
import Button from "@/components/Button";

const plans = [
  {
    name: "Essenziale",
    who: "1-2 poltrone, fino a 4 utenti",
    monthly: 149,
    annual: 129,
    activation: "690",
    items: [
      "Agenda, pazienti e cartella clinica",
      "Odontogramma e cartella parodontale",
      "Preventivi e fatture ai pazienti",
      "Modulistica con firma e anamnesi online",
    ],
    highlight: false,
  },
  {
    name: "Smart",
    who: "Fino a 4 poltrone, 10 utenti",
    monthly: 239,
    annual: 209,
    activation: "990",
    items: [
      "Tutto Essenziale, più:",
      "AI inclusa: trascrizione della visita, bozze di piani e preventivi, lettura fatture di acquisto",
      "Recall e comunicazioni ai pazienti",
      "WhatsApp: 300 conversazioni al mese",
      "Percorso pazienti, analisi e magazzino",
    ],
    highlight: true,
  },
  {
    name: "Clinic",
    who: "5+ poltrone o più sedi, utenti illimitati",
    monthly: 399,
    annual: 349,
    activation: "1.490",
    items: ["Tutto Smart, più:", "Più sedi", "API", "Account manager dedicato", "Migrazione dedicata"],
    highlight: false,
  },
];

export default function PricingPlans() {
  const [annual, setAnnual] = useState(true);

  return (
    <>
      <div className="mb-10 flex justify-center">
        <div role="group" aria-label="Periodo di fatturazione" className="inline-flex rounded-full bg-soft p-1">
          {[
            { v: false, l: "Mensile" },
            { v: true, l: "Annuale" },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              aria-pressed={annual === o.v}
              onClick={() => setAnnual(o.v)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                annual === o.v ? "bg-ink text-white" : "text-muted hover:text-ink"
              }`}
            >
              {o.l}
              {o.v && <span className="ml-1.5 text-xs opacity-70">risparmi ~13%</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`flex flex-col rounded-[28px] p-8 ${p.highlight ? "bg-ink text-white" : "bg-soft"}`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">{p.name}</h2>
              {p.highlight && (
                <span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink">Consigliato</span>
              )}
            </div>
            <p className={`mt-2 ${p.highlight ? "text-white/70" : "text-muted"}`}>{p.who}</p>
            <div className="mt-8 flex items-baseline gap-1">
              <span className="text-5xl font-bold tracking-[-0.03em] tabular-nums">
                {annual ? p.annual : p.monthly} €
              </span>
              <span className={p.highlight ? "text-white/60" : "text-muted"}>/mese</span>
            </div>
            <p className={`mt-2 text-sm ${p.highlight ? "text-white/60" : "text-muted"}`}>
              IVA esclusa{annual ? ", con fatturazione annuale" : ""}
            </p>
            <ul className="mt-8 flex-1 space-y-3">
              {p.items.map((i) => (
                <li key={i} className="flex gap-3">
                  <span className={p.highlight ? "text-lime" : "text-brand-600"}>✓</span>
                  {i}
                </li>
              ))}
            </ul>
            <div
              className={`mt-8 rounded-2xl p-4 text-sm ${p.highlight ? "bg-white/5 text-white/80" : "bg-white text-muted"}`}
            >
              Attivazione e migrazione: <strong className={p.highlight ? "text-white" : "text-ink"}>{p.activation} €</strong>{" "}
              una tantum, anche in 3 rate
            </div>
            <Button href="/contatti" variant={p.highlight ? "primary" : "dark"} className="mt-6 w-full">
              Richiedi una demo
            </Button>
          </div>
        ))}
      </div>
    </>
  );
}
