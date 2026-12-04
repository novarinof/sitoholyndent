import type { Metadata } from "next";
import { OG_DEFAULTS, SHOW_PRICING } from "@/lib/site";
import Container from "@/components/Container";
import Button from "@/components/Button";
import Reveal from "@/components/motion/Reveal";
import HeroIntro from "@/components/motion/HeroIntro";
import JsonLd from "@/components/JsonLd";
import { breadcrumb } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Chi siamo",
  description:
    "Holyndent nasce dentro gli studi dentistici: costruito fianco a fianco con i dentisti, prendendo il meglio dei gestionali esistenti e trasformando i loro feedback in funzioni.",
  alternates: { canonical: "/chi-siamo" },
  openGraph: { ...OG_DEFAULTS, title: "Chi siamo | Holyndent", url: "/chi-siamo" },
};

const highlights = [
  { big: "Fianco a fianco", small: "con dentisti, igienisti e segreterie, dentro i loro studi" },
  { big: "Il meglio", small: "dei gestionali che già usavano, senza il superfluo" },
  { big: "Ogni feedback", small: "ascoltato, provato in studio e trasformato in una funzione" },
];

const story = [
  {
    t: "Abbiamo ascoltato",
    d: "Abbiamo passato ore negli studi a guardare come lavorano dentisti, ASO e segreteria: le telefonate per confermare, i preventivi su carta, i pagamenti da rincorrere.",
  },
  {
    t: "Abbiamo studiato",
    d: "Abbiamo messo a confronto i gestionali che i dentisti usano già. Abbiamo tenuto ciò che funziona e tolto ciò che complica la giornata.",
  },
  {
    t: "Abbiamo costruito insieme",
    d: "Ogni funzione è stata provata in studio, corretta con i feedback di chi la usa davvero e poi rifinita. E continuiamo così, versione dopo versione.",
  },
];

const values = [
  { t: "Semplice, davvero", d: "Se serve un corso per usarlo, lo abbiamo progettato male. Lo staff deve trovarsi a casa dal primo giorno." },
  { t: "AI che aiuta, non che decide", d: "L'AI si occupa di carte e conti. Le decisioni cliniche restano sempre al dentista." },
  { t: "Prezzi chiari", d: SHOW_PRICING
      ? "Prezzi pubblici, senza trattative e senza moduli nascosti da aggiungere dopo."
      : "Un prezzo chiaro, senza trattative e senza moduli nascosti da aggiungere dopo." },
  { t: "Ti rispondiamo, e ti ascoltiamo", d: "Tanti dentisti ci hanno detto che il loro gestionale non li segue. Da noi parli con persone vere: facciamo noi il passaggio, ti seguiamo anche dopo, e ogni richiesta diventa un miglioramento." },
];

export default function ChiSiamoPage() {
  return (
    <>
      <JsonLd data={breadcrumb("Chi siamo", "/chi-siamo")} />

      {/* Card scura iniziale */}
      <section className="pt-10 pb-20 sm:pt-16 sm:pb-28">
        <Container>
          <HeroIntro className="relative overflow-hidden rounded-[32px] border border-line bg-soft px-7 py-12 text-ink sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-lime/30 blur-3xl" />
            <div className="relative grid gap-12 lg:grid-cols-5 lg:gap-16">
              <div className="lg:col-span-3">
                <div data-hero-fade className="flex flex-wrap items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/mark.svg" alt="" width={28} height={32} className="h-8 w-auto" />
                  <span className="text-lg font-bold">Holyndent</span>
                  <span className="rounded-full border border-ink/15 bg-white px-3 py-1 text-xs text-muted">
                    Il gestionale nato negli studi
                  </span>
                </div>
                <h1 className="mt-8 text-4xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                  <span className="hero-line block overflow-hidden pb-[0.08em]">
                    <span className="block">Holyndent nasce</span>
                  </span>
                  <span className="hero-line block overflow-hidden pb-[0.08em]">
                    <span className="block">
                      <span className="marker">accanto ai dentisti.</span>
                    </span>
                  </span>
                </h1>
                <p data-hero-fade className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                  Non l&apos;abbiamo progettato in un ufficio. Abbiamo lavorato insieme a tanti dentisti,
                  abbiamo preso il meglio dei gestionali che già conoscevano e abbiamo raccolto
                  tantissimi feedback. Holyndent è il risultato: un gestionale che lavora come lavora
                  lo studio.
                </p>
                <div data-hero-fade className="mt-10">
                  <Button href="/contatti">Richiedi una demo →</Button>
                </div>
              </div>

              <div className="lg:col-span-2 lg:border-l lg:border-line lg:pl-12">
                <div className="divide-y divide-line">
                  {highlights.map((h) => (
                    <div key={h.big} data-hero-fade className="py-6 first:pt-0 last:pb-0">
                      <div className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{h.big}</div>
                      <p className="mt-2 text-muted">{h.small}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </HeroIntro>
        </Container>
      </section>


      {/* Holyn AI */}
      <section className="pb-24 sm:pb-32">
        <Container>
          <Reveal className="relative overflow-hidden rounded-[32px] bg-ink px-7 py-12 text-white sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-lime/10 blur-3xl" />
            <div className="relative grid gap-12 lg:grid-cols-5 lg:gap-16">
              <div className="lg:col-span-3">
                <div className="flex flex-wrap items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/holyn-mark.svg" alt="" width={25} height={28} className="h-7 w-auto" />
                  <span className="text-lg font-bold">Holyn AI</span>
                  <span className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/70">
                    L&apos;azienda dietro Holyndent
                  </span>
                </div>
                <h2 className="mt-8 text-4xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
                  Holyndent nasce dalla <span className="text-lime">macchina operativa AI</span> di Holyn.
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                  Holyn AI progetta e gestisce sistemi di intelligenza artificiale per le aziende italiane:
                  workshop, automazioni e software su misura che producono risultati ogni giorno. Holyndent è
                  il prodotto dedicato agli studi dentistici, costruito e seguito dallo stesso team.
                </p>
                <a
                  href="https://www.holyn.it/"
                  target="_blank"
                  rel="noopener"
                  className="mt-10 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 font-semibold text-ink transition hover:bg-lime-600"
                >
                  Scopri Holyn AI →
                </a>
              </div>
              <div className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-12">
                <div className="divide-y divide-white/10">
                  {[
                    { t: "50+", d: "progetti AI completati" },
                    { t: "200h", d: "risparmio medio al mese per cliente" },
                    { t: "5+", d: "anni di esperienza nell'AI" },
                  ].map((h) => (
                    <div key={h.t} className="py-6 first:pt-0 last:pb-0">
                      <div className="text-4xl font-bold tracking-[-0.03em] text-lime sm:text-5xl">{h.t}</div>
                      <p className="mt-2 text-white/60">{h.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* La storia */}
      <section className="pb-24 sm:pb-32">
        <Container>
          <Reveal className="grid items-end gap-6 lg:grid-cols-2">
            <div>
              <p className="eyebrow">La nostra storia</p>
              <h2 className="mt-5 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                Tre passi.
                <br />
                <span className="font-semibold italic text-muted">Sempre dentro lo studio.</span>
              </h2>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-muted lg:justify-self-end">
              Chi usa il gestionale ogni giorno sa meglio di chiunque cosa serve. Per questo lo
              abbiamo costruito con loro.
            </p>
          </Reveal>
          <Reveal className="mt-14 grid overflow-hidden rounded-3xl border border-line md:grid-cols-3" stagger={0.12}>
            {story.map((s, i) => (
              <div key={s.t} className="border-b border-line p-8 md:border-b-0 md:border-r md:last:border-r-0">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 text-2xl font-bold">{s.t}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.d}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Valori */}
      <section className="bg-soft py-24 sm:py-32">
        <Container>
          <Reveal>
            <p className="eyebrow">In cosa crediamo</p>
            <h2 className="mt-5 max-w-2xl text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              Un gestionale deve farti risparmiare tempo.
              <br />
              <span className="font-semibold italic text-muted">Non chiedertene.</span>
            </h2>
          </Reveal>
          <Reveal className="mt-14 grid gap-5 sm:grid-cols-2" stagger={0.1}>
            {values.map((v) => (
              <div key={v.t} className="rounded-3xl bg-white p-8">
                <span className="block h-1.5 w-10 rounded-full bg-lime" />
                <h3 className="mt-6 text-xl font-bold">{v.t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{v.d}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <div className="rounded-[32px] bg-lime px-8 py-16 text-center text-ink sm:px-16 sm:py-24">
              <h2 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                Vuoi dirci anche tu cosa ti serve?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-ink/75">
                Prenota una demo: ti mostriamo Holyndent e ascoltiamo come lavora il tuo studio.
              </p>
              <Button href="/contatti" variant="dark" className="mt-10">
                Richiedi una demo →
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
