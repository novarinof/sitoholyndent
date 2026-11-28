import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/site";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import DemoForm from "./DemoForm";

export const metadata: Metadata = {
  title: "Richiedi una demo",
  description:
    "Richiedi una demo online di 45 minuti di Holyndent, il gestionale cloud per studi dentistici nato con l'AI, e prova 30 giorni con i tuoi pazienti.",
  alternates: { canonical: "/contatti" },
  openGraph: { ...OG_DEFAULTS, title: "Richiedi una demo | Holyndent", url: "/contatti" },
};

export default function ContattiPage() {
  return (
    <>
      <PageHero
        eyebrow="Contatti"
        title="Richiedi una demo gratuita."
        subtitle="Compila il modulo: ti ricontattiamo per fissare una demo online di 45 minuti. Poi puoi provare Holyndent per 30 giorni con i tuoi pazienti."
      />

      <Container className="pb-24 sm:pb-32">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="rounded-[28px] bg-soft p-8 sm:p-10 lg:col-span-3">
            <DemoForm />
          </div>
          <aside className="space-y-6 lg:col-span-2">
            {[
              { t: "Email", v: "info@holyndent.it" },
              { t: "Telefono", v: "+39 000 000 0000" },
              { t: "Orari", v: "Lun–Ven, 9:00–18:00" },
            ].map((c) => (
              <div key={c.t} className="rounded-3xl border border-line p-6">
                <div className="text-sm text-muted">{c.t}</div>
                <div className="mt-1 text-lg font-medium">{c.v}</div>
              </div>
            ))}
            <p className="text-xs text-muted">* Recapiti segnaposto, da sostituire con quelli reali.</p>
          </aside>
        </div>
      </Container>
    </>
  );
}
