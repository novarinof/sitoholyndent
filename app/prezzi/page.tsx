import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import Reveal from "@/components/motion/Reveal";

export const metadata: Metadata = { title: "Prezzi" };

const plans = [
  {
    name: "Start",
    price: "€ —",
    desc: "Per lo studio che inizia o con una sola poltrona.",
    items: ["1 poltrona", "Agenda e pazienti", "Cartella clinica", "Supporto via email"],
    highlight: false,
  },
  {
    name: "Studio",
    price: "€ —",
    desc: "La scelta più completa per lo studio in crescita.",
    items: [
      "Fino a 4 poltrone",
      "Tutto il piano Start",
      "Preventivi e fatturazione",
      "Promemoria automatici",
      "Supporto prioritario",
    ],
    highlight: true,
  },
  {
    name: "Clinica",
    price: "Su misura",
    desc: "Per cliniche e studi con più sedi.",
    items: ["Poltrone illimitate", "Più sedi", "Statistiche avanzate", "Referente dedicato"],
    highlight: false,
  },
];

const faqs = [
  {
    q: "Posso provare Holyndent prima di abbonarmi?",
    a: "Sì. Prenota una demo gratuita e ti mostriamo il gestionale con i casi del tuo studio.",
  },
  {
    q: "Posso importare i dati dal mio vecchio gestionale?",
    a: "Sì, ti aiutiamo noi a trasferire pazienti, appuntamenti e storico.",
  },
  {
    q: "C'è un vincolo di durata?",
    a: "Da definire. Questa risposta verrà aggiornata con le condizioni reali.",
  },
];

export default function PrezziPage() {
  return (
    <>
      <PageHero
        eyebrow="Prezzi"
        title="Semplice anche nel prezzo."
        subtitle="Piani chiari, senza costi nascosti. I prezzi definitivi saranno pubblicati a breve."
      />

      <Container className="pb-24">
        <Reveal className="grid gap-6 lg:grid-cols-3" stagger={0.12}>
          {plans.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-[28px] p-8 ${
                p.highlight ? "bg-ink text-white" : "bg-soft"
              }`}
            >
              {p.highlight && (
                <span className="mb-4 w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
                  Il più scelto
                </span>
              )}
              <h2 className="text-2xl font-semibold">{p.name}</h2>
              <p className={`mt-2 ${p.highlight ? "text-white/70" : "text-muted"}`}>{p.desc}</p>
              <div className="mt-8 text-5xl font-semibold tracking-tight">
                {p.price}
                {p.price.startsWith("€") && (
                  <span className={`text-base font-normal ${p.highlight ? "text-white/60" : "text-muted"}`}>
                    {" "}
                    /mese
                  </span>
                )}
              </div>
              <ul className="mt-8 flex-1 space-y-3">
                {p.items.map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className={p.highlight ? "text-mint" : "text-brand-600"}>✓</span>
                    {i}
                  </li>
                ))}
              </ul>
              <Button
                href="/contatti"
                variant={p.highlight ? "light" : "primary"}
                className="mt-10 w-full"
              >
                {p.name === "Clinica" ? "Contattaci" : "Richiedi una demo"}
              </Button>
            </div>
          ))}
        </Reveal>
      </Container>

      <section className="bg-soft py-24">
        <Container className="max-w-3xl">
          <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
            Domande frequenti
          </h2>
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
