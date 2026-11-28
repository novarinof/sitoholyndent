"use client";

import { useState } from "react";

const field =
  "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

export default function DemoForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="py-16 text-center">
        <div className="text-5xl">🎉</div>
        <h2 className="mt-6 text-2xl font-semibold">Grazie, richiesta ricevuta!</h2>
        <p className="mt-3 text-muted">Ti ricontatteremo a breve per fissare la demo.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: collegare l'invio a un servizio email / CRM
        setSent(true);
      }}
      className="grid gap-5 sm:grid-cols-2"
    >
      <label className="text-sm font-medium">
        Nome e cognome
        <input required name="nome" className={field} placeholder="Mario Rossi" />
      </label>
      <label className="text-sm font-medium">
        Nome dello studio
        <input required name="studio" className={field} placeholder="Studio Dentistico Rossi" />
      </label>
      <label className="text-sm font-medium">
        Email
        <input required type="email" name="email" className={field} placeholder="mario@studio.it" />
      </label>
      <label className="text-sm font-medium">
        Telefono
        <input type="tel" name="telefono" className={field} placeholder="333 123 4567" />
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        Numero di poltrone
        <select name="poltrone" className={field} defaultValue="">
          <option value="" disabled>
            Seleziona
          </option>
          <option>1</option>
          <option>2–4</option>
          <option>5 o più</option>
        </select>
      </label>
      <label className="text-sm font-medium sm:col-span-2">
        Messaggio (facoltativo)
        <textarea name="messaggio" rows={4} className={field} placeholder="Raccontaci del tuo studio…" />
      </label>
      <label className="flex items-start gap-3 text-sm text-muted sm:col-span-2">
        <input required type="checkbox" className="mt-1 h-4 w-4 accent-brand-600" />
        Acconsento al trattamento dei dati personali secondo la privacy policy.
      </label>
      <button
        type="submit"
        className="rounded-full bg-brand-600 px-6 py-3.5 font-medium text-white transition hover:bg-brand-700 sm:col-span-2"
      >
        Richiedi la demo
      </button>
    </form>
  );
}
