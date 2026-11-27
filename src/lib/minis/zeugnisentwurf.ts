import { zeugnisEntwurf, zeugnisDaten } from '../engine';
import { T, num, EX, J, D, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => {
  const z = zeugnisDaten();
  return {
    title: T(l, 'Zeugnisentwurf erstellen', 'Draft a reference'),
    cta: '',
    lignesLibres: 'texte de certificat, aucun montant',
    ensuite: { texte: T(l, 'Öffnen Sie „Details“, kopieren Sie den Text, ersetzen Sie die Klammern und beschreiben Sie die Tätigkeiten konkret.', 'Open “Details”, copy the text, fill in the brackets and describe the duties concretely.') },
    exemple: T(l, `Beispiel: beschäftigt seit ${datum(EX.eintritt, l)}, Leistung gut, Verhalten gut, Ausscheiden auf eigenen Wunsch`, `Example: employed since ${datum(EX.eintritt, l)}, performance good, conduct good, leaving at own request`),
    inputs: [
      { id: 'anrede', label: T(l, 'Anrede', 'Form of address'), def: 0, choisir: T(l, 'Anrede wählen', 'Choose form of address'), options: [{ value: '1', label: 'Frau' }, { value: '2', label: 'Herr' }] },
      { id: 'von', label: T(l, 'Beschäftigt seit', 'Employed since'), def: J(EX.eintritt), date: true },
      { id: 'bis', label: T(l, 'Letzter Arbeitstag', 'Last working day'), def: J('2026-12-31'), date: true },
      { id: 'leistung', label: T(l, 'Note für die Leistung', 'Grade for performance'), def: 2, options: z.leistung.slice(0, 4).map((f) => ({ value: String(f.note), label: `${num(f.note, l)} (${z.noten[l][f.note]})` })) },
      { id: 'verhalten', label: T(l, 'Note für das Verhalten', 'Grade for conduct'), def: 2, options: z.verhalten.slice(0, 4).map((f) => ({ value: String(f.note), label: `${num(f.note, l)} (${z.noten[l][f.note]})` })) },
      { id: 'grund', label: T(l, 'Warum endet die Stelle?', 'Why does the job end?'), def: 1, options: [{ value: '1', label: T(l, 'auf eigenen Wunsch', 'at own request') }, { value: '2', label: T(l, 'betriebsbedingt', 'operational reasons') }, { value: '3', label: T(l, 'Befristung läuft aus', 'fixed term ends') }], avance: true },
    ],
    run: (v) => {
      const text = zeugnisEntwurf({ frau: v.anrede === 1, von: D(v.von), bis: D(v.bis), leistung: v.leistung, verhalten: v.verhalten, grund: v.grund, datum: (i) => datum(i, 'de') });
      return {
        head: [T(l, 'Entwurf fertig, Gesamtnote', 'Draft ready, overall grade'), `${num(v.leistung, l)} (${z.noten[l][v.leistung]})`],
        alert: v.bis < v.von ? T(l, 'Der letzte Tag liegt vor dem Beginn.', 'The last day is before the start date.') : undefined,
        rows: [[T(l, 'Absätze', 'Paragraphs'), num(text.length, l)], [T(l, 'Sprache', 'Language'), T(l, 'Deutsch', 'German, as issued')]],
        details: text.map((t, i): [string, string] => [`${num(i + 1, l)}.`, t]),
        sources: T(l, '§ 109 GewO; BAG, Urteil vom 18.11.2014 – 9 AZR 584/13.', 's. 109 GewO; Federal Labour Court, 18 Nov 2014 – 9 AZR 584/13.'),
      };
    },
  };
};
