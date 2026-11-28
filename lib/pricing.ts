/** Prezzi pubblici (IVA esclusa), decisi dai soci il 5 ottobre 2026. */
export const plans = [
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
  },
  {
    name: "Smart",
    who: "Fino a 4 poltrone, 10 utenti",
    monthly: 239,
    annual: 209,
    activation: "990",
    items: [
      "Tutto Essenziale, più:",
      "AI inclusa: trascrizione della visita, bozze di piani e preventivi, lettura fatture di acquisto",
      "Recall e comunicazioni ai pazienti",
      "WhatsApp: 300 conversazioni al mese",
      "Percorso pazienti, analisi e magazzino",
    ],
    highlight: true,
  },
  {
    name: "Clinic",
    who: "5+ poltrone o più sedi, utenti illimitati",
    monthly: 399,
    annual: 349,
    activation: "1.490",
    items: ["Tutto Smart, più:", "Più sedi", "API", "Account manager dedicato", "Migrazione dedicata"],
    highlight: false,
  },
];

/** Offerta Founding member: aggiornare "active" quando si attivano nuovi studi. */
export const FOUNDING = { total: 20, active: 6 };
