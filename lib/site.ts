/** Dati comuni per SEO e dati strutturati. Cambiare SITE_URL quando ci sarà il dominio definitivo. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sitoholyndent.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "Holyndent";

/**
 * Pagina Prezzi collegata dal sito? Per ora no (Fabio, 9 dicembre 2026).
 * Con false: /prezzi si apre solo col link diretto (da condividere), in noindex; niente link
 * a /prezzi (menu, footer, sitemap) e le cifre non compaiono altrove (FAQ, dati strutturati).
 * Rimettere true per collegarla dal sito.
 * Ricordarsi di ripristinare anche la sezione prezzi in public/llms.txt (vedi git history).
 */
export const SHOW_PRICING = false;
export const SITE_CLAIM = "Il gestionale cloud per studi dentistici nato con l'AI";
export const SITE_DESCRIPTION =
  `Holyndent è il gestionale cloud per studi dentistici nato con l'AI: agenda, cartella clinica con odontogramma, preventivi, incassi, recall e analisi in un'unica app, ${SHOW_PRICING ? "a prezzo pubblico e trasparente" : "con un prezzo chiaro e senza sorprese"}.`;

/** Campi Open Graph da ripetere nelle pagine: Next non li eredita se la pagina definisce openGraph. */
export const OG_DEFAULTS = {
  type: "website" as const,
  locale: "it_IT",
  siteName: SITE_NAME,
  images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE_NAME}: ${SITE_CLAIM}` }],
};

/** Link al gestionale per i clienti (tasto "Accedi"). */
export const LOGIN_URL = "https://app.holyndent.it/";

/** Email a cui arrivano le richieste demo e recapito mostrato sul sito. */
export const CONTACT_EMAIL = "info@holyndent.it";

/** Pagina di prenotazione di Google Calendar per fissare una call. */
export const BOOKING_URL = "https://calendar.app.google/1DZoMXpcw59vbTDM9";

/** Profili social ufficiali. */
export const SOCIALS = [
  { name: "Facebook", href: "https://www.facebook.com/holyndent" },
  { name: "Instagram", href: "https://www.instagram.com/holyndent/" },
];
