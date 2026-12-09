"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CATEGORIES, formatDuration, searchText, startVideos, videoDuration, videos, type Video } from "@/lib/academy";
import Thumb from "./Thumb";

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

function Card({ v, n }: { v: Video; n?: number }) {
  return (
    <Link href={`/academy/${v.slug}`} className="group block">
      <Thumb video={v} />
      <div className="mt-3 flex items-center gap-2 text-xs text-muted">
        {n && <span className="rounded-full bg-lime px-2 py-0.5 font-semibold text-ink">Passo {n}</span>}
        <span>{v.category}</span>
        <span aria-hidden>·</span>
        <span>{formatDuration(videoDuration(v))}</span>
      </div>
      <h3 className="mt-1.5 text-lg font-bold leading-snug tracking-[-0.01em] group-hover:underline group-hover:underline-offset-4">{v.title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted">{v.summary}</p>
    </Link>
  );
}

export default function AcademyBrowser() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | null>(null);

  const results = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    return videos.filter((v) => {
      if (cat && v.category !== cat) return false;
      const hay = norm(searchText(v));
      return words.every((w) => hay.includes(w));
    });
  }, [q, cat]);

  const searching = q.trim() !== "" || cat !== null;

  return (
    <>
      {/* Ricerca */}
      <div className="mx-auto max-w-2xl">
        <label htmlFor="academy-search" className="sr-only">
          Cerca un video
        </label>
        <div className="flex items-center gap-3 rounded-full border border-line bg-white px-5 py-3.5 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.25)] focus-within:border-ink">
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3" />
          </svg>
          <input
            id="academy-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cerca: paziente, preventivo, fattura, WhatsApp…"
            className="w-full bg-transparent text-[15px] outline-none placeholder:text-muted"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} className="text-sm font-semibold text-muted hover:text-ink">
              Cancella
            </button>
          )}
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(cat === c ? null : c)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                cat === c ? "border-ink bg-ink text-white" : "border-line text-muted hover:border-ink hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {searching ? (
        <section className="mt-14" aria-live="polite">
          <p className="text-sm text-muted">
            {results.length === 0 ? "Nessun video trovato." : `${results.length} ${results.length === 1 ? "video" : "video"} ${q.trim() ? `per «${q.trim()}»` : ""}`}
          </p>
          {results.length === 0 ? (
            <div className="mt-6 rounded-3xl bg-soft p-8 text-center">
              <p className="text-lg font-semibold">Non trovi quello che cerchi?</p>
              <p className="mt-2 text-muted">Scrivici: ti rispondiamo noi, e magari il prossimo video lo facciamo proprio su questo.</p>
              <Link href="/contatti" className="mt-5 inline-flex rounded-full bg-lime px-6 py-3 font-semibold text-ink hover:bg-lime-600">
                Scrivici →
              </Link>
            </div>
          ) : (
            <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((v) => (
                <Card key={v.slug} v={v} n={v.start} />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Per iniziare */}
          <section className="mt-16 rounded-[32px] bg-soft p-6 sm:p-10">
            <p className="eyebrow">Per iniziare</p>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
              <h2 className="max-w-xl text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
                Quattro video per preparare lo studio. <em className="font-bold">Poi si parte.</em>
              </h2>
              <p className="max-w-sm text-muted">
                Guardali in ordine: in tutto meno di 4 minuti. L&apos;import dei dati dal vecchio gestionale lo facciamo noi.
              </p>
            </div>
            <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {startVideos.map((v) => (
                <Card key={v.slug} v={v} n={v.start} />
              ))}
            </div>
          </section>

          {/* Tutti i video per area */}
          {CATEGORIES.filter((c) => c !== "Per iniziare").map((c) => {
            const list = videos.filter((v) => v.category === c);
            if (!list.length) return null;
            return (
              <section key={c} className="mt-16">
                <h2 className="text-2xl font-bold tracking-[-0.02em]">{c}</h2>
                <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((v) => (
                    <Card key={v.slug} v={v} />
                  ))}
                </div>
              </section>
            );
          })}
        </>
      )}
    </>
  );
}
