import { SITE_URL, SITE_NAME, SITE_CLAIM, SITE_DESCRIPTION, CONTACT_EMAIL, SOCIALS, SHOW_PRICING } from "./site";
import { plans } from "./pricing";
import { faqs } from "./faqs";
import { features } from "@/components/features";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/brand/logo.svg`,
      description: SITE_CLAIM,
      email: CONTACT_EMAIL,
      sameAs: SOCIALS.map((s) => s.href),
      parentOrganization: { "@type": "Organization", name: "Holyn AI", url: "https://www.holyn.it/" },
      areaServed: { "@type": "Country", name: "Italia" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "it-IT",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

const priceSpec = (price: number, annual: boolean) => ({
  "@type": "UnitPriceSpecification",
  price,
  priceCurrency: "EUR",
  valueAddedTaxIncluded: false,
  unitCode: "MON",
  referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
  ...(annual ? { billingDuration: { "@type": "QuantitativeValue", value: 12, unitCode: "MON" } } : {}),
});

export const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Gestionale per studi dentistici",
  operatingSystem: "Web (cloud), qualsiasi browser",
  inLanguage: "it-IT",
  audience: { "@type": "BusinessAudience", audienceType: "Studi dentistici da 1 a 10 operatori" },
  publisher: { "@id": `${SITE_URL}/#organization` },
  featureList: features.map((f) => `${f.title}: ${f.short}`),
  // Le cifre compaiono nei dati strutturati solo se la pagina Prezzi è visibile.
  ...(SHOW_PRICING
    ? {
        offers: plans.flatMap((p) => p.monthly === null || p.annual === null ? [] : [{
          "@type": "Offer",
          name: `Piano ${p.name}`,
          description: `${p.who}. ${p.items.join("; ")}.`,
          url: `${SITE_URL}/prezzi`,
          price: p.monthly,
          priceCurrency: "EUR",
          priceSpecification: [priceSpec(p.monthly, false), priceSpec(p.annual, true)],
          eligibleRegion: { "@type": "Country", name: "IT" },
        }]),
      }
    : {}),
};

export const faqPage = (list: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: list.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const faqJsonLd = faqPage(faqs);

export const breadcrumb = (name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
  ],
});
