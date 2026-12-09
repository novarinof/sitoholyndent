"use client";

import { ListinoScreen, PromemoriaScreen, SetupScreen, TeamScreen, type P } from "./screens-setup";
import { AppuntamentoScreen, ConsensiScreen, PazienteScreen, VisitaScreen } from "./screens-daily";
import { MedicaScreen, ParoScreen, RicetteScreen } from "./screens-clinica";
import { PromoCarta, PromoSegreteria, PromoTempo } from "./promo";
import { AnalisiScreen, CampagnaScreen, IncassoScreen, MagazzinoScreen, PreventivoScreen } from "./screens-office";

/** Schermate dei video, per nome (campo "screen" dei passi in lib/academy.ts). */
export const ACADEMY_SCREENS: Record<string, (p: P) => React.ReactElement> = {
  setup: SetupScreen,
  team: TeamScreen,
  listino: ListinoScreen,
  promemoria: PromemoriaScreen,
  appuntamento: AppuntamentoScreen,
  paziente: PazienteScreen,
  visita: VisitaScreen,
  consensi: ConsensiScreen,
  paro: ParoScreen,
  medica: MedicaScreen,
  ricette: RicetteScreen,
  preventivo: PreventivoScreen,
  incasso: IncassoScreen,
  campagna: CampagnaScreen,
  magazzino: MagazzinoScreen,
  analisi: AnalisiScreen,
  "promo-carta": PromoCarta,
  "promo-segreteria": PromoSegreteria,
  "promo-tempo": PromoTempo,
};
