/** Champ d'application du KSchG (§§ 1, 23) et indemnité de § 1a (montant brut seulement). */
import { P } from './params';
import { moisPleins, type ISO } from './dates';
/** Effectif pondéré : temps plein 1, ≤ 20 h 0,5, ≤ 30 h 0,75 (§ 23 Abs. 1 Satz 4 KSchG ; apprentis non comptés). */
export function effectif(vollzeit: number, bis20: number, bis30: number): number {
  const [a, b] = P.kschg.teilzeit;
  return vollzeit + bis20 * a.faktor + bis30 * b.faktor;
}
/** `altBeschaeftigte` : effectif pondéré des salariés déjà là au 31.12.2003 (régime ancien, seuil 5), 0 si inconnu. */
export function kschgGilt(eff: number, eintritt: ISO, heute: ISO, altBeschaeftigte = 0) {
  const k = P.kschg;
  const monate = moisPleins(eintritt, heute);
  const wartezeit = monate >= k.wartezeit_monate;
  const neu = eff > k.schwelle_neu;
  const alt = eintritt <= k.stichtag_neu && altBeschaeftigte > k.schwelle_alt;
  const betrieb = neu || alt;
  return { monate, wartezeit, betrieb, neu, alt, gilt: wartezeit && betrieb };
}
/** § 1a Abs. 2 : 0,5 salaire mensuel par année ; une fraction de plus de 6 mois compte pour une année. */
export function abfindung1a(monatsverdienst: number, monate: number) {
  const k = P.kschg;
  const jahre = Math.floor(monate / 12) + (monate % 12 > k.abfindung_rundung_monate ? 1 : 0);
  return { jahre, betrag: Math.round(k.abfindung_1a_faktor * monatsverdienst * jahre * 100) / 100 };
}
/** Plafond de l'indemnité fixée par le juge (§ 10 KSchG), en mois de salaire. */
export function abfindungDeckel(alter: number, jahre: number): number {
  return (P.kschg.abfindung_10 as Array<{ alter: number; jahre: number; monate: number }>).filter((s) => alter >= s.alter && jahre >= s.jahre).at(-1)!.monate;
}
