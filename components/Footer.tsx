import Link from "next/link";
import Container from "./Container";
import Logo from "./Logo";

const columns = [
  {
    title: "Prodotto",
    links: [
      { href: "/funzionalita", label: "Funzionalità" },
      { href: "/prezzi", label: "Prezzi" },
      { href: "/cambia-gestionale", label: "Cambia gestionale" },
      { href: "/contatti", label: "Richiedi una demo" },
    ],
  },
  {
    title: "Azienda",
    links: [
      { href: "/chi-siamo", label: "Chi siamo" },
      { href: "/contatti", label: "Contatti" },
      { href: "#", label: "Privacy policy" },
      { href: "#", label: "Cookie policy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-soft">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Il gestionale cloud per studi dentistici nato con l'AI. Più tempo per i pazienti,
              meno tempo sulle scartoffie.
            </p>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <h3 className="text-sm font-semibold">{c.title}</h3>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-muted transition hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-line pt-6 text-xs text-muted">
          © {new Date().getFullYear()} Holyndent. Tutti i diritti riservati.
        </div>
      </Container>
    </footer>
  );
}
