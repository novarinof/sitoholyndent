import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import { features } from "@/components/features";
import Reveal from "@/components/motion/Reveal";

export const metadata: Metadata = { title: "Funzionalità" };

export default function FunzionalitaPage() {
  return (
    <>
      <PageHero
        eyebrow="Funzionalità"
        title="Ogni strumento dello studio, in un'unica app."
        subtitle="Dalla prima telefonata del paziente alla fattura: Holyndent accompagna ogni momento della giornata."
      />

      <Container className="space-y-6 pb-24 sm:space-y-10 sm:pb-32">
        {features.map((f, i) => (
          <Reveal key={f.id}>
          <section
            id={f.id}
            className="grid scroll-mt-24 items-center gap-10 rounded-[32px] bg-soft p-8 sm:p-12 md:grid-cols-2"
          >
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <div className="text-4xl">{f.icon}</div>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">{f.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{f.long}</p>
            </div>
            {/* Segnaposto per lo screenshot reale della funzionalità */}
            <div className="grid aspect-[4/3] place-items-center rounded-2xl border border-dashed border-brand-500/30 bg-white text-sm text-muted">
              Screenshot: {f.title}
            </div>
          </section>
          </Reveal>
        ))}

        <div className="pt-10 text-center">
          <Button href="/contatti">Vedi Holyndent dal vivo</Button>
        </div>
      </Container>
    </>
  );
}
