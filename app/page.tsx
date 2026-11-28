import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/Button";
import AppMockup from "@/components/AppMockup";
import { features } from "@/components/features";
import HeroIntro from "@/components/motion/HeroIntro";
import ScrollTilt from "@/components/motion/ScrollTilt";
import Reveal from "@/components/motion/Reveal";
import ScrollRevealText from "@/components/motion/ScrollRevealText";
import CountUp from "@/components/motion/CountUp";

export default function Home() {
  return (
    <>
      {/* HERO: grande titolo stile Apple */}
      <section className="relative overflow-hidden pt-20 sm:pt-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] bg-[radial-gradient(60%_60%_at_50%_0%,var(--color-brand-50),transparent)]" />
        <HeroIntro className="mx-auto w-full max-w-6xl px-5 text-center sm:px-8">
          <p data-hero-fade className="text-sm font-medium text-brand-600">
            Il gestionale per lo studio dentistico
          </p>
          <h1 className="mx-auto mt-5 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
            <span className="hero-line block overflow-hidden pb-[0.08em]">
              <span className="block">Il tuo studio.</span>
            </span>
            <span className="hero-line block overflow-hidden pb-[0.08em]">
              <span className="text-gradient block">Finalmente semplice.</span>
            </span>
          </h1>
          <p data-hero-fade className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Agenda, pazienti, preventivi e fatture in un unico posto. Holyndent ti fa risparmiare
            ore ogni settimana, così puoi dedicarti a ciò che conta davvero.
          </p>
          <div data-hero-fade className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contatti">Richiedi una demo gratuita</Button>
            <Button href="/funzionalita" variant="secondary">
              Scopri le funzionalità
            </Button>
          </div>
        </HeroIntro>

        <Container className="mt-16 sm:mt-24">
          <ScrollTilt>
            <AppMockup />
          </ScrollTilt>
        </Container>
      </section>

      {/* NUMERI */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal className="grid gap-10 text-center sm:grid-cols-3" stagger={0.15}>
            {[
              { to: 30, prefix: "-", suffix: "%", t: "appuntamenti saltati grazie ai promemoria automatici" },
              { to: 5, prefix: "", suffix: " ore", t: "risparmiate ogni settimana in segreteria" },
              { to: 1, prefix: "", suffix: " posto", t: "per tutti i dati dello studio, sempre accessibili" },
            ].map((s) => (
              <div key={s.t}>
                <CountUp
                  to={s.to}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  className="block text-5xl font-semibold tabular-nums tracking-tight sm:text-6xl"
                />
                <p className="mx-auto mt-3 max-w-[16rem] text-muted">{s.t}</p>
              </div>
            ))}
          </Reveal>
          <p className="mt-8 text-center text-xs text-muted/70">
            * Valori indicativi, da sostituire con dati reali.
          </p>
        </Container>
      </section>

      {/* FUNZIONALITÀ IN BREVE */}
      <section className="bg-soft py-24 sm:py-32">
        <Container>
          <Reveal className="max-w-2xl">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Tutto ciò che serve.
              <br />
              <span className="text-muted">Niente di superfluo.</span>
            </h2>
          </Reveal>
          <Reveal className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <Link
                key={f.id}
                href={`/funzionalita#${f.id}`}
                className="group rounded-3xl bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/5"
              >
                <div className="text-3xl">{f.icon}</div>
                <h3 className="mt-6 text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{f.short}</p>
                <span className="mt-6 inline-block text-sm font-medium text-brand-600 group-hover:underline">
                  Scopri di più →
                </span>
              </Link>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* SEZIONE D'IMPATTO SCURA */}
      <section className="bg-ink py-28 text-white sm:py-40">
        <Container className="text-center">
          <ScrollRevealText
            as="h2"
            text="Progettato insieme ai dentisti. Per lavorare come lavori tu."
            className="mx-auto max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl"
          />
          <p className="mx-auto mt-8 max-w-2xl text-lg text-white/70">
            Interfaccia pulita, nessun corso necessario. In pochi giorni tutto lo staff lo usa con
            naturalezza, dalla segreteria alla poltrona.
          </p>
        </Container>
      </section>

      {/* CTA FINALE */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
          <div className="rounded-[32px] bg-gradient-to-br from-brand-600 to-brand-700 px-8 py-16 text-center text-white sm:px-16 sm:py-24">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Pronto a semplificare il tuo studio?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">
              Prenota una demo gratuita: ti mostriamo Holyndent in 20 minuti, senza impegno.
            </p>
            <Button href="/contatti" variant="light" className="mt-10">
              Richiedi una demo
            </Button>
          </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
