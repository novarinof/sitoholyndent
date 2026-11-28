import type { Metadata } from "next";
import { BOOKING_URL, CONTACT_EMAIL, OG_DEFAULTS } from "@/lib/site";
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
            <div className="rounded-3xl bg-ink p-7 text-white">
              <h2 className="text-2xl font-bold tracking-tight">Scegli tu giorno e orario.</h2>
              <p className="mt-2 text-white/70">
                Prenota direttamente una call nel nostro calendario: 45 minuti online, senza impegno.
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-ink transition hover:bg-lime-600"
              >
                Prenota una call →
              </a>
            </div>
            <div className="rounded-3xl border border-line p-6">
              <div className="text-sm text-muted">Email</div>
              <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 block text-lg font-medium hover:underline">
                {CONTACT_EMAIL}
              </a>
            </div>
            <div className="rounded-3xl border border-line p-6">
              <div className="text-sm text-muted">Orari</div>
              <div className="mt-1 text-lg font-medium">Lun–Ven, 9:00–18:00</div>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
