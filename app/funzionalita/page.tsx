import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/site";
import Link from "next/link";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import LaptopFrame from "@/components/LaptopFrame";
import WindowFrame from "@/components/WindowFrame";
import { features } from "@/components/features";
import Reveal from "@/components/motion/Reveal";
import JsonLd from "@/components/JsonLd";
import { breadcrumb } from "@/lib/jsonld";
import CampaignFocus from "@/components/CampaignFocus";
import ManagementFocus from "@/components/ManagementFocus";

const focus: Record<string, { t: string; C: () => React.ReactElement }> = {
  comunicazione: { t: "Una campagna di richiamo, dall'inizio alla fine", C: CampaignFocus },
  analisi: { t: "Il mese dello studio, in un colpo d'occhio", C: ManagementFocus },
};

export const metadata: Metadata = {
  title: "Funzionalità del gestionale per studi dentistici",
  description:
    "Agenda per poltrona, cartella clinica con odontogramma interattivo, preventivi, fatture e scadenzario incassi, recall e campagne con l'AI, magazzino e analisi: tutte le funzionalità di Holyndent.",
  alternates: { canonical: "/funzionalita" },
  openGraph: { ...OG_DEFAULTS, title: "Funzionalità del gestionale per studi dentistici | Holyndent", url: "/funzionalita" },
};

export default function FunzionalitaPage() {
  return (
    <>
      <JsonLd data={breadcrumb("Funzionalità", "/funzionalita")} />
      <PageHero
        eyebrow="Funzionalità"
        title="Ogni strumento dello studio, in un'unica app."
        subtitle="Dalla prima visita al pacchetto per il commercialista: sette aree che lavorano insieme, con l'AI dove serve davvero."
      />

      {/* Indice delle aree */}
      <Container className="pb-12">
        <nav className="flex flex-wrap justify-center gap-2">
          {features.map((f) => (
            <Link
              key={f.id}
              href={`#${f.id}`}
              className="rounded-full border border-line px-4 py-2 text-sm font-medium text-muted transition hover:border-ink hover:bg-lime hover:text-ink"
            >
              {f.title}
            </Link>
          ))}
        </nav>
      </Container>

      <Container className="space-y-6 pb-24 sm:space-y-10 sm:pb-32">
        {features.map((f, i) => {
          const [main, ...extra] = f.screens;
          return (
            <Reveal key={f.id}>
              <section id={f.id} className="scroll-mt-24 rounded-[32px] bg-soft p-6 sm:p-12">
                <div className="grid items-start gap-10 lg:grid-cols-5">
                  <div className={main ? "lg:col-span-2" : "lg:col-span-5 lg:max-w-3xl"}>
                    <p className="eyebrow">{String(features.indexOf(f) + 1).padStart(2, "0")} · Area</p>
                    <h2 className="mt-6 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{f.title}</h2>
                    <p className="mt-4 text-lg leading-relaxed text-muted">{f.intro}</p>
                    <ul className="mt-8 space-y-3">
                      {f.bullets.map((b) => (
                        <li key={b} className="flex gap-3 leading-relaxed">
                          <span className="mt-0.5 font-bold">✓</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                    {f.soon && (
                      <div className="mt-8 rounded-2xl border border-line bg-white p-5">
                        <span className="rounded-full bg-lime px-2.5 py-0.5 text-xs font-semibold text-ink">
                          In arrivo
                        </span>
                        <ul className="mt-3 space-y-2 text-muted">
                          {f.soon.map((x) => (
                            <li key={x}>{x}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                  {main && (
                    <div className={`lg:col-span-3 ${i % 2 === 1 ? "lg:order-first" : ""}`}>
                      <LaptopFrame screen={main.screen} alt={main.alt} />
                      {extra.length > 0 && (
                        <div className={`mt-8 grid gap-5 ${extra.length > 1 ? "sm:grid-cols-2" : ""}`}>
                          {extra.map((s) => (
                            <WindowFrame key={s.screen} screen={s.screen} alt={s.alt} />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
                {focus[f.id] && (
                  <div className="mt-12 border-t border-line pt-10">
                    <p className="eyebrow">In azione</p>
                    <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em]">{focus[f.id].t}</h3>
                    <div className="mt-8 rounded-[28px] bg-[radial-gradient(80%_80%_at_70%_20%,#f4f4d6,#eceef3)] p-4 sm:p-8">
                      {(() => {
                        const C = focus[f.id].C;
                        return <C />;
                      })()}
                    </div>
                  </div>
                )}
              </section>
            </Reveal>
          );
        })}

        <div className="pt-10 text-center">
          <Button href="/contatti">Vedi Holyndent dal vivo</Button>
        </div>
      </Container>
    </>
  );
}
