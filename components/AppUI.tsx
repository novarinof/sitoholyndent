/** Piccola riproduzione dell'interfaccia del gestionale, usata nelle animazioni del sito. */

/* ---------- Piccola riproduzione dell'interfaccia del gestionale ---------- */

export const APP_BG = "bg-[#f9fafc]";
export const NAVY = "bg-[#121828]";
export const INDIGO = "bg-[#4e40d3]";

const icons: Record<string, string> = {
  Home: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  Pazienti: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 11a3 3 0 1 0 0-6M22 21a6 6 0 0 0-4-5.6",
  Calendario: "M4 6h16v15H4zM4 10h16M9 3v4M15 3v4",
  Comunicazioni: "M4 5h16v11H9l-5 4z",
  Acquisti: "M3 4h3l2 12h11l2-8H7M9 20h.01M18 20h.01",
  Analisi: "M5 20V10M12 20V4M19 20v-7",
  Impostazioni: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-2-4-2 1-2-2V4h-4v2L9 8 7 7 5 11l2 1v0l-2 1 2 4 2-1 2 2v2h4v-2l2-2 2 1 2-4z",
};

export function Icon({ d, className = "h-3.5 w-3.5" }: { d: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

/** Finestra del gestionale: barra laterale blu notte e area di lavoro chiara, come nell'app vera. */
export function AppWindow({
  active,
  sub,
  className = "",
  dataA = "card",
  bare = false,
  subActive = 0,
  studio = "Studio Demo",
  children,
}: {
  studio?: string;
  active: string;
  sub?: string[];
  className?: string;
  dataA?: string;
  /** Senza bordo e ombra, a tutta altezza, barra laterale sempre visibile (per le schermate in cornice). */
  bare?: boolean;
  subActive?: number;
  children: React.ReactNode;
}) {
  return (
    <div
      data-a={dataA}
      className={`flex overflow-hidden bg-white font-[ui-sans-serif,system-ui,-apple-system,'Segoe_UI',sans-serif] text-[#1a1f2e] ${
        bare ? "h-full" : "rounded-2xl border border-black/10 shadow-2xl shadow-black/15"
      } ${className}`}
    >
      <aside className={`${NAVY} ${bare ? "flex" : "hidden sm:flex"} w-[132px] shrink-0 flex-col px-2 py-3 text-white`}>
        <div className="flex items-center gap-2 px-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/mark.svg" alt="" className="h-6 w-6 rounded-md bg-white p-0.5" />
          <div className="leading-tight">
            <div className="text-[11px]">
              holyn<b>dent</b>
            </div>
            <div className="text-[8px] text-white/50">{studio}</div>
          </div>
        </div>
        <nav className="mt-4 space-y-0.5 text-[10px]">
          {Object.keys(icons).map((k) => (
            <div key={k}>
              <div
                data-t={`nav-${k}`}
                className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                  k === active && !sub ? `${INDIGO} text-white` : "text-white/75"
                }`}
              >
                <Icon d={icons[k]} className="h-3 w-3" />
                {k}
              </div>
              {k === active &&
                sub?.map((x, i) => (
                  <div
                    key={x}
                    data-t={`sub-${x}`}
                    className={`ml-3 mt-0.5 rounded-md px-2 py-1 text-[9px] ${i === subActive ? `${INDIGO} text-white` : "text-white/65"}`}
                  >
                    {x}
                  </div>
                ))}
            </div>
          ))}
        </nav>
      </aside>
      <div className={`${APP_BG} min-w-0 flex-1 p-3 sm:p-4`}>{children}</div>
    </div>
  );
}

/** Cerchio che simula un tocco o un clic. */
export function Tap({ className = "" }: { className?: string }) {
  return (
    <span
      data-a="tap"
      aria-hidden
      className={`pointer-events-none absolute h-5 w-5 rounded-full border-2 border-[#4e40d3] bg-[#4e40d3]/20 opacity-0 ${className}`}
    />
  );
}

