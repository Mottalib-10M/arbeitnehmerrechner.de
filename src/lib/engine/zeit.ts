/** Temps de travail (ArbZG), Betriebsrat (BetrVG §§ 9, 38), heures sup et part exonérée (EStG § 3b). */
import { P } from './params';
const palier = (t: number[][], n: number) => t.filter(([a]) => n >= a).at(-1)?.[1] ?? 0;
/** Membres du Betriebsrat (§ 9) ; 0 sous 5 salariés. */
export function brMitglieder(n: number): number {
  const b = P.br;
  if (n > b.mitglieder_ab) return palier(b.mitglieder, b.mitglieder_ab) + b.mitglieder_plus * Math.ceil((n - b.mitglieder_ab) / b.mitglieder_block);
  return palier(b.mitglieder, n);
}
/** Membres libérés à plein temps (§ 38 Abs. 1). */
export function brFreistellungen(n: number): number {
  const b = P.br;
  if (n > b.frei_ab) return palier(b.frei, b.frei_ab) + b.frei_plus * Math.ceil((n - b.frei_ab) / b.frei_block);
  return palier(b.frei, n);
}
/** Pause minimale (min) pour `std` heures de travail (§ 4). */
export const pauseMin = (std: number) => palier((P.arbzg.pause as number[][]).map(([h, m]) => [h + 1e-9, m]), std);
/** Contrôle d'une journée type et de la semaine (§§ 3, 4, 5). */
export function arbeitstag(std: number, pause: number, tage: number, ruhe: number) {
  const a = P.arbzg;
  const noetig = pauseMin(std);
  return {
    pauseNoetig: noetig, pauseOk: pause >= noetig,
    tag: std <= a.tag_max ? 'ok' as const : std <= a.tag_ausnahme ? 'ausgleich' as const : 'verboten' as const,
    woche: std * tage, wocheMax: a.tag_max * a.werktage, wocheAusnahme: a.tag_ausnahme * a.werktage,
    ruheOk: ruhe >= a.ruhe_std,
    sonntag: tage > a.werktage,
  };
}
export type Zeitart = 'normal' | 'nacht' | 'sonntag' | 'feiertag' | 'hochfest';
/** Heures sup : rémunération brute et part du supplément exonérée d'impôt (§ 3b). */
export function ueberstunden(std: number, stundenlohn: number, zuschlag: number, art: Zeitart) {
  const z = P.zuschlag3b;
  const grund = std * stundenlohn, zu = grund * zuschlag;
  const satz = art === 'normal' ? 0 : z[art];
  const frei = Math.min(zuschlag, satz) * Math.min(stundenlohn, z.grundlohn_max) * std;
  return { grund, zuschlag: zu, summe: grund + zu, steuerfrei: Math.round(frei * 100) / 100, satz };
}
/** Taux horaire à partir du mensuel et des heures hebdomadaires (13 semaines = 3 mois). */
export const stundenlohn = (brutto: number, wochenstunden: number) => (brutto * 3) / (13 * wochenstunden);
