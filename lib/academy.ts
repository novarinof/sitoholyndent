/**
 * Video dell'Academy: brevi guide animate alle funzioni principali del gestionale.
 * Le schermate sono ridisegnate con dati di esempio (nessun dato reale).
 * Ogni passo mostra una schermata (screen + stato s), sposta il cursore sull'elemento
 * con data-t={target} e, se click è true, simula un clic.
 */

export type Step = {
  screen: string;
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
      { screen: "setup", s: 0, target: "nav-Impostazioni", click: true, caption: "Apri Impostazioni. Si parte da Studio → Anagrafica e orari." },
      { screen: "setup", s: 1, target: "field-nome", caption: "Scrivi nome dello studio, titolare, indirizzo e contatti: compariranno su preventivi e fatture." },
      { screen: "setup", s: 2, target: "logo", click: true, caption: "Carica il logo dello studio: lo ritrovi su preventivi, fatture e stampe." },
      { screen: "setup", s: 3, target: "orari", caption: "Imposta giorni e orari di apertura e da che ora a che ora mostrare l'agenda." },
      { screen: "setup", s: 4, target: "add-poltrona", click: true, caption: "In Sale e poltrone aggiungi le poltrone. Scegli tu se chiamarle poltrona, sala o riunito." },
      { screen: "setup", s: 5, target: "done", caption: "Hai già un gestionale? Pazienti, appuntamenti e storico li importa il team Holyndent per te." },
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
      { screen: "team", s: 0, target: "nav-Impostazioni", click: true, caption: "Vai in Impostazioni → Persone → Staff." },
      { screen: "team", s: 1, target: "invite", click: true, caption: "Clicca su Nuovo membro." },
      { screen: "team", s: 2, target: "field-email", caption: "Scrivi nome completo, email e una password iniziale: la persona la userà per il primo accesso." },
      { screen: "team", s: 3, target: "perms", caption: "Scegli il ruolo (titolare, dentista, igienista, assistente o segreteria) e le aree di cui si occupa." },
      { screen: "team", s: 4, target: "send", click: true, caption: "Scegli il colore con cui comparirà in agenda e crea l'account." },
      { screen: "team", s: 5, target: "row-new", caption: "Fatto. Ognuno vede solo quello che serve al suo ruolo." },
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
      { screen: "listino", s: 0, target: "sub-Clinica e listino", click: true, caption: "In Impostazioni apri Clinica e listino → Trattamenti: le prestazioni sono divise per macro area." },
      { screen: "listino", s: 1, target: "row-igiene", click: true, caption: "Clicca una prestazione per cambiarne prezzo e durata." },
      { screen: "listino", s: 2, target: "save", click: true, caption: "La durata serve all'agenda: quando fissi un appuntamento, lo spazio è già della misura giusta." },
      { screen: "listino", s: 3, target: "new", click: true, caption: "Manca qualcosa? Aggiungila con Nuovo." },
      { screen: "listino", s: 4, target: "row-new", caption: "Eccola nel listino, pronta da usare in preventivi e appuntamenti." },
      { screen: "listino", s: 5, target: "tab-Listino prezzi", click: true, caption: "In Listino prezzi crei listini diversi, per esempio per una convenzione, e li aggiorni in percentuale." },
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
      { screen: "promemoria", s: 0, target: "canale", caption: "In Impostazioni → Comunicazioni scegli da dove partono i messaggi: email, WhatsApp Business o SMS." },
      { screen: "promemoria", s: 1, target: "toggle", click: true, caption: "Poi in Comunicazioni → Automatiche attiva il flusso «Conferma appuntamento»." },
      { screen: "promemoria", s: 2, target: "steps", caption: "Promemoria 3 giorni prima e sollecito il giorno prima, solo a chi non ha ancora confermato." },
      { screen: "promemoria", s: 3, target: "msg", caption: "I testi sono già pronti. Puoi cambiarli: nome, data e ora si inseriscono da soli." },
      { screen: "promemoria", s: 4, target: "fascia", caption: "Scegli la fascia oraria: i messaggi partono solo negli orari che decidi tu." },
      { screen: "promemoria", s: 5, target: "phone", caption: "Il paziente conferma dal link, oppure chiede di spostare. La risposta arriva in agenda." },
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
      { screen: "appuntamento", s: 0, target: "slot", click: true, caption: "In Calendario clicca uno spazio libero nella colonna del dentista." },
      { screen: "appuntamento", s: 1, target: "field-paziente", caption: "Scrivi le prime lettere del paziente e sceglilo dalla lista." },
      { screen: "appuntamento", s: 2, target: "field-prestazione", caption: "Scegli tipo di visita, durata e poltrona. La nota per la segreteria la vede tutto lo staff." },
      { screen: "appuntamento", s: 3, target: "save", click: true, caption: "Crea l'appuntamento: il promemoria al paziente partirà da solo." },
      { screen: "appuntamento", s: 4, target: "appt", caption: "L'appuntamento è in agenda, in attesa di conferma." },
      { screen: "appuntamento", s: 5, target: "appt", caption: "Quando il paziente conferma dal link, diventa verde. Nessuna telefonata." },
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
  {
    slug: "dati-medici-e-anamnesi",
    title: "Dati medici e anamnesi del paziente",
    summary: "Classe ASA, allergie, farmaci da non usare e profilassi sempre in vista, più il questionario di anamnesi compilato in studio.",
    category: "Pazienti e visite",
    keywords: ["anamnesi", "parte medica", "dati medici", "asa", "allergie", "farmaci", "da non usare", "profilassi", "rischio carie", "rischio parodontale", "questionario", "pediatrico", "urgenze"],
    steps: [
      { screen: "medica", s: 0, target: "edit-med", click: true, caption: "Sotto il nome del paziente trovi i dati medici. Clicca Inserisci ASA e farmaci." },
      { screen: "medica", s: 1, target: "asa", caption: "Scegli la classe ASA e, se serve, aggiungi una nota." },
      { screen: "medica", s: 2, target: "allergie", caption: "Indica le allergie del paziente." },
      { screen: "medica", s: 3, target: "rischio", caption: "Aggiungi i farmaci o i materiali da non usare e il rischio di carie e parodontale." },
      { screen: "medica", s: 4, target: "save", click: true, caption: "Se serve la profilassi antibiotica, attivala. Poi salva." },
      { screen: "medica", s: 5, target: "strip", caption: "Ora questi avvisi sono in alto in tutte le schede del paziente, per tutto lo staff." },
      { screen: "medica", s: 6, target: "compila", click: true, caption: "In Documenti → Anamnesi scegli il questionario: adulto, pediatrico o per le urgenze." },
      { screen: "medica", s: 7, caption: "Puoi compilarlo insieme al paziente in studio, oppure mandargli il link da compilare a casa.", dur: 5600 },
      { screen: "medica", s: 8, target: "result", caption: "Le risposte restano nella scheda. Holyndent ti ricorda quando è il momento di aggiornarle." },
    ],
  },
  {
    slug: "ricette-e-certificati",
    title: "Ricette e certificati",
    summary: "Ricette, attestati di presenza e certificati con i dati del paziente già compilati, pronti da stampare.",
    category: "Pazienti e visite",
    keywords: ["ricetta", "ricette", "certificato", "attestato di presenza", "farmaci", "nrbe", "ricetta bianca elettronica", "stampa", "documenti", "parte medica"],
    steps: [
      { screen: "ricette", s: 0, target: "new", click: true, caption: "Nella scheda del paziente, in Ricette e certificati, clicca Nuovo documento." },
      { screen: "ricette", s: 1, target: "tipo", caption: "Scegli cosa preparare: ricetta, attestato di presenza o certificato. La prima volta indica la tua iscrizione all'albo." },
      { screen: "ricette", s: 2, target: "farmaco", caption: "Per una ricetta aggiungi il farmaco e come prenderlo." },
      { screen: "ricette", s: 3, target: "nrbe", caption: "Aggiungi note e, se usi la ricetta bianca elettronica, il codice NRBE." },
      { screen: "ricette", s: 4, target: "emit", click: true, caption: "Clicca Emetti e stampa." },
      { screen: "ricette", s: 5, target: "list", caption: "Il documento resta nella scheda del paziente, pronto da ristampare quando serve." },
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
