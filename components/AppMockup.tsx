/**
 * Segnaposto grafico che imita una finestra del gestionale.
 * Verrà sostituito con gli screenshot reali di Holyndent.
 */
export default function AppMockup({ label = "Anteprima del gestionale" }: { label?: string }) {
  const hours = ["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "15:00"];
  const appts: Record<number, { col: number; text: string; tone: string }[]> = {
    0: [{ col: 0, text: "Igiene · M. Rossi", tone: "bg-brand-100 text-brand-700" }],
    1: [
      { col: 1, text: "Visita · L. Bianchi", tone: "bg-emerald-100 text-emerald-700" },
      { col: 3, text: "Impianto · G. Verdi", tone: "bg-amber-100 text-amber-700" },
    ],
    2: [{ col: 2, text: "Controllo · A. Neri", tone: "bg-brand-100 text-brand-700" }],
    3: [
      { col: 0, text: "Otturazione · S. Gallo", tone: "bg-rose-100 text-rose-700" },
      { col: 4, text: "Ortodonzia · F. Costa", tone: "bg-violet-100 text-violet-700" },
    ],
    5: [{ col: 1, text: "Sbiancamento · E. Ferri", tone: "bg-emerald-100 text-emerald-700" }],
    6: [{ col: 3, text: "Prima visita · R. Conti", tone: "bg-brand-100 text-brand-700" }],
  };
  const days = ["Lun", "Mar", "Mer", "Gio", "Ven"];

  return (
    <div
      role="img"
      aria-label={label}
      className="overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_40px_120px_-30px_rgba(16,82,184,0.35)]"
    >
      <div className="flex items-center gap-2 border-b border-line bg-soft px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-4 text-xs text-muted">Holyndent · Agenda</span>
      </div>
      <div className="flex">
        <aside className="hidden w-44 shrink-0 border-r border-line p-4 sm:block">
          {["Agenda", "Pazienti", "Preventivi", "Fatture", "Magazzino", "Statistiche"].map((i, n) => (
            <div
              key={i}
              className={`mb-1 rounded-lg px-3 py-2 text-xs ${n === 0 ? "bg-brand-50 font-medium text-brand-700" : "text-muted"}`}
            >
              {i}
            </div>
          ))}
        </aside>
        <div className="flex-1 p-4">
          <div className="grid grid-cols-[48px_repeat(5,1fr)] gap-1 text-[10px] sm:text-xs">
            <div />
            {days.map((d) => (
              <div key={d} className="pb-2 text-center font-medium text-muted">
                {d}
              </div>
            ))}
            {hours.map((h, r) => (
              <div key={h} className="contents">
                <div className="py-2 text-muted">{h}</div>
                {days.map((_, c) => {
                  const a = appts[r]?.find((x) => x.col === c);
                  return (
                    <div key={c} className="min-h-9 rounded-md border border-line/60 p-0.5">
                      {a && (
                        <div className={`h-full truncate rounded px-1.5 py-1 ${a.tone}`}>{a.text}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
