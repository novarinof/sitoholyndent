/**
 * Prezzi pubblici (IVA esclusa). Aggiornati dopo la riunione del 9 dicembre 2026:
 * nuovo piano Base (49/69 €, attivazione gratis per i nuovi studi) e fascia alta
 * Enterprise su misura, senza prezzo ("Contattaci"). monthly/annual = null → "Su misura".
 */
export type Plan = {
  name: string;
  who: string;
  monthly: number | null;
  annual: number | null;
  activation: string | null;
  activationNote?: string;
  items: string[];
  highlight: boolean;
  cta: { label: string; href: string };
};

export const plans: Plan[] = [
  {
    name: "Base",
    who: "1-2 poltrone, per chi passa al primo gestionale",
    monthly: 69,
    annual: 49,
    activation: null,
    activationNote: "Attivazione gratuita per i nuovi studi",
    items: [
      "Agenda, pazienti e cartella clinica",
      "Promemoria degli appuntamenti ai pazienti",
      "Analisi di base dello studio",
    ],
    highlight: false,
    cta: { label: "Richiedi una demo", href: "/contatti" },
  },
  {
    name: "Essenziale",
    who: "1-2 poltrone, fino a 4 utenti",
    monthly: 149,
    annual: 129,
    activation: "690",
    items: [
      "Agenda, pazienti e cartella clinica",
      "Odontogramma e cartella parodontale",
      "Preventivi e fatture ai pazienti",
      "Modulistica con firma e anamnesi online",
    ],
    highlight: false,
    cta: { label: "Richiedi una demo", href: "/contatti" },
  },
  {
    name: "Smart",
    who: "Fino a 4 poltrone, 10 utenti",
    monthly: 239,
    annual: 209,
    activation: "990",
    items: [
      "Tutto Essenziale, più:",
      "AI inclusa: riassunto della visita, fatture dei fornitori, campagne, numeri del mese",
      "Recall e comunicazioni ai pazienti",
      "WhatsApp: 300 conversazioni al mese",
      "Percorso pazienti, analisi e magazzino",
    ],
    highlight: true,
    cta: { label: "Richiedi una demo", href: "/contatti" },
  },
  {
    name: "Enterprise",
    who: "5+ poltrone, più sedi o ambulatori",
    monthly: null,
    annual: null,
    activation: null,
    activationNote: "Attivazione e migrazione dedicate, su preventivo",
    items: ["Tutto Smart, più:", "Più sedi e ambulatori", "Utenti illimitati", "API", "Account manager dedicato"],
    highlight: false,
    cta: { label: "Contattaci", href: "/contatti" },
  },
];

/** Offerta Founding member: aggiornare "active" quando si attivano nuovi studi. */
export const FOUNDING = { total: 20, active: 6 };
