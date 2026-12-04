import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/site";
import Container from "@/components/Container";
import Button from "@/components/Button";
import Reveal from "@/components/motion/Reveal";
import HeroIntro from "@/components/motion/HeroIntro";
import JsonLd from "@/components/JsonLd";
import { breadcrumb, faqPage } from "@/lib/jsonld";
import { plans, FOUNDING } from "@/lib/pricing";
import { SHOW_PRICING } from "@/lib/site";
import DemoForm from "../contatti/DemoForm";

export const metadata: Metadata = {
  title: "Cambia gestionale: passa a Holyndent senza fermare lo studio",
  description:
    "Il tuo gestionale ti rallenta? Passa a Holyndent: importiamo noi i tuoi dati, provi 30 giorni con i tuoi pazienti e partiamo in 2-3 settimane con formazione inclusa.",
  alternates: { canonical: "/cambia-gestionale" },
  openGraph: { ...OG_DEFAULTS, title: "Cambia gestionale | Holyndent", url: "/cambia-gestionale" },
};

const mirror = [
  {
    t: "Chiami l'assistenza e non risponde nessuno.",
    d: "E quando qualcuno risponde, devi rispiegare tutto da capo a chi non conosce il tuo studio.",
    h: "Con Holyndent ti seguono persone vere, che ti rispondono e ti ascoltano: le tue richieste diventano miglioramenti.",
  },
  {
    t: "La segreteria passa la giornata al telefono per confermare gli appuntamenti.",
    d: "Ogni promemoria, ogni conferma, ogni richiamo: a mano.",
    h: "Con Holyndent il paziente conferma da un link e in agenda vedi subito chi ha confermato.",
  },
  {
    t: "Per richiamare chi non torna da un anno ti serve un foglio Excel.",
    d: "Lo chiedi al gestionale, e il gestionale non sa risponderti.",
    h: "Con Holyndent scegli il gruppo di pazienti e l'AI ti prepara il messaggio di richiamo.",
  },
  {
    t: "Hai tre sistemi diversi che non si parlano.",
    d: "Anagrafica in un posto, immagini in un altro, fatture dal commercialista. Il ponte sei tu.",
    h: "Con Holyndent agenda, cartella, preventivi, fatture e incassi stanno nello stesso posto.",
  },
  {
    t: "I numeri dello studio li ricostruisci tu, ogni mese.",
    d: "Prime visite, fatturato per dentista, preventivi accettati: a mano, con la paura di sbagliare.",
    h: "Con Holyndent \"Il mese\" è già pronto, e all'AI puoi fare domande sui tuoi numeri.",
  },
  {
    t: "Se si rompe il computer dello studio, si ferma tutto.",
    d: "Server in sala macchine, backup su chiavetta, aggiornamenti da installare.",
    h: "Holyndent è in cloud: funziona dal browser, con dati in UE e backup.",
  },
];

const steps = [
  { tag: "45 minuti", t: "Demo online", d: "Ti mostriamo Holyndent su dati di esempio e ascoltiamo come lavora il tuo studio." },
  { tag: "30 giorni", t: "Prova con i tuoi pazienti", d: "Facciamo un import di prova: vedi il tuo studio dentro Holyndent prima di decidere." },
  { tag: "2-3 settimane", t: "Migrazione e formazione", d: "Importiamo i dati dal tuo gestionale e formiamo lo staff in due sessioni. Si parte in una giornata leggera." },
  { tag: "90 giorni", t: "Ti seguiamo", d: "Ci sentiamo dopo 7, 30 e 90 giorni per sistemare ogni dettaglio." },
];

const minActivation = plans[0].activation;

const faqs = [
  {
    q: "Devo fermare lo studio per cambiare gestionale?",
    a: "No. La migrazione la prepariamo noi mentre lavori con il gestionale di sempre, e la partenza la fissiamo in una giornata di agenda leggera.",
  },
  {
    q: "Perdo i dati che ho oggi?",
    a: "No. Importiamo noi i dati dal tuo gestionale attuale: prima facciamo un import di prova, così controlli tutto durante i 30 giorni.",
  },
  {
    q: "Quanto costa il passaggio?",
    a: SHOW_PRICING
      ? `L'attivazione parte da ${minActivation} € una tantum, si paga anche in 3 rate e comprende migrazione, configurazione, due sessioni di formazione e assistenza il giorno dell'avvio. Per i primi ${FOUNDING.total} studi è a metà prezzo.`
      : `L'attivazione si paga una volta sola, anche in 3 rate, e comprende migrazione, configurazione, due sessioni di formazione e assistenza il giorno dell'avvio. Per i primi ${FOUNDING.total} studi è a metà prezzo. La cifra esatta te la diamo durante la demo.`,
  },
  {
    q: "Il mio staff dovrà imparare tutto da capo?",
    a: "Holyndent è pensato per essere chiaro dal primo giorno. In più facciamo due sessioni di formazione con tutto lo staff: dentisti, igienisti, ASO e segreteria.",
  },
  {
    q: "E se Holyndent non fa per il mio studio?",
    a: "Te lo diciamo durante la demo. Se il gestionale che hai oggi va bene per te, non ha senso cambiarlo.",
  },
];

export default function CambiaGestionalePage() {
  return (
    <>
      <JsonLd data={breadcrumb("Cambia gestionale", "/cambia-gestionale")} />
      <JsonLd data={faqPage(faqs)} />

      {/* HERO con modulo */}
      <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] bg-[radial-gradient(60%_60%_at_30%_0%,#f4f4ec,transparent)]" />
        <Container className="grid items-start gap-14 lg:grid-cols-2">
          <HeroIntro>
            <p data-hero-fade className="eyebrow">Cambia gestionale · Per studi dentistici</p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-[-0.035em] sm:text-6xl">
              <span className="hero-line block overflow-hidden pb-[0.08em]">
                <span className="block">Il tuo studio funziona.</span>
              </span>
              <span className="hero-line block overflow-hidden pb-[0.08em]">
                <span className="block">
                  <span className="marker">Il gestionale</span>
                </span>
              </span>
              <span className="hero-line block overflow-hidden pb-[0.08em]">
                <span className="block">lo sta frenando?</span>
              </span>
            </h1>
            <p data-hero-fade className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
              Passare a Holyndent è più semplice di quanto pensi. I dati li importiamo noi, e prima di
              decidere provi 30 giorni con i tuoi pazienti.
            </p>
            <ul data-hero-fade className="mt-8 flex flex-wrap gap-2 font-mono text-xs font-semibold uppercase tracking-[0.1em]">
              {["Migrazione inclusa", "Prova 30 giorni", "Avvio in 2-3 settimane"].map((c) => (
                <li key={c} className="rounded-full border border-ink px-3 py-1.5">
                  {c}
                </li>
              ))}
            </ul>
          </HeroIntro>

          <div id="richiedi" className="scroll-mt-24 rounded-[28px] border border-line bg-white p-7 shadow-2xl shadow-black/5 sm:p-9">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted">↘ Demo gratuita · 45 minuti</p>
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.03em]">Scopri se cambiare ne vale la pena.</h2>
            <p className="mt-2 text-muted">Compila il modulo, ti ricontattiamo noi.</p>
            <div className="mt-6">
              <DemoForm source="Cambia gestionale" />
            </div>
          </div>
        </Container>
      </section>

      {/* SPECCHIO */}
      <section className="bg-soft py-24 sm:py-32">
        <Container>
          <Reveal className="grid items-end gap-6 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Lo riconosci?</p>
              <h2 className="mt-5 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                Se anche solo due di questi
                <br />
                <span className="font-semibold italic text-muted">sono il tuo studio, è ora di cambiare.</span>
              </h2>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-muted lg:justify-self-end">
              Non è colpa tua né del tuo staff. È lo strumento che è rimasto indietro.
            </p>
          </Reveal>
          <Reveal className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {mirror.map((m, i) => (
              <div key={m.t} className="flex flex-col rounded-3xl bg-white p-7">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")} / Lo riconosci?</span>
                <h3 className="mt-6 text-lg font-bold leading-snug">{m.t}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{m.d}</p>
                <p className="mt-6 rounded-2xl bg-lime/25 p-4 text-sm font-medium leading-relaxed">{m.h}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* COSTO DI RESTARE */}
      <section className="bg-ink py-24 text-white sm:py-32">
        <Container>
          <Reveal>
            <p className="eyebrow !text-lime">Il costo di restare fermi</p>
            <h2 className="mt-5 text-4xl font-bold tracking-[-0.03em] sm:text-6xl">
              «Cambiare costa.»
              <br />
              <span className="font-semibold italic text-white/50">Restare costa di più.</span>
            </h2>
          </Reveal>
          <Reveal className="mt-16 grid gap-10 border-t border-white/10 pt-12 md:grid-cols-3" stagger={0.12}>
            <div>
              <div className="text-5xl font-bold tracking-[-0.03em] text-lime">0,5–1%</div>
              <p className="mt-3 text-white/70">
                del fatturato: quanto costa in media un gestionale a uno studio. Il tempo che ti fa
                perdere vale molto di più.
              </p>
            </div>
            <div>
              <div className="text-5xl font-bold tracking-[-0.03em] text-lime">3 sedute</div>
              <p className="mt-3 text-white/70">
                di igiene recuperate al mese dai recall bastano a pagare l&apos;abbonamento a Holyndent.
              </p>
            </div>
            <div>
              <div className="text-5xl font-bold tracking-[-0.03em] text-lime">30 giorni</div>
              <p className="mt-3 text-white/70">
                di prova con i tuoi pazienti importati, prima di firmare qualsiasi cosa.
              </p>
            </div>
          </Reveal>
          <p className="mt-10 text-xs text-white/40">Fonte del costo medio: Odontoiatria33 su dati ANDI.</p>
        </Container>
      </section>

      {/* COME FUNZIONA */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <p className="eyebrow">Come funziona il passaggio</p>
            <h2 className="mt-5 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              Quattro passi.
              <br />
              <span className="font-semibold italic text-muted">Il lavoro pesante lo facciamo noi.</span>
            </h2>
          </Reveal>
          <Reveal className="mt-14 grid overflow-hidden rounded-3xl border border-line sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
            {steps.map((s, i) => (
              <div key={s.t} className="border-b border-line p-7 sm:border-r lg:border-b-0 lg:last:border-r-0">
                <div className="flex items-center justify-between font-mono text-xs text-muted">
                  <span className="uppercase tracking-[0.1em]">{s.tag}</span>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-8 text-xl font-bold">{s.t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.d}</p>
              </div>
            ))}
          </Reveal>
          <div className="mt-10">
            <Button href="#richiedi">Inizia adesso →</Button>
          </div>
        </Container>
      </section>

      {/* PATTO DI ONESTÀ */}
      <section className="pb-24 sm:pb-32">
        <Container>
          <Reveal>
            <div className="grid items-center gap-8 rounded-[32px] bg-lime p-8 sm:p-14 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">↘ Patto di onestà</p>
                <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                  Se cambiare non ti conviene, te lo diciamo.
                </h2>
                <p className="mt-4 text-lg text-ink/75">
                  In demo non ti vendiamo nulla a tutti i costi. Se il gestionale che hai oggi va bene
                  per il tuo studio, te lo diciamo con franchezza.
                </p>
              </div>
              <div className="lg:text-right">
                <Button href="#richiedi" variant="dark">
                  Prenota la demo →
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-soft py-24">
        <Container className="max-w-3xl">
          <p className="eyebrow">Domande frequenti</p>
          <h2 className="mt-5 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Quello che ti starai chiedendo.</h2>
          <div className="mt-12 divide-y divide-line rounded-3xl bg-white">
            {faqs.map((f) => (
              <details key={f.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                  {f.q}
                  <span className="ml-4 text-xl text-muted transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA FINALE */}
      <section className="bg-ink py-28 text-center text-white">
        <Container>
          <p className="eyebrow justify-center !text-lime">↘ Ultima cosa</p>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-[-0.03em] sm:text-6xl">
            45 minuti possono cambiare
            <br />
            <span className="font-semibold italic text-white/50">i prossimi anni del tuo studio.</span>
          </h2>
          <Button href="#richiedi" className="mt-10">
            Prenota la demo gratuita →
          </Button>
          <p className="mt-5 text-sm text-white/50">Nessun impegno. Nessuna carta di credito.</p>
        </Container>
      </section>
    </>
  );
}
