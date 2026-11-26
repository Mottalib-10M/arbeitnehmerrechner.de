import { zeugnisLuecken, zeugnisDaten } from '../engine';
import { T, num, type L, weiter } from './_kit';
import { jaNein } from './_janein';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => {
  const z = zeugnisDaten();
  return {
    title: T(l, 'Steht alles im Zeugnis, was hineingehört?', 'Does your reference contain everything it must?'),
    cta: '',
    inputs: z.pflicht.map((p) => jaNein(l, p.id, T(l, `Enthalten: ${p.de}?`, `Included: ${p.en}?`))),
    run: (v) => {
      const r = zeugnisLuecken(v);
      return {
        head: [T(l, 'Pflichtangaben, die fehlen', 'Mandatory items missing'), num(r.fehltPflicht.length, l)],
        alert: r.fehltPflicht.length ? T(l, 'Verlangen Sie schriftlich ein berichtigtes Zeugnis und nennen Sie die fehlenden Punkte.', 'Ask in writing for a corrected reference and list the missing items.') : undefined,
        rows: [
          [T(l, 'Art des Zeugnisses', 'Type of reference'), r.qualifiziert ? T(l, 'qualifiziert', 'qualified') : T(l, 'nur einfach', 'simple only')],
          ...r.fehlt.map((x): [string, string] => [x[l], x.pflicht ? T(l, 'fehlt', 'missing') : T(l, 'fehlt, üblich', 'missing, usual')]),
        ],
        go: weiter(l, 'zeugnisgenerator', 'Zeugnis selbst entwerfen', 'Draft a reference yourself'),
        sources: T(l, '§ 109 Abs. 1 und 3 GewO.', 's. 109(1) and (3) GewO.'),
      };
    },
  };
};
