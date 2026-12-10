"use client";

import { PromoCarta, PromoSegreteria, PromoTempo, type P } from "./promo";

/** Schermate animate dei video promo (campo "screen" dei passi in lib/academy.ts).
 *  I tutorial usano screenshot veri del gestionale (campo "img"). */
export const ACADEMY_SCREENS: Record<string, (p: P) => React.ReactElement> = {
  "promo-carta": PromoCarta,
  "promo-segreteria": PromoSegreteria,
  "promo-tempo": PromoTempo,
};
