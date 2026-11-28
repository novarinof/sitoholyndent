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
import JsonLd from "@/components/JsonLd";
import { productJsonLd } from "@/lib/jsonld";

const facts = [
  { to: 3, suffix: " sedute", t: "di igiene recuperate al mese dai recall pagano l'abbonamento" },
  { to: 30, suffix: " giorni", t: "di prova con i pazienti del tuo studio importati" },
  { to: 100, suffix: "% cloud", t: "niente da installare, accessibile da ovunque" },
];

const aiQuestions = [
  "Quanto abbiamo speso di laboratorio quest'anno?",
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

      {/* WHATSAPP */}
      <section className="py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">
              Conferme automatiche
              <span className="rounded-full bg-lime px-2.5 py-0.5 text-xs font-semibold text-ink">In arrivo</span>
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              Gli appuntamenti si confermano da soli.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Holyndent scrive ai pazienti al posto tuo, anche su WhatsApp Business. Il paziente
              conferma con un tocco, oppure chiede di spostare. Meno buchi in agenda, meno telefonate
              in segreteria.
            </p>
            <ol className="mt-8 space-y-4">
              {[
                ["3 giorni prima", "Promemoria dell'appuntamento"],
                ["Il giorno prima", "Sollecito a chi non ha ancora confermato"],
                ["Senza risposta", "L'appuntamento si libera per un altro paziente"],
              ].map(([when, what], i) => (
                <li key={when} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#25d366]/15 text-sm font-semibold text-[#128c4b]">
                    {i + 1}
                  </span>
                  <div>
                    <div className="font-medium">{when}</div>
                    <div className="text-muted">{what}</div>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal>
            <WindowFrame
              src="/screens/08-promemoria-automatici.jpg"
              alt="Flusso automatico di conferma appuntamento via WhatsApp"
            />
          </Reveal>
        </Container>
      </section>

      {/* AI */}
      <section className="overflow-hidden bg-ink py-28 text-white sm:py-40">
        <Container>
          <div className="text-center">
            <p className="eyebrow !text-lime">Intelligenza artificiale</p>
            <ScrollRevealText
              as="h2"
              text="Chiedi ai tuoi numeri. L'AI ti risponde."
              className="mx-auto mt-4 max-w-4xl text-4xl font-bold leading-tight tracking-[-0.03em] sm:text-6xl"
            />
            <p className="mx-auto mt-8 max-w-2xl text-lg text-white/70">
              Scrive il riassunto del mese e risponde alle tue domande usando solo dati calcolati dal
              gestionale. In studio prepara bozze di piani di cura e preventivi e trascrive la visita:
              l'AI scrive, il dentista controlla e valida.
            </p>
          </div>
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
          <div className="mt-16 sm:mt-20">
            <ScrollTilt>
              <LaptopFrame
                src="/screens/11-analisi-mese-ai.jpg"
                alt="Il mese dello studio con riassunto dell'AI e domande sui numeri"
              />
            </ScrollTilt>
          </div>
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
