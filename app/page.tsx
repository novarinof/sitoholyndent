import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/Button";
import LaptopFrame from "@/components/LaptopFrame";
import WindowFrame from "@/components/WindowFrame";
import { features } from "@/components/features";
import HeroIntro from "@/components/motion/HeroIntro";
import ScrollTilt from "@/components/motion/ScrollTilt";
import Reveal from "@/components/motion/Reveal";
import ScrollRevealText from "@/components/motion/ScrollRevealText";
import CountUp from "@/components/motion/CountUp";
import ProcessStory from "@/components/ProcessStory";
import SupportSection from "@/components/SupportSection";
import CampaignFocus from "@/components/CampaignFocus";
import ManagementFocus from "@/components/ManagementFocus";
import JsonLd from "@/components/JsonLd";
import { productJsonLd } from "@/lib/jsonld";

const facts = [
  { to: 3, suffix: " sedute", t: "di igiene recuperate al mese dai recall pagano l'abbonamento" },
  { to: 30, suffix: " giorni", t: "di prova con i pazienti del tuo studio importati" },
  { to: 100, suffix: "% cloud", t: "niente da installare, accessibile da ovunque" },
];

const aiQuestions = [
  "Quale dentista ha il margine più alto?",
  "Com'è andato il mese rispetto a ottobre?",
  "Quanti preventivi aspettano una risposta?",
];

export default function Home() {
  return (
    <>
      <JsonLd data={productJsonLd} />
      {/* HERO */}
      <section className="relative overflow-hidden pt-20 sm:pt-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] bg-[radial-gradient(60%_60%_at_50%_0%,#f4f4ec,transparent)]" />
        <HeroIntro className="mx-auto w-full max-w-6xl px-5 text-center sm:px-8">
          <p data-hero-fade className="eyebrow justify-center">
            Il gestionale cloud per studi dentistici nato con l'AI
          </p>
          <h1 className="mx-auto mt-5 max-w-4xl text-5xl font-bold leading-[1.05] tracking-[-0.035em] sm:text-7xl lg:text-[5.5rem]">
            <span className="hero-line block overflow-hidden pb-[0.08em]">
              <span className="block">Il tuo studio.</span>
            </span>
            <span className="hero-line block overflow-hidden pb-[0.08em]">
              <span className="block"><span className="marker">Finalmente semplice.</span></span>
            </span>
          </h1>
          <p data-hero-fade className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Agenda, cartella clinica, preventivi, incassi e recall in un unico posto, in cloud.
            Con l'AI inclusa nel piano, non come modulo a parte.
          </p>
          <div data-hero-fade className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contatti">Richiedi una demo gratuita →</Button>
            <Button href="/funzionalita" variant="secondary">
              Scopri le funzionalità
            </Button>
          </div>
        </HeroIntro>

        <Container className="mt-16 sm:mt-24">
          <ScrollTilt>
            <LaptopFrame
              src="/screens/01-home-dashboard.jpg"
              alt="La home di Holyndent: appuntamenti di oggi, incassi del mese, pazienti e cose da fare"
              priority
            />
          </ScrollTilt>
        </Container>
      </section>

      {/* NUMERI DEL PRODOTTO */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal className="grid gap-10 text-center sm:grid-cols-3" stagger={0.15}>
            {facts.map((s) => (
              <div key={s.t}>
                <CountUp
                  to={s.to}
                  suffix={s.suffix}
                  className="block whitespace-nowrap text-5xl font-bold tabular-nums tracking-[-0.03em] sm:text-2xl md:text-3xl lg:text-5xl"
                />
                <p className="mx-auto mt-3 max-w-[16rem] text-muted">{s.t}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* COME TI AIUTA: processi animati */}
      <section className="pb-24 sm:pb-32">
        <Container>
          <Reveal className="mb-14 grid items-end gap-6 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Come ti aiuta</p>
              <h2 className="mt-5 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                I tuoi processi.
                <br />
                <span className="font-semibold italic text-muted">Più leggeri, ogni giorno.</span>
              </h2>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-muted lg:justify-self-end">
              Tre momenti della giornata di uno studio, e come Holyndent li semplifica. Scorri per
              vederli.
            </p>
          </Reveal>
          <ProcessStory />
        </Container>
      </section>

      {/* ODONTOGRAMMA */}
      <section className="bg-soft py-24 sm:py-32">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center">Cartella clinica</p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.03em] sm:text-6xl">
              Ogni dente.
              <br />
              <span className="font-semibold italic text-muted">Tutta la sua storia.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              L'odontogramma interattivo mostra in un colpo d'occhio cosa è stato eseguito, cosa è
              preventivato e dove ci sono impianti. Dentatura permanente, mista, decidua e superfici.
            </p>
          </Reveal>
          <div className="mt-14 sm:mt-20">
            <ScrollTilt>
              <LaptopFrame src="/screens/05-odontogramma.jpg" alt="Odontogramma interattivo del paziente" />
            </ScrollTilt>
          </div>
        </Container>
      </section>

      {/* COMUNICAZIONE */}
      <section className="py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-2">
            <p className="eyebrow">Comunicazione</p>
            <h2 className="mt-5 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              Il messaggio giusto.
              <br />
              <span className="font-semibold italic text-muted">Ai pazienti giusti.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Scegli a chi scrivere: a tutti, solo a chi è da richiamare, oppure in base ai dati. L&apos;AI scrive il
              testo e prepara un messaggio personalizzato per ogni paziente. Tu rileggi e approvi.
            </p>
            <ol className="mt-8 divide-y divide-line rounded-3xl border border-line">
              {[
                ["Tutti i pazienti", "Auguri, chiusure estive, novità dello studio"],
                ["Solo chi è da richiamare", "Controlli e richiami scaduti, in un clic"],
                ["In base ai dati", "Per esempio chi non fa l'igiene da più di 6 mesi"],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-5 p-5">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <div className="font-bold">{t}</div>
                    <div className="text-muted">{d}</div>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 inline-flex flex-wrap items-center gap-2 text-sm text-muted">
              <span className="rounded-full bg-lime px-2.5 py-0.5 text-xs font-semibold text-ink">In arrivo</span>
              Invii automatici programmati e WhatsApp Business ufficiale
            </p>
          </Reveal>
          <div className="min-w-0 rounded-[28px] bg-[radial-gradient(80%_80%_at_70%_20%,#f4f4d6,#f1f2f6)] p-4 sm:p-7 lg:col-span-3">
            <CampaignFocus />
          </div>
        </Container>
      </section>

      {/* CONTROLLO DI GESTIONE */}
      <section className="overflow-hidden bg-ink py-28 text-white sm:py-36">
        <Container>
          <div className="grid items-end gap-6 lg:grid-cols-2">
            <div>
              <p className="eyebrow !text-lime">Controllo di gestione</p>
              <ScrollRevealText
                as="h2"
                text="Sai come va lo studio. Ogni giorno, non a fine anno."
                className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.03em] sm:text-6xl"
              />
            </div>
            <p className="max-w-md text-lg leading-relaxed text-white/70 lg:justify-self-end">
              Produzione, incassi, costi e margine si calcolano da soli. L&apos;AI scrive il riassunto del mese e
              risponde alle tue domande usando solo i numeri del gestionale.
            </p>
          </div>
          <div className="mt-14 sm:mt-16">
            <ManagementFocus />
          </div>
          <Reveal className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {[
              ["Produzione, fatturato e incassi", "Mese per mese, con il confronto sull'anno prima."],
              ["Margini", "Per dentista e per prestazione: sai cosa rende davvero."],
              ["Preventivi", "Da prima visita a preventivo accettato, dentista per dentista."],
              ["Agenda", "Quanto è piena, ore libere, mancate presenze e produzione persa."],
              ["Pazienti", "Attivi, a rischio e persi, e da dove arrivano i nuovi."],
              ["Commercialista", "Prima nota, Excel, PDF e XML pronti in un pacchetto."],
            ].map(([t, d], i) => (
              <div key={t} className="bg-ink p-7">
                <span className="font-mono text-xs text-white/40">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-lg font-bold">{t}</h3>
                <p className="mt-1.5 leading-relaxed text-white/60">{d}</p>
              </div>
            ))}
          </Reveal>
          <Reveal className="mt-12 flex flex-wrap justify-center gap-3" stagger={0.12}>
            {aiQuestions.map((q) => (
              <span
                key={q}
                className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/85"
              >
                “{q}”
              </span>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* INCASSI E CONVERSIONI */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal className="max-w-2xl">
            <h2 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              Sai sempre chi deve pagare.
              <br />
              <span className="font-semibold italic text-muted">E quali preventivi chiudere.</span>
            </h2>
          </Reveal>
          <Reveal className="mt-14 grid gap-6 lg:grid-cols-2" stagger={0.15}>
            {[
              {
                t: "Scadenzario incassi",
                d: "Chi deve ancora pagare, da quanti giorni e quanto. Incassi con un clic.",
                src: "/screens/07-scadenzario-incassi.jpg",
              },
              {
                t: "Conversione dei preventivi",
                d: "Da prima visita a preventivo accettato, dentista per dentista.",
                src: "/screens/14-conversioni-preventivi.jpg",
              },
            ].map((c) => (
              <div key={c.t} className="rounded-[28px] bg-soft p-6 sm:p-8">
                <h3 className="text-2xl font-semibold">{c.t}</h3>
                <p className="mt-2 text-muted">{c.d}</p>
                <WindowFrame src={c.src} alt={c.t} className="mt-8" />
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* ASSISTENZA */}
      <SupportSection className="border-t border-line" />

      {/* TUTTE LE AREE */}
      <section className="bg-soft py-24 sm:py-32">
        <Container>
          <Reveal className="grid items-end gap-6 lg:grid-cols-2">
            <div>
            <p className="eyebrow">Funzionalità</p>
            <h2 className="mt-5 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              Tutto ciò che serve.
              <br />
              <span className="font-semibold italic text-muted">Niente di superfluo.</span>
            </h2>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-muted lg:justify-self-end">
              Sette aree che lavorano insieme, dall'agenda al pacchetto per il commercialista. Con
              l'AI dove serve davvero.
            </p>
          </Reveal>
          <Reveal className="mt-14 grid overflow-hidden rounded-3xl border border-line bg-white sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <Link
                key={f.id}
                href={`/funzionalita#${f.id}`}
                className="group flex flex-col border-b border-line p-7 transition hover:bg-soft sm:border-r"
              >
                <div className="flex items-center justify-between font-mono text-xs text-muted">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-ink transition group-hover:bg-lime" />
                </div>
                <h3 className="mt-8 text-lg font-bold leading-snug">{f.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{f.short}</p>
                <span className="mt-6 text-sm font-semibold underline-offset-4 group-hover:underline">
                  Scopri di più →
                </span>
              </Link>
            ))}
            <Link
              href="/contatti"
              className="flex flex-col justify-between bg-lime p-7 text-ink transition hover:bg-lime-600"
            >
              <span className="font-mono text-xs">08</span>
              <h3 className="mt-8 text-lg font-bold leading-snug">Vuoi vederlo con i tuoi casi?</h3>
              <span className="mt-6 text-sm font-semibold">Richiedi una demo →</span>
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* CTA FINALE */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <div className="rounded-[32px] bg-lime px-8 py-16 text-center text-ink sm:px-16 sm:py-24">
              <h2 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                Pronto a semplificare il tuo studio?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-ink/75">
                Demo online di 45 minuti, poi 30 giorni di prova con i tuoi pazienti. Il passaggio dal
                vecchio gestionale lo facciamo noi.
              </p>
              <Button href="/contatti" variant="dark" className="mt-10">
                Richiedi una demo
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
