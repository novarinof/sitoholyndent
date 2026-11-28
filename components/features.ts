export type Feature = {
  id: string;
  title: string;
  short: string;
  intro: string;
  bullets: string[];
  icon: string;
  screens: { src: string; alt: string }[];
};

/** Le 7 aree del gestionale, dal riepilogo delle funzionalità reali. */
export const features: Feature[] = [
  {
    id: "agenda",
    title: "Agenda e appuntamenti",
    short: "Una colonna per ogni dentista e igienista, la giornata a colpo d'occhio.",
    intro:
      "Vista per giorno, settimana o mese, con una colonna per ogni operatore. Ogni appuntamento ha paziente, trattamento e note, colorato per chi lo esegue.",
    bullets: [
      "Agenda per giorno, settimana e mese, divisa per dentista o igienista",
      "Appuntamenti colorati per operatore, con trattamento e note",
      "La home ti ricorda gli appuntamenti passati da chiudere: completato, assente o disdetto",
      "Prenotazione online dal sito dello studio e da Google, solo con servizi e orari liberi",
    ],
    icon: "📅",
    screens: [{ src: "/screens/06-agenda-giorno.jpg", alt: "Agenda del giorno divisa per dentista" }],
  },
  {
    id: "pazienti",
    title: "Pazienti e cartella clinica",
    short: "Odontogramma interattivo, anamnesi e storico clinico in una scheda.",
    intro:
      "Tutta la storia del paziente in un posto solo, con allergie e rischi sempre in vista e un odontogramma interattivo per vedere subito cosa è stato fatto e cosa è preventivato.",
    bullets: [
      "Odontogramma interattivo: permanente, mista, decidua e superfici",
      "Allergie, ASA, farmaci, rischio cariogeno e parodontale sempre in vista",
      "Piani di trattamento, diario clinico, impianti, imaging e laboratorio nella scheda",
      "Anamnesi inviata al paziente con un link o compilata in studio",
      "Riassunto del paziente scritto dall'AI",
      "Note cliniche protette: ogni modifica resta nello storico",
    ],
    icon: "🦷",
    screens: [
      { src: "/screens/05-odontogramma.jpg", alt: "Odontogramma interattivo del paziente" },
      { src: "/screens/04-scheda-paziente.jpg", alt: "Scheda paziente con anagrafica e avvisi clinici" },
    ],
  },
  {
    id: "preventivi",
    title: "Preventivi, fatture e incassi",
    short: "Preventivi firmati in studio, fatture col Sistema TS e uno scadenzario chiaro.",
    intro:
      "Dal preventivo alla fattura senza passaggi inutili. E lo scadenzario ti dice chi deve ancora pagare, da quanto tempo, con l'incasso in un clic.",
    bullets: [
      "Preventivi con voci per dente, finanziamento, firma in studio e invio via WhatsApp",
      "Preventivo accettato? Diventa piano di trattamento in automatico",
      "Fatture sanitarie, bollo, Sistema TS e XML FatturaPA",
      "Scadenzario: chi deve pagare e da quanti giorni, incasso in un clic",
      "Chiusura di giornata: incassato oggi e da incassare",
    ],
    icon: "💶",
    screens: [
      { src: "/screens/07-scadenzario-incassi.jpg", alt: "Scadenzario dei pagamenti da incassare" },
      { src: "/screens/15-preventivi-paziente.jpg", alt: "Preventivi del paziente con firma e invio WhatsApp" },
    ],
  },
  {
    id: "comunicazione",
    title: "Comunicazione con i pazienti",
    short: "Conferme automatiche via WhatsApp e campagne scritte dall'AI.",
    intro:
      "Gli appuntamenti si confermano da soli: promemoria tre giorni prima, sollecito il giorno prima e annullamento se il paziente non conferma. Meno buchi in agenda, meno telefonate.",
    bullets: [
      "Promemoria 3 giorni prima, sollecito il giorno prima, annullamento se non confermato",
      "Il paziente conferma da un link, oppure chiede di spostare l'appuntamento",
      "WhatsApp, email e SMS di riserva, nella fascia oraria che scegli tu",
      "Campagne di richiamo con testo generato dall'AI e personalizzato per ogni paziente",
      "Messaggi promozionali solo a chi ha dato il consenso, con link per disiscriversi",
    ],
    icon: "💬",
    screens: [
      { src: "/screens/08-promemoria-automatici.jpg", alt: "Flusso automatico di conferma appuntamento via WhatsApp" },
      { src: "/screens/09-campagne-whatsapp-ai.jpg", alt: "Campagna WhatsApp con testo generato dall'AI" },
    ],
  },
  {
    id: "magazzino",
    title: "Magazzino, acquisti e laboratorio",
    short: "Scorte sotto controllo, prelievo col codice a barre, lavori di laboratorio tracciati.",
    intro:
      "Il materiale non finisce più all'improvviso: Holyndent ti avvisa quando un articolo è sotto scorta, anche dalla home.",
    bullets: [
      "Scorte minime e avviso \"sotto scorta\" anche in home",
      "Carico, scarico e inventario; prelievo con codice a barre da tablet",
      "Fornitori, fatture di acquisto da XML, scadenzario pagamenti e spese ricorrenti",
      "Lavori di laboratorio con prescrizione, allegati STL e foto, consegne e conformità",
      "Registro radiologico con export Excel",
    ],
    icon: "📦",
    screens: [{ src: "/screens/02-home-ricontattare-scorte.jpg", alt: "Pazienti da ricontattare e articoli sotto scorta" }],
  },
  {
    id: "analisi",
    title: "Analisi e AI sui numeri",
    short: "Il mese dello studio in breve, e un'AI che risponde alle tue domande sui numeri.",
    intro:
      "Produzione, incassi, margini, pazienti e preventivi in pagine chiare. L'AI scrive il riassunto del mese e risponde a domande come \"quanto abbiamo speso di laboratorio quest'anno?\", usando solo dati calcolati.",
    bullets: [
      "\"Il mese\": produzione, incassi, costi, margine, nuovi pazienti e cose da fare",
      "AI che riassume il mese e risponde alle domande sui numeri, senza inventare cifre",
      "Produzione e fatturato mese per mese, margini per medico e prestazione",
      "Pazienti attivi, a rischio e persi, e da dove arrivano i nuovi",
      "Conversione da prima visita a preventivo accettato, per dentista",
      "Pacchetto per il commercialista: prima nota, Excel, PDF, XML",
    ],
    icon: "📈",
    screens: [
      { src: "/screens/11-analisi-mese-ai.jpg", alt: "Il mese dello studio con riassunto e domande all'AI" },
      { src: "/screens/14-conversioni-preventivi.jpg", alt: "Conversioni da prima visita a preventivo accettato" },
      { src: "/screens/13-analisi-pazienti.jpg", alt: "Analisi dei pazienti e nuovi pazienti per mese" },
    ],
  },
  {
    id: "impostazioni",
    title: "Impostazioni, sicurezza e privacy",
    short: "Permessi per lo staff, listini, consensi e i tuoi dati sempre esportabili.",
    intro:
      "Configuri lo studio passo passo con una procedura guidata, e porti dentro i dati dal gestionale che usi oggi.",
    bullets: [
      "Staff e permessi, orari e ferie per dentista, poltrone e turni",
      "Prestazioni e listini per area, convenzioni, consensi e moduli",
      "Registro delle attività e uscita automatica per inattività",
      "Export completo dei dati dello studio, in ogni momento",
      "Importazione dati da altri gestionali",
    ],
    icon: "🔒",
    screens: [],
  },
];
