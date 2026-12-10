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
      { img: "/academy/inserire-un-paziente/01-lista.webp", at: [1435, 55], click: true, caption: "In Pazienti clicca Nuovo paziente." },
      { img: "/academy/inserire-un-paziente/02-vuoto.webp", at: [730, 215], caption: "Si apre la scheda del nuovo paziente. Parti da nome e cognome." },
      { img: "/academy/inserire-un-paziente/03-anagrafica.webp", at: [730, 279], caption: "Inserisci data di nascita e sesso." },
      { img: "/academy/inserire-un-paziente/03-anagrafica.webp", at: [730, 564], caption: "Scegli il comune di nascita dalla lista: la provincia si compila da sola." },
      { img: "/academy/inserire-un-paziente/03-anagrafica.webp", at: [1116, 658], click: true, caption: "Clicca Calcola CF. Se hai la tessera sanitaria, puoi usare Leggi tessera." },
      { img: "/academy/inserire-un-paziente/04-cf.webp", at: [730, 355], caption: "Il codice fiscale è pronto, senza errori di battitura." },
      { img: "/academy/inserire-un-paziente/05-contatti.webp", at: [730, 150], caption: "Aggiungi cellulare ed email: servono per promemoria e conferme." },
      { img: "/academy/inserire-un-paziente/05-contatti.webp", at: [1136, 669], click: true, caption: "Clicca Crea paziente." },
      { img: "/academy/inserire-un-paziente/06-scheda.webp", at: [880, 397], caption: "La scheda è pronta: anagrafica, clinica, preventivi e documenti in un unico posto." },
    ],
  },
  {
    slug: "gestire-una-visita",
    title: "Gestire una visita",
    summary: "Dall'appuntamento in agenda all'odontogramma e al diario della visita.",
    category: "Pazienti e visite",
    keywords: ["visita", "odontogramma", "denti", "prestazioni eseguite", "cartella clinica", "note", "allergie", "chiusura appuntamento", "richiamo", "completato", "arrivato"],
    steps: [
      { img: "/academy/gestire-una-visita/01-riepilogo.webp", at: [1338, 28], caption: "In agenda apri l'appuntamento: vedi paziente, prestazione e stato. Quando arriva, segna il check-in e clicca Inizia visita." },
      { img: "/academy/gestire-una-visita/01-riepilogo.webp", at: [480, 506], click: true, caption: "Da qui apri anche la scheda del paziente." },
      { img: "/academy/gestire-una-visita/02-scheda.webp", at: [560, 243], caption: "In alto trovi sempre gli avvisi importanti: allergie, farmaci, rischio." },
      { img: "/academy/gestire-una-visita/02-scheda.webp", at: [661, 397], click: true, caption: "Apri la scheda Clinica." },
      { img: "/academy/gestire-una-visita/03-odonto.webp", at: [1176, 590], click: true, caption: "Sull'odontogramma clicca il dente su cui lavori." },
      { img: "/academy/gestire-una-visita/04-dente.webp", at: [645, 400], caption: "Indica lo stato del dente." },
      { img: "/academy/gestire-una-visita/04-dente.webp", at: [782, 495], caption: "Aggiungi le condizioni che hai trovato." },
      { img: "/academy/gestire-una-visita/04-dente.webp", at: [667, 686], caption: "E segna le superfici interessate." },
      { img: "/academy/gestire-una-visita/05-diario.webp", at: [615, 623], caption: "Nel Diario restano tutte le voci delle visite, con data e autore." },
      { img: "/academy/gestire-una-visita/05-diario.webp", at: [1276, 455], click: true, caption: "Con Nuova voce aggiungi le note della visita di oggi." },
    ],
  },
  {
    slug: "anamnesi-e-consensi",
    title: "Anamnesi e consensi dal telefono",
    summary: "Il paziente compila l'anamnesi e firma i moduli dal telefono, con un link: niente fogli da archiviare.",
    category: "Pazienti e visite",
    keywords: ["anamnesi", "questionario", "consenso informato", "firma", "otp", "codice", "privacy", "documenti", "carta", "link"],
    steps: [
      { img: "/academy/anamnesi-e-consensi/01-anamnesi.webp", at: [378, 556], click: true, caption: "Nella scheda del paziente, in Documenti → Anamnesi, scegli il modello e clicca Invia link: il paziente la compila dal telefono." },
      { img: "/academy/anamnesi-e-consensi/01-anamnesi.webp", at: [378, 623], caption: "Se è in studio, potete anche compilarla insieme." },
      { img: "/academy/anamnesi-e-consensi/02-moduli.webp", at: [878, 536], click: true, caption: "Per i consensi vai in Modulistica e scegli il modulo." },
      { img: "/academy/anamnesi-e-consensi/02-moduli.webp", at: [402, 579], click: true, caption: "Clicca Genera link: lo invii su WhatsApp o lo copi, e il paziente lo firma dal telefono." },
    ],
  },

  {
    slug: "cartella-parodontale",
    title: "La cartella parodontale",
    summary: "Sondaggio dente per dente, sanguinamento e placca con un clic, FMBS e FMPS calcolati da soli.",
    category: "Pazienti e visite",
    keywords: ["parodontale", "cartella parodontale", "sondaggio", "tasche", "sanguinamento", "placca", "mobilità", "forcazioni", "parodontologia", "rilevazione", "igiene", "paro"],
    steps: [
      { img: "/academy/cartella-parodontale/01-cartelle.webp", at: [880, 368], click: true, caption: "Nella scheda del paziente apri Clinica → Cartelle." },
      { img: "/academy/cartella-parodontale/01-cartelle.webp", at: [1354, 475], click: true, caption: "In Parodontale clicca Nuova rilevazione." },
      { img: "/academy/cartella-parodontale/02-vuota.webp", at: [367, 476], caption: "Si apre la cartella vuota, dente per dente. Parti dal primo punto." },
      { img: "/academy/cartella-parodontale/02-vuota.webp", at: [217, 204], caption: "Con l'avanzamento automatico, dopo ogni numero si passa da solo al punto successivo." },
      { img: "/academy/cartella-parodontale/03-sondaggio.webp", at: [505, 384], caption: "Inserisci la profondità di sondaggio: il grafico si disegna mentre scrivi e le tasche profonde si colorano." },
      { img: "/academy/cartella-parodontale/04-bop.webp", at: [487, 526], caption: "Segna sanguinamento e placca cliccando sui punti." },
      { img: "/academy/cartella-parodontale/05-riepilogo.webp", at: [1455, 113], caption: "In alto vedi subito FMBS e FMPS, le percentuali di sanguinamento e placca." },
      { img: "/academy/cartella-parodontale/05-riepilogo.webp", at: [155, 204], caption: "Puoi scrivere con il tastierino a schermo, comodo dal tablet." },
      { img: "/academy/cartella-parodontale/05-riepilogo.webp", at: [1466, 204], click: true, caption: "Quando hai finito, clicca Salva." },
    ],
  },

  /* ---------------- Preventivi e incassi ---------------- */
  {
    slug: "fare-un-preventivo",
    title: "Fare un preventivo",
    summary: "Voci per dente dal listino, totale automatico, firma in studio o invio su WhatsApp.",
    category: "Preventivi e incassi",
    keywords: ["preventivo", "rate", "finanziamento", "firma", "accettato", "piano di trattamento", "prezzi", "whatsapp", "sconto"],
    steps: [
      { img: "/academy/fare-un-preventivo/01-lista.webp", at: [1361, 497], click: true, caption: "Nella scheda del paziente apri Preventivi e fatture e clicca Nuovo preventivo." },
      { img: "/academy/fare-un-preventivo/02-editor.webp", at: [135, 250], caption: "Si apre l'editor: a sinistra i trattamenti del listino, al centro i denti." },
      { img: "/academy/fare-un-preventivo/02-editor.webp", at: [127, 161], click: true, caption: "Clicca un trattamento…" },
      { img: "/academy/fare-un-preventivo/03-denti.webp", at: [1235, 610], click: true, caption: "…e poi il dente: la voce si aggiunge con il prezzo del listino." },
      { img: "/academy/fare-un-preventivo/03-denti.webp", at: [498, 620], caption: "Puoi anche trascinare il trattamento sul dente. Qui una corona sul 46." },
      { img: "/academy/fare-un-preventivo/04-voci.webp", at: [720, 540], caption: "In basso trovi le voci: dente, descrizione, prezzo e sconto, tutto modificabile." },
      { img: "/academy/fare-un-preventivo/04-voci.webp", at: [1440, 641], caption: "Il totale si aggiorna da solo." },
      { img: "/academy/fare-un-preventivo/04-voci.webp", at: [1462, 26], click: true, caption: "Clicca Crea preventivo." },
      { img: "/academy/fare-un-preventivo/05-azioni.webp", at: [410, 509], click: true, caption: "Fallo firmare in studio…" },
      { img: "/academy/fare-un-preventivo/05-azioni.webp", at: [546, 509], caption: "…oppure invialo su WhatsApp. Se serve, aggiungi un finanziamento." },
      { img: "/academy/fare-un-preventivo/05-azioni.webp", at: [696, 509], caption: "Quando il paziente accetta, segnalo come accettato." },
    ],
  },
  {
    slug: "incassare-e-fatturare",
    title: "Incassare e fare la fattura",
    summary: "Dallo scadenzario all'incasso: scegli le prestazioni pagate e la fattura si emette subito.",
    category: "Preventivi e incassi",
    keywords: ["fattura", "incasso", "pagamento", "sistema ts", "pos", "contanti", "bonifico", "scadenzario", "da incassare", "cassa", "chiusura giornata", "bollo"],
    steps: [
      { img: "/academy/incassare-e-fatturare/03-scadenzario.webp", at: [95, 276], click: true, caption: "In Pazienti → Scadenzario vedi chi deve ancora pagare e da quanti giorni." },
      { img: "/academy/incassare-e-fatturare/03-scadenzario.webp", at: [1460, 392], click: true, caption: "Clicca Incassa: si apre la scheda del paziente." },
      { img: "/academy/incassare-e-fatturare/04-seleziona.webp", at: [420, 301], caption: "In Fatturazione trovi le prestazioni eseguite ancora da incassare. Spunta quelle che paga oggi." },
      { img: "/academy/incassare-e-fatturare/04-seleziona.webp", at: [405, 447], caption: "Il totale si calcola da solo." },
      { img: "/academy/incassare-e-fatturare/04-seleziona.webp", at: [1324, 447], click: true, caption: "Clicca Incassa le prestazioni scelte: la fattura si emette subito." },
      { img: "/academy/incassare-e-fatturare/02-fattura.webp", at: [1000, 135], caption: "La fattura riporta data, metodo di pagamento e bollo quando serve." },
      { img: "/academy/incassare-e-fatturare/02-fattura.webp", at: [402, 343], caption: "Da qui la stampi o la scarichi in PDF." },
      { img: "/academy/incassare-e-fatturare/01-prestazioni.webp", at: [1382, 284], caption: "In Prestazioni eseguite vedi a colpo d'occhio cosa è già pagato." },
    ],
  },

  /* ---------------- Comunicazione ---------------- */
  {
    slug: "campagne-di-richiamo",
    title: "Campagne di richiamo",
    summary: "Richiama i pazienti con l'igiene scaduta con un messaggio personale per ciascuno.",
    category: "Comunicazione",
    keywords: ["campagna", "richiamo", "recall", "igiene", "whatsapp", "messaggi", "marketing", "pazienti persi", "segmento", "consenso marketing"],
    steps: [
      { img: "/academy/campagne-di-richiamo/01-nuova.webp", at: [405, 126], click: true, caption: "In Comunicazioni apri Campagne." },
      { img: "/academy/campagne-di-richiamo/01-nuova.webp", at: [360, 286], click: true, caption: "Scegli a chi scrivere." },
      { img: "/academy/campagne-di-richiamo/02-segmenti.webp", at: [350, 626], click: true, caption: "Per esempio i pazienti con l'igiene scaduta." },
      { img: "/academy/campagne-di-richiamo/03-messaggio.webp", at: [560, 333], caption: "Holyndent conta chi riceverà il messaggio ed esclude chi ha già un appuntamento." },
      { img: "/academy/campagne-di-richiamo/03-messaggio.webp", at: [294, 468], caption: "Per un richiamo legato alla cura togli la spunta promozionale. Le promozioni vanno solo a chi ha dato il consenso al marketing." },
      { img: "/academy/campagne-di-richiamo/03-messaggio.webp", at: [880, 568], caption: "Scrivi il messaggio. Con {nome} ogni paziente riceve il suo nome." },
      { img: "/academy/campagne-di-richiamo/03-messaggio.webp", at: [1426, 523], caption: "Se vuoi, fatti proporre il testo e rileggilo prima dell'invio." },
      { img: "/academy/campagne-di-richiamo/03-messaggio.webp", at: [352, 676], click: true, caption: "Salva come bozza: non parte nulla finché non approvi." },
      { img: "/academy/campagne-di-richiamo/04-invio.webp", at: [880, 562], caption: "Le campagne approvate partono scaglionate, al massimo 20 messaggi al giorno." },
    ],
  },

  /* ---------------- Magazzino ---------------- */
  {
    slug: "magazzino-e-scorte",
    title: "Magazzino e scorte",
    summary: "Sapere cosa manca prima che manchi: sotto scorta, carichi e prelievi con codice a barre.",
    category: "Magazzino",
    keywords: ["magazzino", "scorte", "sotto scorta", "materiali", "carico", "scarico", "codice a barre", "fornitori", "ordini", "inventario", "acquisti"],
    steps: [
      { img: "/academy/magazzino-e-scorte/01-sottoscorta.webp", at: [90, 387], click: true, caption: "In Acquisti apri Magazzino." },
      { img: "/academy/magazzino-e-scorte/01-sottoscorta.webp", at: [741, 150], click: true, caption: "Con Sotto scorta vedi subito cosa sta per finire." },
      { img: "/academy/magazzino-e-scorte/01-sottoscorta.webp", at: [790, 216], caption: "Ogni articolo ha una scorta minima: quando scende sotto, diventa rosso." },
      { img: "/academy/magazzino-e-scorte/01-sottoscorta.webp", at: [925, 145], click: true, caption: "Arrivato del materiale senza fattura? Clicca Carico." },
      { img: "/academy/magazzino-e-scorte/03-quantita.webp", at: [765, 339], caption: "Scrivi la quantità e scegli la causale." },
      { img: "/academy/magazzino-e-scorte/03-quantita.webp", at: [760, 434], caption: "Il materiale comprato con fattura si carica da solo quando registri la fattura d'acquisto." },
      { img: "/academy/magazzino-e-scorte/03-quantita.webp", at: [875, 546], click: true, caption: "Clicca Registra." },
      { img: "/academy/magazzino-e-scorte/04-prelievo.webp", at: [83, 418], click: true, caption: "In Prelievo prepari la postazione per il tablet del magazzino." },
      { img: "/academy/magazzino-e-scorte/04-prelievo.webp", at: [546, 320], caption: "Chi prende un materiale passa il codice a barre e il magazzino si scarica da solo." },
      { img: "/academy/magazzino-e-scorte/04-prelievo.webp", at: [588, 520], caption: "Se vuoi sapere chi ha preso cosa, attiva il badge." },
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
      { img: "/academy/i-numeri-dello-studio/01-mese.webp", at: [81, 364], click: true, caption: "Apri Analisi → Il mese." },
      { img: "/academy/i-numeri-dello-studio/01-mese.webp", at: [880, 192], caption: "Produzione, ricavi, incassato, costi e margine del mese, confrontati con il mese prima." },
      { img: "/academy/i-numeri-dello-studio/01-mese.webp", at: [760, 523], caption: "In Da fare trovi cosa conviene fare subito, per esempio i preventivi in attesa di risposta." },
      { img: "/academy/i-numeri-dello-studio/01-mese.webp", at: [1390, 106], caption: "Con un clic prepari il pacchetto per il commercialista." },
      { img: "/academy/i-numeri-dello-studio/02-domanda.webp", at: [840, 638], caption: "Hai una domanda sui numeri? Scrivila qui: la risposta usa solo i dati dello studio." },
      { img: "/academy/i-numeri-dello-studio/03-conversioni.webp", at: [88, 485], click: true, caption: "In Preventivi vedi quante prime visite diventano preventivi accettati." },
      { img: "/academy/i-numeri-dello-studio/03-conversioni.webp", at: [880, 560], caption: "Il dettaglio è per dentista: così capisci dove intervenire, con i numeri." },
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
