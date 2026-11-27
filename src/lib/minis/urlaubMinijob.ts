import { mindestUrlaub, tagesentgelt } from '../engine';
import { P } from '../engine/params';
import { T, eur, num, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Urlaub und Urlaubsgeld im Minijob', 'Holiday and holiday pay in a mini-job'),
  cta: '',
  sansEnsuite: 'outil d’information : aucune démarche ni délai ; la façon de demander ses congés n’est fixée par aucune source lue',
  exemple: (v) => T(l, `Beispiel: Minijob an ${num(v.tage, l, 1)} Tagen pro Woche, ${eur(v.lohn, l)} im Monat`, `Example: mini-job on ${num(v.tage, l, 1)} days a week, ${eur(v.lohn, l)} a month`),
  inputs: [
    { id: 'tage', label: T(l, 'Arbeitstage pro Woche (Durchschnitt)', 'Working days per week (average)'), def: 2, max: 6, decimals: 1, help: T(l, 'Unregelmäßig? Arbeitstage im Jahr durch 52 teilen', 'Irregular? Divide your working days a year by 52') },
    { id: 'lohn', label: T(l, 'Verdienst im Monat', 'Pay per month'), def: P.lohn.geringfuegig['2026'], unit: '€', max: 10000 },
  ],
  run: (v) => {
    const tage = mindestUrlaub(v.tage), te = tagesentgelt(v.lohn, v.tage || 1);
    return {
      head: [T(l, 'Gesetzlicher Mindesturlaub', 'Statutory minimum holiday'), T(l, `${num(tage, l, 1)} Arbeitstage`, `${num(tage, l, 1)} working days`)],
      rows: [
        [T(l, 'Bezahlt je Urlaubstag', 'Paid per holiday day'), eur(te, l, 2)],
        [T(l, 'Urlaubsentgelt im Jahr', 'Holiday pay per year'), eur(te * tage, l, 2)],
        [T(l, 'Das sind', 'That is'), T(l, `${num(tage / (v.tage || 1), l, 1)} Wochen frei`, `${num(tage / (v.tage || 1), l, 1)} weeks off`)],
      ],
      alert: v.lohn > P.lohn.geringfuegig['2026'] ? T(l, 'Über der Minijob-Grenze 2026: dann ist es kein Minijob mehr. Der Urlaub bleibt gleich.', 'Above the 2026 mini-job ceiling: then it is no longer a mini-job. The holiday stays the same.') : undefined,
      note: T(l, 'Bezahlt wird der Durchschnitt der letzten 13 Wochen, ohne Überstunden. Der Vertrag kann mehr Urlaub geben, nie weniger.', 'Pay is the average of the last 13 weeks, without overtime. Your contract can give more holiday, never less.'),
      sources: T(l, '§§ 3, 11 BUrlG; § 8 SGB IV.', 'ss. 3, 11 BUrlG; s. 8 SGB IV.'),
    };
  },
});
