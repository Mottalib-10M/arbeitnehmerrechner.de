import { abgeltung, tagesentgelt } from '../engine';
import { T, eur, num, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Auszahlung von Resturlaub beim Ausscheiden', 'Payment for leftover holiday when you leave'),
  cta: '',
  ensuite: { texte: T(l, 'Können Sie die Tage vor dem letzten Arbeitstag noch nehmen, beantragen Sie den Urlaub: Ausgezahlt wird nur, was wegen des Endes nicht mehr genommen werden kann.', 'If you can still take the days before your last working day, book them: only holiday that can no longer be taken because the job ends is paid out.') },
  exemple: (v) => T(l, `Beispiel: ${num(v.rest, l, 1)} Resttage, ${eur(v.brutto, l)} brutto, ${num(v.tageWoche, l)}-Tage-Woche`, `Example: ${num(v.rest, l, 1)} days left, ${eur(v.brutto, l)} gross, ${num(v.tageWoche, l)}-day week`),
  inputs: [
    { id: 'rest', label: T(l, 'Nicht genommene Urlaubstage', 'Holiday days not taken'), def: 6, max: 200, decimals: 1 },
    { id: 'brutto', label: T(l, 'Bruttogehalt im Monat (ohne Überstunden)', 'Gross monthly pay (without overtime)'), def: EX.brutto, unit: '€', max: 100000 },
    { id: 'tageWoche', label: T(l, 'Arbeitstage pro Woche', 'Working days per week'), def: EX.tageWoche, max: 6, decimals: 1 },
  ],
  run: (v) => {
    const t = v.tageWoche || 1;
    return {
      head: [T(l, 'Auszahlung für Ihren Resturlaub, brutto', 'Payment for unused holiday, gross'), eur(abgeltung(v.rest, v.brutto, t), l, 2)],
      rows: [
        [T(l, 'Je Urlaubstag', 'Per holiday day'), eur(tagesentgelt(v.brutto, t), l, 2)],
        [T(l, 'Verdienst der letzten 13 Wochen', 'Pay over the last 13 weeks'), eur(tagesentgelt(v.brutto, t) * 13 * t, l, 2)],
      ],
      note: T(l, 'Die Abgeltung ist normales Arbeitsentgelt: Steuer und Beiträge gehen noch ab.', 'The payment is ordinary pay: tax and contributions are still deducted.'),
      sources: T(l, '§ 7 Abs. 4 und § 11 Abs. 1 BUrlG.', 's. 7(4) and s. 11(1) BUrlG.'),
    };
  },
});
