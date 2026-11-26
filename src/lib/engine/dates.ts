/** Dates en jours entiers (UTC), fins de délais (§§ 187, 188, 193 BGB ; § 222 ZPO) et jours fériés valables dans tous les Länder. */
import { P } from './params';
export type ISO = string;
const MS = 86_400_000;
/** « 2026-12-01 » → numéro de jour (depuis 1970-01-01). C'est la valeur numérique d'un champ date des outils. */
export const jour = (iso: ISO): number => Math.round(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / MS);
export const iso = (j: number): ISO => new Date(j * MS).toISOString().slice(0, 10);
export const addDays = (d: ISO, n: number): ISO => iso(jour(d) + n);
/** 0 = dimanche … 6 = samedi. */
export const wochentag = (d: ISO): number => new Date(jour(d) * MS).getUTCDay();
/** Même quantième n mois plus tard ; s'il n'existe pas, dernier jour du mois (§ 188 Abs. 3 BGB). */
export function addMonths(d: ISO, n: number): ISO {
  const y = +d.slice(0, 4), m = +d.slice(5, 7) - 1 + n, day = +d.slice(8, 10);
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(day, last))).toISOString().slice(0, 10);
}
export const finDeMois = (d: ISO): ISO => new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7), 0)).toISOString().slice(0, 10);
/** Dimanche de Pâques (algorithme de Gauss, calendrier grégorien). */
export function ostern(y: number): ISO {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
  return `${y}-${String(mo).padStart(2, '0')}-${String(da).padStart(2, '0')}`;
}
/** Jours fériés communs à tous les Länder (les fêtes propres à un Land ne sont pas comptées). */
export function feiertageBund(y: number): ISO[] {
  const fixes = (P.frist.feiertage_bundesweit as string[]).map((md) => `${y}-${md}`);
  return [...fixes, ...(P.frist.feiertage_ostern_offset as number[]).map((o) => addDays(ostern(y), o))].sort();
}
export const istFeiertag = (d: ISO) => feiertageBund(+d.slice(0, 4)).includes(d);
export const istWerktagMoFr = (d: ISO) => { const w = wochentag(d); return w !== 0 && w !== 6 && !istFeiertag(d); };
/** Samedi, dimanche ou jour férié → jour ouvré suivant (§ 193 BGB, § 222 Abs. 2 ZPO). */
export function naechsterWerktag(d: ISO): ISO { let x = d; while (!istWerktagMoFr(x)) x = addDays(x, 1); return x; }
/** Fin d'un délai en semaines compté à partir d'un événement (§ 187 Abs. 1, § 188 Abs. 2 BGB) : même jour de la semaine. */
export const finSemaines = (evt: ISO, w: number): ISO => addDays(evt, 7 * w);
/** Fin d'un délai en mois compté à partir d'un événement (§ 188 Abs. 2 et 3 BGB). */
export const finMois = (evt: ISO, n: number): ISO => addMonths(evt, n);
/** Délai en semaines, reporté au jour ouvré suivant s'il tombe un samedi, dimanche ou jour férié. */
export function frist(evt: ISO, w: number) { const roh = finSemaines(evt, w); const ende = naechsterWerktag(roh); return { roh, ende, verschoben: ende !== roh }; }
/** Mois pleins écoulés entre deux dates (d'un quantième au même quantième). */
export function moisPleins(von: ISO, bis: ISO): number { let n = 0; while (addMonths(von, n + 1) <= bis) n++; return n; }
