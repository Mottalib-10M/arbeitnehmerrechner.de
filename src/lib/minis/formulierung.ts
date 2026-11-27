import { zeugnisDaten } from '../engine';
import { T, num, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => {
  const z = zeugnisDaten();
  const teil: Record<string, [string, string]> = { leistung: ['Leistung', 'performance'], arbeitsweise: ['Arbeitsweise', 'work style'], fachwissen: ['Fachwissen', 'expertise'], verhalten: ['Verhalten', 'conduct'], schluss: ['Schluss', 'closing'] };
  return {
    title: T(l, 'Was bedeutet dieser Satz?', 'What does this sentence mean?'),
    cta: '',
    ensuite: { texte: T(l, 'Prüfen Sie die anderen Sätze Ihres Zeugnisses und sehen Sie die Gesamtnote.', 'Check the other sentences of your reference and see the overall grade.'), lien: weiter(l, 'arbeitszeugnis', 'Gesamtnote berechnen', 'Work out the overall grade') },
    exemple: T(l, 'Beispiel: „erledigte die ihr übertragenen Aufgaben ordnungsgemäß“', 'Example: “erledigte die ihr übertragenen Aufgaben ordnungsgemäß”'),
    inputs: [{ id: 'satz', label: T(l, 'Formulierung aus Ihrem Zeugnis', 'Wording from your reference'), def: 9, options: z.formulierungen.map((f) => ({ value: String(f.id), label: `${teil[f.teil][l === 'en' ? 1 : 0]}: „${f.de}“` })) }],
    run: (v) => {
      const f = z.formulierungen.find((x) => x.id === v.satz) ?? z.formulierungen[0];
      return {
        head: [T(l, 'Bewertung', 'Rating'), f.note ? `${num(f.note, l)} (${z.noten[l][f.note]})` : T(l, 'keine Notenstufe', 'no grade step')],
        rows: [[T(l, 'Bereich', 'Part'), teil[f.teil][l === 'en' ? 1 : 0]], [T(l, 'Bedeutung', 'Meaning'), l === 'en' ? f.sinn_en : f.sinn_de]],
        note: T(l, 'Außer den drei vom Bundesarbeitsgericht bestätigten Stufen sind diese Deutungen Zeugnispraxis, kein Gesetz.', 'Apart from the three steps confirmed by the Federal Labour Court, these readings are common practice, not law.'),
        sources: T(l, '§ 109 Abs. 2 GewO; BAG, Urteil vom 18.11.2014 – 9 AZR 584/13.', 's. 109(2) GewO; Federal Labour Court, 18 Nov 2014 – 9 AZR 584/13.'),
      };
    },
  };
};
