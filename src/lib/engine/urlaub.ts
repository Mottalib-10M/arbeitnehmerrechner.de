/** Congés : Teilurlaub (§§ 4, 5 BUrlG), Urlaubsentgelt et Abgeltung (§§ 7, 11), expiration (§ 7 Abs. 3 et BAG 9 AZR 245/19),
 *  Bildungsurlaub par Land, Sonderurlaub au décès (§ 616 BGB, § 29 TVöD / TV-L). */
import { P } from './params';
import { addDays, addMonths, moisPleins, type ISO } from './dates';
const U = () => P.urlaub;
/** Jours minimaux pour `tage` jours travaillés par semaine (24 Werktage sur 6 jours). */
export const mindestUrlaub = (tage: number) => (P.basis.urlaub_werktage * Math.min(tage, P.basis.werktage_woche)) / P.basis.werktage_woche;
/** Fraction ≥ ½ jour arrondie au jour entier (§ 5 Abs. 2), sinon gardée. */
export const rundeUrlaub = (x: number) => (x - Math.floor(x) >= U().rundung_ab ? Math.ceil(x) : Math.round(x * 100) / 100);
/** Droit de l'année civile de `ende` pour un contrat né le `eintritt` ; `ende` = fin du contrat (ou 31.12 s'il continue). */
export function teilurlaub(eintritt: ISO, ende: ISO, jahresurlaub: number) {
  const y = ende.slice(0, 4), jan1 = `${y}-01-01`, dez31 = `${y}-12-31`, jun30 = `${y}-06-30`;
  const wzEnde = addMonths(eintritt, U().wartezeit_monate); // premier jour après la Wartezeit
  const endetVorher = ende < dez31;
  let fall: 'voll' | 'a' | 'b' | 'c' = 'voll', monate = 12;
  if (wzEnde > addDays(ende, 1)) { fall = eintritt >= jan1 && !endetVorher ? 'a' : 'b'; monate = moisPleins(eintritt, addDays(ende, 1)); }
  else if (eintritt >= jan1 && wzEnde > addDays(dez31, 1)) { fall = 'a'; monate = moisPleins(eintritt, addDays(dez31, 1)); }
  else if (endetVorher && ende <= jun30) { fall = 'c'; monate = moisPleins(eintritt > jan1 ? eintritt : jan1, addDays(ende, 1)); }
  const roh = fall === 'voll' ? jahresurlaub : (jahresurlaub * monate) / U().zwoelftel;
  return { fall, monate, roh, tage: fall === 'voll' ? jahresurlaub : rundeUrlaub(roh), wartezeitEnde: addDays(wzEnde, -1) };
}
/** Urlaubsentgelt d'un jour : gain des 13 dernières semaines (≈ 3 mois) ÷ jours travaillés sur 13 semaines (§ 11). */
export const tagesentgelt = (monatsbrutto: number, tageWoche: number) => (monatsbrutto * U().entgelt_wochen) / U().wochen_pro_monat / (U().entgelt_wochen * tageWoche);
export const abgeltung = (tage: number, monatsbrutto: number, tageWoche: number) => Math.round(tage * tagesentgelt(monatsbrutto, tageWoche) * 100) / 100;
/** Expiration du congé légal de l'année `jahr`. `krank` : 'nein', 'ganz' (malade sans interruption depuis le 1er janvier),
 *  'spaeter' (a travaillé puis tombé malade). `hingewiesen` : l'employeur a informé et invité à temps. */
export function verfall(jahr: number, hingewiesen: boolean, krank: 'nein' | 'ganz' | 'spaeter') {
  const sp = `${jahr + 1}-${U().uebertrag_bis}`;
  const lang = addMonths(`${jahr}-12-31`, U().verfall_krank_monate);
  if (krank === 'ganz') return { verfaellt: true, am: lang, uebertrag: '', grund: 'krank15' as const };
  if (!hingewiesen) return { verfaellt: false, am: '', uebertrag: '', grund: 'hinweis' as const };
  if (krank === 'spaeter') return { verfaellt: true, am: lang, uebertrag: '', grund: 'krank15' as const };
  return { verfaellt: true, am: `${jahr}-12-31`, uebertrag: sp, grund: 'jahresende' as const };
}
type Land = { name: string; tage: number; periode?: number; antrag_wochen?: number; wartezeit?: number | null; ab_2027?: { tage: number; periode: number; antrag_wochen: number; wartezeit: number }; hinweis?: { de: string; en: string } };
export const LAENDER = Object.keys(P.bildung.laender) as string[];
/** Bildungsurlaub : jours pour `tageWoche` jours par semaine, dernier jour pour la demande avant `kurs`. */
export function bildungsurlaub(code: string, tageWoche: number, kurs: ISO) {
  const l0 = (P.bildung.laender as Record<string, Land>)[code];
  const l = l0.ab_2027 && kurs >= '2027-01-01' ? { ...l0, ...l0.ab_2027 } : l0;
  if (!l.tage) return { gesetz: false as const, name: l0.name, hinweis: l0.hinweis };
  const tage = Math.round((l.tage * Math.min(tageWoche, 5)) / 5 * 10) / 10;
  return { gesetz: true as const, name: l0.name, tage, periode: l.periode!, antragBis: addDays(kurs, -7 * l.antrag_wochen!), antragWochen: l.antrag_wochen!, wartezeit: l.wartezeit ?? null, hinweis: l0.hinweis };
}
export type Angehoeriger = 'ehegatte' | 'kind' | 'elternteil' | 'geschwister' | 'grosseltern' | 'schwiegereltern' | 'lebensgefaehrte';
/** Jours payés au décès d'un proche : TVöD / TV-L § 29 Abs. 1 b ; droit commun : aucun nombre de jours dans § 616 BGB. */
export function sonderurlaubTod(regime: 'gesetz' | 'tvoed' | 'tvl', wer: Angehoeriger) {
  const s = P.sonderurlaub;
  if (regime === 'gesetz') return { tage: null, ermessen: 0 };
  const liste = [...(s.tarif_tod_angehoerige as string[]), ...(regime === 'tvoed' ? (s.tarif_tod_angehoerige_tvoed as string[]) : [])];
  return { tage: liste.includes(wer) ? s.tarif_tod_tage : 0, ermessen: s.tarif_ermessen_max_tage };
}
