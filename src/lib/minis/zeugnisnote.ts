import { zeugnisNote, zeugnisDaten } from '../engine';
import { T, num, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => {
  const z = zeugnisDaten(), n = z.noten[l];
  return {
    title: T(l, 'Welche Note steckt in meinem Zeugnis?', 'Which grade is hidden in my reference?'),
    cta: '',
    ensuite: { texte: T(l, 'Sind Sie mit der Note nicht einverstanden, bitten Sie schriftlich um Berichtigung. Für eine bessere Note als befriedigend müssen Sie bessere Leistungen darlegen.', 'If you disagree with the grade, ask in writing for a correction. For better than satisfactory, you must show better performance.'), lien: weiter(l, 'arbeitszeugnis-formulierungen', 'Einzelne Sätze aus dem Zeugnis nachschlagen', 'Look up single sentences from your reference') },
    exemple: T(l, 'Beispiel: „stets zu unserer vollen Zufriedenheit“, Verhalten „stets einwandfrei“, Dank und gute Wünsche', 'Example: “stets zu unserer vollen Zufriedenheit”, conduct “stets einwandfrei”, thanks and good wishes'),
    inputs: [
      { id: 'leistung', label: T(l, 'Satz zur Leistung (… erledigte die Aufgaben …)', 'Sentence on performance (… erledigte die Aufgaben …)'), def: 2, options: z.leistung.map((f) => ({ value: String(f.note), label: `„${f.de.replace(/, die Aufgaben .*$/, ' …')}“` })) },
      { id: 'verhalten', label: T(l, 'Satz zum Verhalten (Ihr/Sein Verhalten …)', 'Sentence on conduct (Ihr/Sein Verhalten …)'), def: 2, options: z.verhalten.map((f) => ({ value: String(f.note), label: `„… ${f.de.replace('war gegenüber Vorgesetzten, Kollegen und Kunden ', '')}“` })) },
      { id: 'schluss', label: T(l, 'Letzter Satz', 'Closing sentence'), def: 2, options: z.schluss.map((s) => ({ value: String(s.stufe), label: s[l] })) },
    ],
    run: (v) => {
      const r = zeugnisNote(v.leistung, v.verhalten, v.schluss);
      return {
        head: [T(l, 'Gesamtnote Ihres Zeugnisses', 'Overall grade of your reference'), `${num(r.note, l)} (${n[r.note]})`],
        alert: r.signale.includes('verhalten') ? T(l, 'Das Verhalten ist schlechter bewertet als die Leistung: Leser bemerken den Bruch.', 'Conduct is rated lower than performance: readers notice the gap.') : r.signale.includes('schluss') ? T(l, 'Gute Note, aber knapper Schluss: wirkt wie eine Einschränkung.', 'Good grade but a curt closing: it reads like a reservation.') : undefined,
        rows: [
          [T(l, 'Verhalten', 'Conduct'), `${num(r.verhalten, l)} (${n[r.verhalten]})`],
          [T(l, 'Schlussformel', 'Closing formula'), z.schluss[r.schluss - 1][l]],
          [T(l, 'Note vom Bundesarbeitsgericht bestätigt', 'Grade confirmed by the Federal Labour Court'), r.bagBelegt ? T(l, 'ja', 'yes') : T(l, 'nein, Praxis', 'no, common practice')],
        ],
        sources: T(l, '§ 109 GewO; BAG, Urteil vom 18.11.2014 – 9 AZR 584/13; BAG, Urteil vom 11.12.2012 – 9 AZR 227/11.', 's. 109 GewO; Federal Labour Court, 18 Nov 2014 – 9 AZR 584/13 and 11 Dec 2012 – 9 AZR 227/11.'),
      };
    },
  };
};
