import Container from "./Container";
import Reveal from "./motion/Reveal";

const points = [
  {
    t: "Persone vere, che ti rispondono",
    d: "Parli con chi conosce Holyndent e il tuo studio. Non con un risponditore, non con un ticket che resta lì.",
  },
  {
    t: "Ti seguiamo, non solo all'inizio",
    d: "Migrazione, formazione e giorno di avvio li facciamo con te. Poi ci risentiamo dopo 7, 30 e 90 giorni.",
  },
  {
    t: "Ti ascoltiamo davvero",
    d: "Holyndent è nato dai feedback dei dentisti e cresce così: le tue richieste diventano miglioramenti.",
  },
  {
    t: "Miglioramenti per tutti",
    d: "È in cloud: le novità arrivano a tutti gli studi, senza installare niente e senza fermarti.",
  },
];

/** "Assistenza che ti segue": risposta al problema più sentito dai dentisti con il loro gestionale. */
export default function SupportSection({ className = "" }: { className?: string }) {
  return (
    <section className={`py-24 sm:py-32 ${className}`}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Assistenza</p>
            <h2 className="mt-5 text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
              Chiami e ti rispondiamo.
              <br />
              <span className="font-semibold italic text-muted">E ti ascoltiamo.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Molti dentisti ci hanno raccontato la stessa cosa: il loro gestionale non li segue, e quando
              chiamano non risponde nessuno. Noi abbiamo scelto il contrario.
            </p>
            <figure className="mt-10 rounded-[28px] bg-ink p-8 text-white">
              <blockquote className="text-2xl font-semibold leading-snug sm:text-3xl">
                &ldquo;Chiamo l&apos;assistenza e non risponde <span className="text-lime">nessuno</span>.&rdquo;
              </blockquote>
              <figcaption className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-white/50">
                La frase che abbiamo sentito più spesso negli studi
              </figcaption>
            </figure>
          </Reveal>
          <Reveal className="grid self-center overflow-hidden rounded-3xl border border-line" stagger={0.1}>
            {points.map((p, i) => (
              <div key={p.t} className="flex gap-6 border-b border-line p-7 last:border-b-0">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-bold">{p.t}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{p.d}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
