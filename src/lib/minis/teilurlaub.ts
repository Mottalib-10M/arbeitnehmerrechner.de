import { teilurlaub, mindestUrlaub } from '../engine';
import { T, num, EX, J, D, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const FALL = { voll: ['voller Jahresurlaub', 'full annual holiday'], a: ['Teilurlaub: Wartezeit erst im nächsten Jahr erfüllt', 'partial: qualifying period only met next year'], b: ['Teilurlaub: Ende vor erfüllter Wartezeit', 'partial: job ends before the qualifying period'], c: ['Teilurlaub: Ende in der ersten Jahreshälfte', 'partial: job ends in the first half of the year'] } as const;
export default (l: L): MiniSpec => ({
  title: T(l, 'Urlaub im Jahr des Eintritts oder Austritts', 'Holiday in the year you start or leave'),
  cta: '',
  lignesLibres: 'jours de congé, aucun montant',
  ensuite: { texte: T(l, 'Wechseln Sie die Stelle, lassen Sie sich vom alten Arbeitgeber bescheinigen, wie viel Urlaub Sie in diesem Jahr schon bekommen haben: Er wird angerechnet.', 'If you change jobs, ask your old employer for a certificate of the holiday you have already had this year: it is set off.') },
  exemple: (v) => T(l, `Beispiel: Eintritt am ${datum(D(v.eintritt), l)}, ${num(v.jahresurlaub, l)} Urlaubstage im Jahr`, `Example: start on ${datum(D(v.eintritt), l)}, ${num(v.jahresurlaub, l)} days of holiday a year`),
  inputs: [
    { id: 'eintritt', label: T(l, 'Beginn des Arbeitsverhältnisses', 'Start of employment'), def: J('2026-08-01'), date: true },
    { id: 'ende', label: T(l, 'Ende (oder 31.12., wenn es weiterläuft)', 'End (or 31 Dec if it continues)'), def: J('2026-12-31'), date: true },
    { id: 'jahresurlaub', label: T(l, 'Urlaubstage pro Jahr laut Vertrag', 'Holiday days per year in your contract'), def: mindestUrlaub(EX.tageWoche), max: 60, decimals: 1, help: T(l, `Gesetzliches Minimum bei ${num(EX.tageWoche, l)} Tagen pro Woche: ${num(mindestUrlaub(EX.tageWoche), l)}`, `Statutory minimum on ${num(EX.tageWoche, l)} days a week: ${num(mindestUrlaub(EX.tageWoche), l)}`) },
  ],
  run: (v) => {
    if (v.ende < v.eintritt) return { head: [T(l, 'Urlaubsanspruch', 'Holiday entitlement'), '–'], rows: [], alert: T(l, 'Das Ende liegt vor dem Beginn.', 'The end date is before the start date.'), vide: true };
    const t = teilurlaub(D(v.eintritt), D(v.ende), v.jahresurlaub);
    return {
      head: [T(l, `Urlaubsanspruch ${D(v.ende).slice(0, 4)}`, `Holiday entitlement ${D(v.ende).slice(0, 4)}`), T(l, `${num(t.tage, l, 2)} Tage`, `${num(t.tage, l, 2)} days`)],
      rows: [
        [T(l, 'Regel', 'Rule'), FALL[t.fall][l === 'en' ? 1 : 0]],
        [T(l, 'Volle Monate', 'Full months'), t.fall === 'voll' ? '–' : num(t.monate, l)],
        [T(l, 'Wartezeit endet am', 'Qualifying period ends on'), datum(t.wartezeitEnde, l)],
      ],
      note: T(l, 'Ein Bruchteil ab einem halben Tag wird aufgerundet. Hat Ihnen ein früherer Arbeitgeber für dieses Jahr schon Urlaub gewährt, wird er angerechnet.', 'A fraction of half a day or more is rounded up. Holiday a previous employer already gave you for this year is set off.'),
      sources: T(l, '§§ 4, 5, 6 BUrlG.', 'ss. 4, 5, 6 BUrlG.'),
    };
  },
});
