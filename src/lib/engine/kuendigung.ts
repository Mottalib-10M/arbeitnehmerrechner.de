/** Fins de contrat après une ordentliche Kündigung (§ 622 BGB), réduites aux deux cas du site : Probezeit et Minijob. */
import { P } from './params';
import { addDays, addMonths, finDeMois, finSemaines, moisPleins, type ISO } from './dates';
/** Premier 15 ou dernier jour du mois à partir de `ab`. */
export function prochainTermin15OuFin(ab: ISO): ISO {
  const quinze = ab.slice(0, 8) + '15';
  return ab <= quinze ? quinze : finDeMois(ab);
}
/** Préavis de base : 4 semaines au 15 ou à la fin d'un mois (§ 622 Abs. 1). */
export const grundfristEnde = (zugang: ISO): ISO => prochainTermin15OuFin(addDays(zugang, 7 * P.k622.grund_wochen));
/** Pendant la Probezeit (6 mois au plus) : 2 semaines, sans terme fixe (§ 622 Abs. 3). */
export const probezeitEnde = (zugang: ISO): ISO => finSemaines(zugang, P.k622.probe_wochen);
/** Préavis de l'employeur selon l'ancienneté au jour de la réception (§ 622 Abs. 2) : mois, à la fin d'un mois. */
export function arbeitgeberMonate(jahre: number): number {
  return (P.k622.staffel as number[][]).filter(([j]) => jahre >= j).at(-1)?.[1] ?? 0;
}
export const finDeMoisApres = (zugang: ISO, monate: number): ISO => finDeMois(addMonths(zugang, monate));
/** Fin du contrat : `wer` 'ag' (employeur) ou 'an' (salarié) ; `probeMonate` : durée d'essai convenue (0 = aucune). */
export function kuendigungsEnde(eintritt: ISO, zugang: ISO, wer: 'ag' | 'an', probeMonate: number) {
  const probeEnde = probeMonate > 0 ? addDays(addMonths(eintritt, Math.min(probeMonate, P.k622.probe_max_monate)), -1) : '';
  const inProbe = !!probeEnde && zugang <= probeEnde;
  const jahre = Math.floor(moisPleins(eintritt, zugang) / 12);
  if (inProbe) return { ende: probezeitEnde(zugang), regel: 'probe' as const, probeEnde, jahre, monate: 0 };
  const m = wer === 'ag' ? arbeitgeberMonate(jahre) : 0;
  if (m > 0) return { ende: finDeMoisApres(zugang, m), regel: 'staffel' as const, probeEnde, jahre, monate: m };
  return { ende: grundfristEnde(zugang), regel: 'grund' as const, probeEnde, jahre, monate: 0 };
}
