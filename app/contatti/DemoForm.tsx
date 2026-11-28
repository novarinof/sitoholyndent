"use client";

import { useState } from "react";
import { BOOKING_URL, CONTACT_EMAIL } from "@/lib/site";

const field =
  "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] outline-none transition focus:border-ink focus:ring-4 focus:ring-lime/40";

/**
 * Le richieste arrivano a CONTACT_EMAIL tramite Web3Forms.
 * La chiave si imposta su Vercel come NEXT_PUBLIC_WEB3FORMS_KEY (gratuita su web3forms.com).
 * Senza chiave il modulo apre il programma di posta con il messaggio già compilato.
 */
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const LABELS: Record<string, string> = {
  nome: "Nome e cognome",
  studio: "Studio",
  email: "Email",
  telefono: "Telefono",
  poltrone: "Poltrone",
  messaggio: "Messaggio",
};

type Status = "idle" | "sending" | "sent" | "error";

export function BookingLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-ink ${className}`}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </svg>
      Prenota tu l&apos;orario della call
    </a>
  );
}

export default function DemoForm({ source = "Contatti" }: { source?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  if (status === "sent") {
    return (
      <div className="py-12 text-center">
        <div className="text-5xl">🎉</div>
        <h2 className="mt-4 text-2xl font-bold tracking-tight">Grazie, richiesta ricevuta!</h2>
        <p className="mx-auto mt-2 max-w-sm text-muted">
          Ti ricontattiamo a breve per fissare la demo. Se preferisci, scegli subito tu giorno e orario.
        </p>
        <BookingLink className="mt-6" />
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;

    const nome = String(data.get("nome") ?? "");
    const studio = String(data.get("studio") ?? "");
    const subject = `Richiesta demo Holyndent: ${studio || nome}`;

    if (!WEB3FORMS_KEY) {
      const body = Object.keys(LABELS)
        .map((k) => `${LABELS[k]}: ${String(data.get(k) ?? "")}`)
        .join("\n");
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `${body}\nPagina: ${source}`,
      )}`;
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const payload: Record<string, string> = {
        access_key: WEB3FORMS_KEY,
        subject,
        from_name: "Sito Holyndent",
        replyto: String(data.get("email") ?? ""),
        pagina: source,
      };
      for (const k of Object.keys(LABELS)) payload[LABELS[k]] = String(data.get(k) ?? "");
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("invio non riuscito");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="text-sm font-medium">
        Nome e cognome
        <input required name="nome" autoComplete="name" className={field} placeholder="Mario Rossi" />
      </label>
      <label className="text-sm font-medium">
        Nome dello studio
        <input required name="studio" autoComplete="organization" className={field} placeholder="Studio Dentistico Rossi" />
      </label>
      <label className="text-sm font-medium">
        Email
        <input required type="email" name="email" autoComplete="email" className={field} placeholder="mario@studio.it" />
      </label>
      <label className="text-sm font-medium">
        Telefono
        <input type="tel" name="telefono" autoComplete="tel" className={field} placeholder="333 123 4567" />
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        Numero di poltrone
        <select name="poltrone" className={field} defaultValue="">
          <option value="" disabled>
            Seleziona
          </option>
          <option>1–2</option>
          <option>3–4</option>
          <option>5 o più, o più sedi</option>
        </select>
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        Messaggio (facoltativo)
        <textarea name="messaggio" rows={4} className={field} placeholder="Raccontaci del tuo studio…" />
      </label>
      <label className="flex items-start gap-3 text-sm text-muted sm:col-span-2">
        <input required type="checkbox" className="mt-1 h-4 w-4 accent-ink" />
        Acconsento al trattamento dei dati personali secondo la privacy policy.
      </label>
      {status === "error" && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2">
          Non siamo riusciti a inviare la richiesta. Riprova oppure scrivici a{" "}
          <a className="font-semibold underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-lime px-6 py-3.5 font-semibold text-ink transition hover:bg-lime-600 disabled:opacity-60 sm:col-span-2"
      >
        {status === "sending" ? "Invio in corso…" : "Richiedi la demo"}
      </button>
      <div className="flex flex-col items-center gap-3 border-t border-line pt-5 text-center text-sm text-muted sm:col-span-2">
        Preferisci scegliere tu giorno e orario?
        <BookingLink />
      </div>
    </form>
  );
}
