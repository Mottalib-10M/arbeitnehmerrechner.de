/** Coût d'une Kündigungsschutzklage en 1re instance : Streitwert (§ 42 Abs. 2 GKG), frais de justice (§ 34 GKG, KV 8210),
 *  honoraires d'avocat (§ 13 RVG, VV 3100, 3104, 1003, 7002, 7008). Chaque partie paie son avocat (§ 12a ArbGG). */
import { P } from './params';
type Tab = { basis: number; stufen: number[][] };
/** Gebühr d'une table par paliers : base jusqu'à 500 €, puis + montant par tranche commencée. */
export function wertgebuehr(t: Tab, wert: number): number {
  let g = t.basis, unten = 500;
  for (const [bis, schritt, plus] of t.stufen) {
    if (wert <= unten) break;
    g += Math.ceil((Math.min(wert, bis) - unten) / schritt) * plus;
    unten = bis;
  }
  return Math.round(g * 100) / 100;
}
export const gkg = (w: number) => wertgebuehr(P.kosten.gkg, w);
export const rvg = (w: number) => wertgebuehr(P.kosten.rvg, w);
export const streitwert = (monatsbrutto: number) => monatsbrutto * P.kosten.streitwert_monate;
const r2 = (x: number) => Math.round(x * 100) / 100;
/** `ausgang` : 'urteil' (jugement), 'vergleich' (transaction en cours de procédure, frais de justice supprimés). */
export function klagekosten(monatsbrutto: number, ausgang: 'urteil' | 'vergleich', anwalt = true) {
  const k = P.kosten, w = streitwert(monatsbrutto), g1 = rvg(w);
  const gericht = ausgang === 'vergleich' ? 0 : r2(k.gericht_satz * gkg(w));
  const verfahren = anwalt ? r2(k.verfahren * g1) : 0;
  const termin = anwalt ? r2(k.termin * g1) : 0;
  const einigung = anwalt && ausgang === 'vergleich' ? r2(k.einigung * g1) : 0;
  const pauschale = anwalt ? Math.min(k.pauschale_max, r2(k.pauschale_satz * (verfahren + termin + einigung))) : 0;
  const netto = r2(verfahren + termin + einigung + pauschale);
  const mwst = r2(netto * k.mwst);
  const anwaltGesamt = r2(netto + mwst);
  return { streitwert: w, gericht, verfahren, termin, einigung, pauschale, mwst, anwalt: anwaltGesamt, summe: r2(gericht + anwaltGesamt) };
}
