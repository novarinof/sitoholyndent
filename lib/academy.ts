/**
 * Video dell'Academy: brevi guide alle funzioni principali del gestionale.
 * Le guide usano screenshot veri del gestionale (studio di prova, nomi e dati sostituiti
 * con dati finti prima dello scatto). Ogni passo mostra uno screenshot (img), porta il
 * cursore sul punto indicato (at) e, se click è true, simula un clic.
 * I video promo usano invece schermate ridisegnate (screen + stato s, target = data-t).
 */

export type Step = {
  /** Schermata ridisegnata (solo video promo). */
  screen?: string;
  /** Screenshot reale del gestionale (1532x784), in /public/academy/. */
  img?: string;
  /** Punto indicato dal cursore, in pixel dello screenshot. */
  at?: [number, number];
  /** Ingrandimento verso il punto indicato (1 = schermata intera). */
  zoom?: number;
  s?: number;
  target?: string;
  click?: boolean;
  caption: string;
  /** Durata in millisecondi; di base dipende dalla lunghezza della didascalia. */
  dur?: number;
};

export type Category = "Per iniziare" | "Perché Holyndent" | "Pazienti e visite" | "Agenda" | "Preventivi e incassi" | "Comunicazione" | "Magazzino" | "Analisi";

export type Video = {
  slug: string;
  title: string;
  summary: string;
  category: Category;
  keywords: string[];
  /** Posizione nella sezione "Per iniziare" (1-4). */
  start?: number;
  /** "promo": video commerciale in motion graphics, senza cursore né finestra del gestionale. */
  kind?: "promo";
  steps: Step[];
};

export const CATEGORIES: Category[] = ["Per iniziare", "Perché Holyndent", "Agenda", "Pazienti e visite", "Preventivi e incassi", "Comunicazione", "Magazzino", "Analisi"];

export const stepDuration = (s: Step) => s.dur ?? Math.max(4200, 1400 + s.caption.length * 42);

export const videoDuration = (v: Video) => v.steps.reduce((t, s) => t + stepDuration(s), 0);

export const formatDuration = (ms: number) => {
  const sec = Math.round(ms / 1000);
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
};

export const videos: Video[] = [
  /* ---------------- Per iniziare ---------------- */
  {
    slug: "configura-lo-studio",
    title: "Configura lo studio",
    summary: "Dati dello studio, logo, orari di apertura e poltrone. E l'import dal vecchio gestionale, che facciamo noi.",
    category: "Per iniziare",
    start: 1,
    keywords: ["primo accesso", "impostazioni", "dati studio", "logo", "orari", "apertura", "poltrone", "sale", "riunito", "configurazione", "setup", "importa dati", "vecchio gestionale"],
    steps: [
      { img: "/academy/configura-lo-studio/01-home.webp", at: [84, 368], click: true, caption: "Dalla Home apri Impostazioni: la prima voce è Studio." },
      { img: "/academy/configura-lo-studio/02-anagrafica.webp", at: [878, 394], caption: "In Anagrafica scrivi nome dello studio, titolare e indirizzo: compaiono su moduli, preventivi e fatture." },
      { img: "/academy/configura-lo-studio/02-anagrafica.webp", at: [941, 744], click: true, caption: "Appena cambi qualcosa compare «Modifiche non salvate»: clicca Salva." },
      { img: "/academy/configura-lo-studio/03-contatti.webp", at: [335, 493], caption: "Più sotto inserisci telefono, email e carica il logo: lo ritrovi sulla stampa dei preventivi." },
      { img: "/academy/configura-lo-studio/04-orari.webp", at: [446, 262], caption: "In Preferenze scegli i giorni di apertura e gli orari della griglia dell'agenda." },
      { img: "/academy/configura-lo-studio/02-anagrafica.webp", at: [446, 127], click: true, caption: "Poi apri Sale e poltrone." },
      { img: "/academy/configura-lo-studio/05-sale.webp", at: [720, 341], caption: "Scrivi il nome della poltrona e scegli un colore. Puoi chiamarle poltrona, sala o riunito." },
      { img: "/academy/configura-lo-studio/06-poltrona.webp", at: [1435, 341], click: true, caption: "Clicca Aggiungi: la poltrona compare in agenda e negli appuntamenti." },
      { img: "/academy/configura-lo-studio/07-checklist.webp", at: [460, 463], zoom: 1.2, caption: "In Home la lista «Configura lo studio» ti dice cosa manca. L'import dei dati lo fa il team Holyndent." },
    ],
  },
  {
    slug: "aggiungi-il-team",
    title: "Aggiungi dentisti e collaboratori",
    summary: "Crea un account per ogni persona dello studio, con il suo ruolo e il suo colore in agenda.",
    category: "Per iniziare",
    start: 2,
    keywords: ["staff", "team", "collaboratori", "dentista", "igienista", "segreteria", "assistente", "aso", "ruoli", "permessi", "account", "utenti", "password", "colore agenda", "nuovo membro"],
    steps: [
      { img: "/academy/aggiungi-il-team/01-persone.webp", at: [416, 127], click: true, caption: "Vai in Impostazioni → Persone e apri Staff e permessi." },
      { img: "/academy/aggiungi-il-team/02-staff.webp", at: [1418, 254], click: true, caption: "Qui vedi chi lavora nello studio, con ruolo e aree. Clicca Nuovo membro." },
      { img: "/academy/aggiungi-il-team/03-form.webp", at: [582, 358], caption: "Scrivi nome completo ed email. La password iniziale è provvisoria: al primo accesso la persona ne sceglie una sua." },
      { img: "/academy/aggiungi-il-team/03-form.webp", at: [1175, 414], caption: "Scegli il ruolo: titolare, dentista, igienista, assistente o segreteria. I permessi partono da quelli tipici del ruolo." },
      { img: "/academy/aggiungi-il-team/03-form.webp", at: [388, 545], caption: "Seleziona le macro aree di cui si occupa e il colore con cui comparirà in calendario." },
      { img: "/academy/aggiungi-il-team/03-form.webp", at: [1416, 666], click: true, caption: "Clicca Crea account." },
      { img: "/academy/aggiungi-il-team/02-staff.webp", at: [1437, 308], caption: "Ogni persona entra con la sua email e vede solo quello che serve al suo ruolo. I permessi si cambiano con la matita." },
    ],
  },
  {
    slug: "prestazioni-e-listino",
    title: "Prestazioni e listino prezzi",
    summary: "Controlla prezzi e durate delle prestazioni, aggiungine di nuove e crea listini per le convenzioni.",
    category: "Per iniziare",
    start: 3,
    keywords: ["prestazioni", "listino", "prezzi", "tariffe", "durata", "convenzioni", "conservativa", "igiene", "implantologia", "ortodonzia", "endodonzia"],
    steps: [
      { img: "/academy/prestazioni-e-listino/01-prestazioni.webp", at: [330, 383], caption: "In Impostazioni → Clinica e listino trovi le prestazioni divise per macro area." },
      { img: "/academy/prestazioni-e-listino/01-prestazioni.webp", at: [960, 399], click: true, caption: "Apri una macro area per vedere le sue prestazioni." },
      { img: "/academy/prestazioni-e-listino/02-igiene.webp", at: [1362, 436], caption: "Ogni prestazione ha un codice e una durata." },
      { img: "/academy/prestazioni-e-listino/02-igiene.webp", at: [1426, 436], click: true, caption: "Clicca la matita per modificarla." },
      { img: "/academy/prestazioni-e-listino/03-modifica.webp", at: [1175, 436], caption: "Cambia durata, macro area e regime IVA. La durata serve all'agenda: l'appuntamento è già della misura giusta." },
      { img: "/academy/prestazioni-e-listino/02-igiene.webp", at: [1444, 330], click: true, caption: "Manca qualcosa? Aggiungila con Nuovo." },
      { img: "/academy/prestazioni-e-listino/01-prestazioni.webp", at: [423, 127], click: true, caption: "I prezzi si impostano in Listino e convenzioni." },
      { img: "/academy/prestazioni-e-listino/04-listino.webp", at: [1428, 460], caption: "Scrivi il prezzo accanto a ogni prestazione." },
      { img: "/academy/prestazioni-e-listino/04-listino.webp", at: [1131, 256], caption: "Con Nuovo crei listini diversi, per esempio per una convenzione. Con Adegua % li aggiorni tutti in un colpo." },
    ],
  },
  {
    slug: "promemoria-whatsapp",
    title: "Promemoria e conferme automatiche",
    summary: "Scegli il canale (email, WhatsApp o SMS) e attiva le conferme: in agenda vedi subito chi viene.",
    category: "Per iniziare",
    start: 4,
    keywords: ["promemoria", "whatsapp", "conferma appuntamento", "sms", "email", "automatiche", "messaggi", "disdette", "assenze", "fascia oraria"],
    steps: [
      { img: "/academy/promemoria-whatsapp/01-canali.webp", at: [404, 258], caption: "In Impostazioni → Comunicazioni vedi da dove partono promemoria e conferme: email, WhatsApp o SMS." },
      { img: "/academy/promemoria-whatsapp/01-canali.webp", at: [1003, 517], caption: "Per i WhatsApp automatici serve WhatsApp Business Cloud API di Meta. Senza, li mandi a mano con un clic." },
      { img: "/academy/promemoria-whatsapp/01-canali.webp", at: [600, 365], click: true, caption: "I testi si cambiano in Comunicazioni → Automatiche." },
      { img: "/academy/promemoria-whatsapp/02-automatiche.webp", at: [403, 591], caption: "Il flusso è già pronto: promemoria 3 giorni prima, sollecito il giorno prima solo a chi non ha confermato." },
      { img: "/academy/promemoria-whatsapp/02-automatiche.webp", at: [454, 368], caption: "Puoi lasciare al paziente anche i pulsanti «Non posso venire» e «Vorrei spostarlo»." },
      { img: "/academy/promemoria-whatsapp/02-automatiche.webp", at: [1424, 595], click: true, caption: "Clicca la matita per modificare un passo." },
      { img: "/academy/promemoria-whatsapp/03-passo.webp", at: [869, 294], caption: "Scegli quando inviarlo e a chi: a tutti o solo a chi non ha ancora confermato." },
      { img: "/academy/promemoria-whatsapp/03-passo.webp", at: [765, 680], caption: "Il testo è pronto. Nome, data e ora si inseriscono da soli con le variabili tra parentesi." },
      { img: "/academy/promemoria-whatsapp/02-automatiche.webp", at: [1390, 595], click: true, caption: "Attiva il passo con l'interruttore. Quando il paziente conferma dal link, in agenda lo vedi subito." },
    ],
  },

  /* ---------------- Agenda ---------------- */
  {
    slug: "fissare-un-appuntamento",
    title: "Fissare un appuntamento",
    summary: "Dallo spazio libero in agenda al promemoria inviato al paziente, in pochi clic.",
    category: "Agenda",
    keywords: ["agenda", "appuntamento", "calendario", "prenotazione", "poltrona", "nuovo appuntamento", "conferma", "orario", "spostare"],
    steps: [
      { img: "/academy/fissare-un-appuntamento/01-agenda.webp", at: [738, 548], click: true, caption: "In Calendario clicca uno spazio libero nella colonna del dentista." },
      { img: "/academy/fissare-un-appuntamento/02-nuovo.webp", at: [694, 131], caption: "Data, ora e dentista sono già compilati. Scrivi cognome, nome, telefono o codice fiscale del paziente." },
      { img: "/academy/fissare-un-appuntamento/03-cerca.webp", at: [600, 207], click: true, caption: "Scegli il paziente dalla lista." },
      { img: "/academy/fissare-un-appuntamento/04-prestazione.webp", at: [383, 238], click: true, caption: "Compaiono le prestazioni da eseguire dei suoi preventivi: spunta quella da fare." },
      { img: "/academy/fissare-un-appuntamento/04-prestazione.webp", at: [436, 579], caption: "La durata si calcola dalle prestazioni scelte. Puoi cambiarla con un clic." },
      { img: "/academy/fissare-un-appuntamento/05-nota.webp", at: [954, 188], caption: "Vedi subito gli orari liberi di ogni dentista, anche per spostare l'appuntamento." },
      { img: "/academy/fissare-un-appuntamento/05-nota.webp", at: [694, 540], caption: "Scrivi la nota per la segreteria: la vede tutto lo staff." },
      { img: "/academy/fissare-un-appuntamento/05-nota.webp", at: [965, 642], click: true, caption: "Clicca Crea appuntamento." },
      { img: "/academy/fissare-un-appuntamento/06-riepilogo.webp", at: [1293, 348], caption: "Ogni appuntamento ha il suo riepilogo: resta «Da confermare» finché il paziente non risponde al promemoria." },
      { img: "/academy/fissare-un-appuntamento/06-riepilogo.webp", at: [984, 28], caption: "Oppure mandi la conferma su WhatsApp con un clic." },
    ],
  },

  /* ---------------- Pazienti e visite ---------------- */
  {
    slug: "inserire-un-paziente",
    title: "Inserire un nuovo paziente",
    summary: "Anagrafica, codice fiscale calcolato in un clic, contatti e scheda pronta in meno di un minuto.",
    category: "Pazienti e visite",
    keywords: ["paziente", "nuovo paziente", "anagrafica", "codice fiscale", "tessera sanitaria", "scheda paziente", "telefono", "email", "inserire", "registrare", "aggiungere"],
    steps: [
      { screen: "paziente", s: 0, target: "new", click: true, caption: "In Pazienti clicca su Nuovo paziente." },
      { screen: "paziente", s: 1, target: "field-nome", caption: "Scrivi nome, cognome, data e comune di nascita. Puoi anche indicare come vi ha conosciuto." },
      { screen: "paziente", s: 2, target: "cf", click: true, caption: "Clicca Calcola CF: il codice fiscale si compila da solo. Oppure leggi la tessera sanitaria." },
      { screen: "paziente", s: 3, target: "field-telefono", caption: "Aggiungi cellulare ed email: serviranno per promemoria e conferme." },
      { screen: "paziente", s: 4, target: "save", click: true, caption: "Clicca Crea paziente." },
      { screen: "paziente", s: 5, target: "anamnesi", caption: "La scheda è pronta. Da qui mandi l'anamnesi via link e fissi il primo appuntamento." },
    ],
  },
  {
    slug: "gestire-una-visita",
    title: "Gestire una visita",
    summary: "Dal paziente in sala d'attesa all'odontogramma, fino alla chiusura della visita e al prossimo richiamo.",
    category: "Pazienti e visite",
    keywords: ["visita", "odontogramma", "denti", "prestazioni eseguite", "cartella clinica", "note", "allergie", "chiusura appuntamento", "richiamo", "completato", "arrivato"],
    steps: [
      { screen: "visita", s: 0, target: "appt", click: true, caption: "In agenda clicca l'appuntamento del paziente." },
      { screen: "visita", s: 1, target: "arrived", click: true, caption: "Segna che è arrivato e apri la sua scheda." },
      { screen: "visita", s: 2, target: "alerts", caption: "Allergie, farmaci e avvisi importanti sono sempre in alto, in evidenza." },
      { screen: "visita", s: 3, target: "tooth-36", click: true, caption: "Nella scheda Clinica, sull'odontogramma clicca il dente su cui hai lavorato." },
      { screen: "visita", s: 4, target: "done", click: true, caption: "Scegli la prestazione e segnala come eseguita oggi." },
      { screen: "visita", s: 5, target: "note", caption: "Scrivi le note della visita. Ogni modifica resta nello storico." },
      { screen: "visita", s: 6, target: "close", click: true, caption: "Chiudi l'appuntamento come completato e fissa subito il prossimo richiamo." },
    ],
  },
  {
    slug: "anamnesi-e-consensi",
    title: "Anamnesi e consensi dal telefono",
    summary: "Il paziente compila l'anamnesi dal link e firma i consensi con un codice: niente fogli da archiviare.",
    category: "Pazienti e visite",
    keywords: ["anamnesi", "questionario", "consenso informato", "firma", "otp", "codice", "privacy", "documenti", "carta", "link"],
    steps: [
      { screen: "consensi", s: 0, target: "send-anamnesi", click: true, caption: "Nella scheda del paziente clicca Invia anamnesi." },
      { screen: "consensi", s: 1, target: "send", click: true, caption: "Scegli WhatsApp o email e invia il link." },
      { screen: "consensi", s: 2, target: "phone", caption: "Il paziente compila il questionario dal telefono, quando vuole, anche da casa." },
      { screen: "consensi", s: 3, target: "otp", click: true, caption: "Per un consenso, clicca Firma con codice: il paziente riceve un codice sul cellulare." },
      { screen: "consensi", s: 4, target: "phone", caption: "Inserisce il codice e il consenso è firmato." },
      { screen: "consensi", s: 5, target: "list", caption: "Tutto resta archiviato nella scheda, con data e ora della firma." },
    ],
  },

  {
    slug: "cartella-parodontale",
    title: "La cartella parodontale",
    summary: "Sondaggio dente per dente, sanguinamento e placca con un clic, e il confronto tra una rilevazione e l'altra.",
    category: "Pazienti e visite",
    keywords: ["parodontale", "cartella parodontale", "sondaggio", "tasche", "sanguinamento", "placca", "mobilità", "forcazioni", "parodontologia", "rilevazione", "igiene", "paro"],
    steps: [
      { screen: "paro", s: 0, target: "clin-Cartelle", click: true, caption: "Nella scheda del paziente apri Clinica → Cartelle." },
      { screen: "paro", s: 1, target: "new", click: true, caption: "In Parodontale clicca Nuova rilevazione." },
      { screen: "paro", s: 2, target: "upper", caption: "Inserisci la profondità di sondaggio dente per dente. Le tasche profonde si colorano da sole.", dur: 5600 },
      { screen: "paro", s: 3, target: "bop", caption: "Segna sanguinamento e placca cliccando sui punti." },
      { screen: "paro", s: 4, target: "lower", caption: "Completa l'arcata inferiore e indica mobilità e forcazioni dove servono." },
      { screen: "paro", s: 5, target: "summary", caption: "Il riepilogo mostra le percentuali di sanguinamento e placca e quante sono le tasche profonde." },
      { screen: "paro", s: 6, target: "save", click: true, caption: "Salva la rilevazione." },
      { screen: "paro", s: 7, target: "compare", caption: "Alla visita successiva confronti le rilevazioni e vedi subito se la situazione migliora." },
    ],
  },

  /* ---------------- Preventivi e incassi ---------------- */
  {
    slug: "fare-un-preventivo",
    title: "Fare un preventivo",
    summary: "Voci per dente, pagamento a rate, firma del paziente e passaggio automatico al piano di cura.",
    category: "Preventivi e incassi",
    keywords: ["preventivo", "rate", "finanziamento", "firma", "accettato", "piano di trattamento", "prezzi", "whatsapp", "sconto"],
    steps: [
      { screen: "preventivo", s: 0, target: "new", click: true, caption: "Nella scheda del paziente, in Preventivi e fatture, clicca Nuovo preventivo." },
      { screen: "preventivo", s: 1, target: "voci", caption: "Aggiungi le prestazioni dente per dente: i prezzi arrivano dal listino." },
      { screen: "preventivo", s: 2, target: "rate", click: true, caption: "Scegli come pagherà: tutto subito, a rate o con un finanziamento." },
      { screen: "preventivo", s: 3, target: "sign", click: true, caption: "Fallo firmare in studio, oppure invialo su WhatsApp." },
      { screen: "preventivo", s: 4, target: "status", caption: "Accettato: le prestazioni passano nel piano di trattamento e le rate nello scadenzario." },
    ],
  },
  {
    slug: "incassare-e-fatturare",
    title: "Incassare e fare la fattura",
    summary: "Incasso, fattura sanitaria e invio al Sistema TS in un unico passaggio. E lo scadenzario per chi deve ancora pagare.",
    category: "Preventivi e incassi",
    keywords: ["fattura", "incasso", "pagamento", "sistema ts", "pos", "contanti", "bonifico", "scadenzario", "da incassare", "cassa", "chiusura giornata", "bollo"],
    steps: [
      { screen: "incasso", s: 0, target: "incassa", click: true, caption: "Nella scheda del paziente trovi le prestazioni da incassare. Clicca Incassa." },
      { screen: "incasso", s: 1, target: "metodo", click: true, caption: "Controlla l'importo e scegli il metodo: POS, contanti o bonifico." },
      { screen: "incasso", s: 2, target: "ts", caption: "Lascia attive fattura e invio al Sistema TS: ci pensa Holyndent." },
      { screen: "incasso", s: 3, target: "confirm", click: true, caption: "Conferma." },
      { screen: "incasso", s: 4, target: "fattura", caption: "La fattura è pronta e già inviata al Sistema TS. Puoi mandarla al paziente." },
      { screen: "incasso", s: 5, target: "sub-Scadenzario", click: true, caption: "In Pazienti → Scadenzario vedi chi deve ancora pagare e da quanti giorni." },
      { screen: "incasso", s: 6, target: "row-0", caption: "Quando il paziente paga, un clic su Incassa e la riga sparisce." },
    ],
  },

  /* ---------------- Comunicazione ---------------- */
  {
    slug: "campagne-di-richiamo",
    title: "Campagne di richiamo",
    summary: "Richiama i pazienti in ritardo con l'igiene con un messaggio personale per ciascuno.",
    category: "Comunicazione",
    keywords: ["campagna", "richiamo", "recall", "igiene", "whatsapp", "messaggi", "marketing", "pazienti persi", "segmento", "consenso marketing"],
    steps: [
      { screen: "campagna", s: 0, target: "new", click: true, caption: "In Comunicazioni → Campagne clicca Nuova campagna." },
      { screen: "campagna", s: 1, target: "segment", click: true, caption: "Scegli a chi scrivere, per esempio chi non fa l'igiene da più di 6 mesi." },
      { screen: "campagna", s: 2, target: "consent", caption: "Holyndent tiene solo chi ha dato il consenso a ricevere messaggi." },
      { screen: "campagna", s: 3, target: "ai", click: true, caption: "Scrivi il messaggio oppure fatti aiutare a scriverlo. Lo rileggi e lo cambi come vuoi." },
      { screen: "campagna", s: 4, target: "send", click: true, caption: "Controlla l'anteprima con il nome di ogni paziente e programma l'invio." },
      { screen: "campagna", s: 5, target: "results", caption: "Segui i risultati: messaggi letti e appuntamenti presi." },
    ],
  },

  /* ---------------- Magazzino ---------------- */
  {
    slug: "magazzino-e-scorte",
    title: "Magazzino e scorte",
    summary: "Sapere cosa manca prima che manchi: avvisi di sotto scorta, carichi e prelievi con codice a barre.",
    category: "Magazzino",
    keywords: ["magazzino", "scorte", "sotto scorta", "materiali", "carico", "scarico", "codice a barre", "fornitori", "ordini", "inventario", "acquisti"],
    steps: [
      { screen: "magazzino", s: 0, target: "scorta", click: true, caption: "In Home vedi subito cosa è sotto scorta. Clicca per aprire il magazzino." },
      { screen: "magazzino", s: 1, target: "row-0", caption: "Ogni articolo ha una scorta minima: quando scende sotto, Holyndent te lo segnala." },
      { screen: "magazzino", s: 2, target: "carico", click: true, caption: "Arrivato il materiale? Clicca Carico." },
      { screen: "magazzino", s: 3, target: "save", click: true, caption: "Scegli l'articolo, scrivi la quantità e il fornitore, poi salva." },
      { screen: "magazzino", s: 4, target: "row-0", caption: "La scorta si aggiorna e l'avviso sparisce." },
      { screen: "magazzino", s: 5, target: "tablet", caption: "In studio, chi preleva un materiale lo scansiona dal tablet: lo scarico è automatico." },
    ],
  },

  /* ---------------- Analisi ---------------- */
  {
    slug: "i-numeri-dello-studio",
    title: "I numeri dello studio",
    summary: "Produzione, incassi, margine e preventivi accettati: il mese dello studio in un colpo d'occhio.",
    category: "Analisi",
    keywords: ["analisi", "numeri", "fatturato", "incassi", "produzione", "margine", "statistiche", "report", "conversioni", "preventivi accettati", "pazienti a rischio", "commercialista"],
    steps: [
      { screen: "analisi", s: 0, target: "nav-Analisi", click: true, caption: "Apri Analisi → Il mese." },
      { screen: "analisi", s: 1, target: "kpi", caption: "Produzione, incassi, costi e margine del mese, confrontati con il mese prima." },
      { screen: "analisi", s: 2, target: "ask", caption: "Hai una domanda sui numeri? Scrivila: la risposta usa solo i dati dello studio." },
      { screen: "analisi", s: 3, target: "answer", caption: "Ecco la risposta, con le cifre già calcolate." },
      { screen: "analisi", s: 4, target: "sub-Preventivi", click: true, caption: "In Preventivi vedi quante prime visite diventano preventivi accettati, per dentista." },
      { screen: "analisi", s: 5, target: "table", caption: "Così capisci dove intervenire, con i numeri e non a sensazione." },
    ],
  },
  /* ---------------- Perché Holyndent (motion graphics) ---------------- */
  {
    slug: "addio-agenda-di-carta",
    title: "Addio agenda di carta: cosa cambia dal primo giorno",
    summary: "Per chi non ha mai usato un gestionale: cosa cambia davvero quando lo studio smette di lavorare su carta.",
    category: "Perché Holyndent",
    kind: "promo",
    keywords: ["carta", "cartaceo", "primo gestionale", "digitale", "perché passare", "archivio", "richiami", "agenda", "senza gestionale"],
    steps: [
      { screen: "promo-carta", s: 0, caption: "Agenda di carta, archivio, post-it. Se lavori ancora così, non sei l'unico." },
      { screen: "promo-carta", s: 1, caption: "Ma con la carta ogni cosa si fa due volte: cercare, ricordare, telefonare, ricopiare.", dur: 5500 },
      { screen: "promo-carta", s: 2, caption: "Con Holyndent l'agenda è sul computer, sul tablet e sul telefono. Sempre aggiornata, per tutto lo studio." },
      { screen: "promo-carta", s: 3, caption: "Una cartella si trova in due secondi: allergie, odontogramma, preventivi e consensi in un'unica scheda." },
      { screen: "promo-carta", s: 4, caption: "I richiami partono da soli. Nessun paziente viene dimenticato." },
      { screen: "promo-carta", s: 5, caption: "E non sei da solo: persone vere che rispondono, e un video breve per ogni funzione." },
      { screen: "promo-carta", s: 6, caption: "Meno carta, più tempo per i pazienti. Prova Holyndent nel tuo studio.", dur: 4500 },
    ],
  },
  {
    slug: "segreteria-senza-telefonate",
    title: "Meno telefono, più sorrisi: la segreteria con Holyndent",
    summary: "Perché chi lavora in segreteria non torna più indietro: conferme, incassi, fatture e consensi senza rincorrere nessuno.",
    category: "Perché Holyndent",
    kind: "promo",
    keywords: ["segreteria", "segretaria", "receptionist", "telefono", "conferme", "incassi", "fatture", "sistema ts", "consensi", "perché passare"],
    steps: [
      { screen: "promo-segreteria", s: 0, caption: "Chi tiene in piedi lo studio, tutti i giorni? La segreteria." },
      { screen: "promo-segreteria", s: 1, caption: "Conferme, spostamenti, disdette, pagamenti, richiami: una giornata attaccata al telefono.", dur: 5200 },
      { screen: "promo-segreteria", s: 2, caption: "Con Holyndent i pazienti confermano da soli dal link. In agenda vedi subito chi viene.", dur: 5200 },
      { screen: "promo-segreteria", s: 3, caption: "Chi deve ancora pagare lo vedi al primo sguardo, e incassi con un clic." },
      { screen: "promo-segreteria", s: 4, caption: "Incasso, fattura e invio al Sistema TS: un solo passaggio." },
      { screen: "promo-segreteria", s: 5, caption: "I consensi il paziente li firma sul suo telefono con un codice. Niente fotocopie da archiviare." },
      { screen: "promo-segreteria", s: 6, caption: "Meno telefono, più tempo per chi è in sala d'attesa.", dur: 4500 },
    ],
  },
  {
    slug: "quanto-tempo-risparmi",
    title: "Quanto tempo ti restituisce un gestionale? Facciamo i conti",
    summary: "Telefonate, richiami, ricerche in archivio: un esempio di calcolo del tempo che uno studio può recuperare ogni settimana.",
    category: "Perché Holyndent",
    kind: "promo",
    keywords: ["tempo", "risparmio", "ore", "calcolo", "produttività", "telefonate", "richiami", "conferme", "perché passare"],
    steps: [
      { screen: "promo-tempo", s: 0, caption: "Quanto tempo perde il tuo studio in lavori che può fare un gestionale? Facciamo due conti." },
      { screen: "promo-tempo", s: 1, caption: "Confermare 25 appuntamenti al giorno al telefono, 2 minuti l'uno: 50 minuti al giorno.", dur: 5200 },
      { screen: "promo-tempo", s: 2, caption: "Richiamare a mano 20 pazienti a settimana, 3 minuti l'uno: un'ora a settimana.", dur: 5200 },
      { screen: "promo-tempo", s: 3, caption: "Cercare cartelle e documenti 15 volte al giorno, un minuto ogni volta: 15 minuti al giorno.", dur: 5200 },
      { screen: "promo-tempo", s: 4, caption: "In questo esempio fanno 6 ore e 25 minuti a settimana. Quasi una giornata di lavoro.", dur: 5500 },
      { screen: "promo-tempo", s: 5, caption: "Sono numeri d'esempio: ogni studio è diverso. In demo facciamo il conto con i tuoi." },
      { screen: "promo-tempo", s: 6, caption: "Il tempo che risparmi è tempo per i pazienti.", dur: 4500 },
    ],
  },
];

export const startVideos = videos.filter((v) => v.start).sort((a, b) => (a.start ?? 0) - (b.start ?? 0));

export const getVideo = (slug: string) => videos.find((v) => v.slug === slug);

/** Testo su cui cercare: titolo, descrizione, parole chiave e didascalie. */
export const searchText = (v: Video) =>
  [v.title, v.summary, v.category, ...v.keywords, ...v.steps.map((s) => s.caption)].join(" ");
