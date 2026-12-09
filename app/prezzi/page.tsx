import type { Metadata } from "next";
import { OG_DEFAULTS, SHOW_PRICING } from "@/lib/site";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import Reveal from "@/components/motion/Reveal";
import PricingPlans from "./PricingPlans";
import { FOUNDING } from "@/lib/pricing";
import { faqs } from "@/lib/faqs";
import JsonLd from "@/components/JsonLd";
import { breadcrumb, faqJsonLd, productJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Prezzi del gestionale per studi dentistici",
  description:
    "Prezzi pubblici di Holyndent: Base da 49 €, Essenziale da 129 € e Smart da 209 € al mese (IVA esclusa), Enterprise su misura. Attivazione gratuita sul piano Base per i nuovi studi.",
  alternates: { canonical: "/prezzi" },
  openGraph: { ...OG_DEFAULTS, title: "Prezzi del gestionale per studi dentistici | Holyndent", url: "/prezzi" },
  // Finché SHOW_PRICING è false la pagina si apre solo col link diretto e non va su Google.
  ...(SHOW_PRICING ? {} : { robots: { index: false, follow: false } }),
};

const steps = [
  { t: "Demo online", d: "45 minuti su dati di esempio: agenda, recall, preventivi e incassi, controllo di gestione." },
  { t: "Prova di 30 giorni", d: "Importiamo una prova dei tuoi pazienti: vedi il tuo studio dentro Holyndent." },
  { t: "Avvio in 2-3 settimane", d: "Migrazione completa, due sessioni di formazione e partenza in una giornata leggera." },
  { t: "Ti seguiamo per 90 giorni", d: "Ci sentiamo dopo 7, 30 e 90 giorni per sistemare ogni dettaglio." },
];


export default function PrezziPage() {
  // Con SHOW_PRICING false la pagina funziona col link diretto ma non è collegata dal sito. Vedi lib/site.ts.
  return (
    <>
      <JsonLd data={productJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumb("Prezzi", "/prezzi")} />
      <PageHero
        eyebrow="Prezzi"
        title="Prezzi chiari. Nessuna sorpresa."
        subtitle="Quattro piani chiari, dal primo gestionale allo studio con più sedi. Nel piano Smart l'AI è inclusa, non è un modulo a parte."
      />

      <Container className="pb-16">
        <PricingPlans />
      </Container>

      {/* Founding member */}
      <Container className="pb-24">
        <Reveal>
          <div className="grid items-center gap-8 rounded-[32px] bg-lime p-8 text-ink sm:p-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">Founding member</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                Per i primi {FOUNDING.total} studi: attivazione a metà prezzo e canone −30% per 24 mesi.
              </h2>
              <p className="mt-4 text-lg text-ink/75">
                In cambio ti chiediamo di raccontare la tua esperienza in un caso studio e di fare da
                referenza per altri colleghi.
              </p>
            </div>
            <div className="rounded-3xl bg-ink p-6 text-white">
              <div className="flex items-baseline justify-between">
                <span className="text-4xl font-bold tabular-nums">
                  {FOUNDING.active}
                  <span className="text-xl text-white/50">/{FOUNDING.total}</span>
                </span>
                <span className="text-sm text-white/60">studi già attivati</span>
              </div>
              <div
                className="mt-4 flex gap-1"
                role="img"
                aria-label={`${FOUNDING.active} posti su ${FOUNDING.total} già occupati`}
              >
                {Array.from({ length: FOUNDING.total }, (_, i) => (
                  <span key={i} className={`h-2 flex-1 rounded-full ${i < FOUNDING.active ? "bg-lime" : "bg-white/15"}`} />
                ))}
              </div>
              <p className="mt-3 text-sm text-white/60">
                Restano {FOUNDING.total - FOUNDING.active} posti.
              </p>
              <Button href="/contatti" variant="primary" className="mt-6 w-full">
                Candida il tuo studio →
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* Come funziona */}
      <section className="pb-24">
        <Container>
          <h2 className="text-center text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Come si parte</h2>
          <Reveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
            {steps.map((s, i) => (
              <div key={s.t} className="rounded-3xl border border-line p-6">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-ink text-sm font-semibold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.d}</p>
              </div>
            ))}
          </Reveal>
          <p className="mt-8 text-center text-muted">Presenti un collega? Per te un mese gratis.</p>
        </Container>
      </section>

      <section className="bg-soft py-24">
        <Container className="max-w-3xl">
          <h2 className="text-center text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Domande frequenti</h2>
          <div className="mt-12 divide-y divide-line rounded-3xl bg-white">
            {faqs.map((f) => (
              <details key={f.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                  {f.q}
                  <span className="ml-4 text-xl text-muted transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
