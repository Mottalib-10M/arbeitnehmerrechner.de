import { zeugnisLuecken, zeugnisDaten } from '../engine';
import { T, num, type L, weiter } from './_kit';
import { jaNein } from './_janein';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => {
  const z = zeugnisDaten();
  return {
    title: T(l, 'Steht alles im Zeugnis, was hineingehört?', 'Does your reference contain everything it must?'),
    cta: '',
    ensuite: { texte: T(l, 'Prüfen Sie jetzt, welche Note in den Sätzen Ihres Zeugnisses steckt.', 'Now check which grade the sentences of your reference carry.'), lien: weiter(l, 'arbeitszeugnis', 'Gesamtnote berechnen', 'Work out the overall grade') },
    inputs: z.pflicht.map((p) => jaNein(l, p.id, T(l, `Enthalten: ${p.de}?`, `Included: ${p.en}?`))),
    run: (v) => {
      const r = zeugnisLuecken(v);
      return {
        reponse: r.fehltPflicht.length ? T(l, `Nein: ${r.fehltPflicht.length === 1 ? 'eine Pflichtangabe fehlt' : `${num(r.fehltPflicht.length, l)} Pflichtangaben fehlen`}`, `No: ${r.fehltPflicht.length === 1 ? 'one mandatory item is missing' : `${num(r.fehltPflicht.length, l)} mandatory items are missing`}`) : T(l, 'Ja, alle Pflichtangaben stehen drin', 'Yes, all mandatory items are there'),
        ton: r.fehltPflicht.length ? 'defavorable' : 'favorable',
        head: [T(l, 'Art des Zeugnisses', 'Type of reference'), r.qualifiziert ? T(l, 'qualifiziert', 'qualified') : T(l, 'nur einfach', 'simple only')],
        ensuite: r.fehltPflicht.length ? { texte: T(l, 'Verlangen Sie schriftlich ein berichtigtes Zeugnis und nennen Sie die fehlenden Punkte.', 'Ask in writing for a corrected reference and list the missing items.'), lien: weiter(l, 'zeugnisgenerator', 'Zeugnis selbst entwerfen', 'Draft a reference yourself') } : undefined,
        rows: [
          ...r.fehlt.map((x): [string, string] => [x[l], x.pflicht ? T(l, 'fehlt', 'missing') : T(l, 'fehlt, üblich', 'missing, usual')]),
        ],
        sources: T(l, '§ 109 Abs. 1 und 3 GewO.', 's. 109(1) and (3) GewO.'),
      };
    },
  };
};
