import Link from "next/link";
import Container from "./Container";
import Logo from "./Logo";
import { SHOW_PRICING, SOCIALS } from "@/lib/site";

const socialIcons: Record<string, React.ReactNode> = {
  Facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z" />,
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </>
  ),
};

const columns = [
  {
    title: "Prodotto",
    links: [
      { href: "/funzionalita", label: "Funzionalità" },
      ...(SHOW_PRICING ? [{ href: "/prezzi", label: "Prezzi" }] : []),
      { href: "/cambia-gestionale", label: "Cambia gestionale" },
      { href: "/academy", label: "Academy (clienti)" },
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
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((so) => (
                <a
                  key={so.name}
                  href={so.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Holyndent su ${so.name}`}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink transition hover:border-ink hover:bg-lime"
                >
                  <svg aria-hidden viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {socialIcons[so.name]}
                  </svg>
                </a>
              ))}
            </div>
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
