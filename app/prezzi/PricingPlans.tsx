"use client";

import { useState } from "react";
import Button from "@/components/Button";
import { plans } from "@/lib/pricing";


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
              {o.v && <span className="ml-1.5 text-xs opacity-70">conviene</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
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
            {p.monthly !== null && p.annual !== null ? (
              <>
                <div className="mt-8 flex items-baseline gap-1">
                  <span className="whitespace-nowrap text-4xl font-bold tracking-[-0.03em] tabular-nums xl:text-5xl">
                    {annual ? p.annual : p.monthly} €
                  </span>
                  <span className={p.highlight ? "text-white/60" : "text-muted"}>/mese</span>
                </div>
                <p className={`mt-2 text-sm ${p.highlight ? "text-white/60" : "text-muted"}`}>
                  IVA esclusa{annual ? ", con fatturazione annuale" : ""}
                </p>
              </>
            ) : (
              <>
                <div className="mt-8 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-[-0.03em]">Su misura</span>
                </div>
                <p className={`mt-2 text-sm ${p.highlight ? "text-white/60" : "text-muted"}`}>
                  Prezzo in base alle esigenze dello studio
                </p>
              </>
            )}
            <ul className="mt-8 flex-1 space-y-3">
              {p.items.map((i) => (
                <li key={i} className="flex gap-3">
                  <span className={p.highlight ? "text-lime" : "text-ink"}>✓</span>
                  {i}
                </li>
              ))}
            </ul>
            <div
              className={`mt-8 rounded-2xl p-4 text-sm ${p.highlight ? "bg-white/5 text-white/80" : "bg-white text-muted"}`}
            >
              {p.activation ? (
                <>
                  Attivazione e migrazione:{" "}
                  <strong className={p.highlight ? "text-white" : "text-ink"}>{p.activation} €</strong> una tantum,
                  anche in 3 rate
                </>
              ) : (
                <strong className={p.highlight ? "text-white" : "text-ink"}>{p.activationNote}</strong>
              )}
            </div>
            <Button href={p.cta.href} variant={p.highlight ? "primary" : "dark"} className="mt-6 w-full">
              {p.cta.label}
            </Button>
          </div>
        ))}
      </div>
    </>
  );
}
