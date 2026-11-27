import { kuendigungsEnde } from '../engine';
import { T, num, EX, J, D, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Letzter Arbeitstag bei Kündigung in der Probezeit', 'Last working day after notice during probation'),
  cta: '',
  ensuite: { texte: T(l, 'Melden Sie sich bei der Agentur für Arbeit arbeitsuchend: innerhalb von 3 Tagen nach Erhalt der Kündigung (liegen bis zum Ende mehr als 3 Monate, spätestens 3 Monate vorher).', 'Register as a jobseeker with the Federal Employment Agency: within 3 days of receiving notice (if more than 3 months remain until the end, at least 3 months before it).') },
  exemple: (v) => T(l, `Beispiel: Beginn am ${datum(D(v.eintritt), l)}, Kündigung erhalten am ${datum(D(v.zugang), l)}`, `Example: start on ${datum(D(v.eintritt), l)}, notice received on ${datum(D(v.zugang), l)}`),
  inputs: [
    { id: 'eintritt', label: T(l, 'Beginn des Arbeitsverhältnisses', 'Start of employment'), def: J('2026-09-01'), date: true },
    { id: 'probe', label: T(l, 'Vereinbarte Probezeit in Monaten', 'Agreed probation in months'), def: 6, max: 24, help: T(l, '0, wenn keine Probezeit vereinbart ist', '0 if no probation was agreed') },
    { id: 'zugang', label: T(l, 'Kündigung erhalten am', 'Notice received on'), def: J('2026-12-01'), date: true },
    { id: 'wer', label: T(l, 'Wer kündigt?', 'Who gives notice?'), def: 0, choisir: T(l, 'Wer kündigt?', 'Who gives notice?'), options: [{ value: '1', label: T(l, 'Arbeitgeber', 'Employer') }, { value: '2', label: T(l, 'Ich selbst', 'Me') }] },
  ],
  run: (v) => {
    if (v.zugang < v.eintritt) return { head: [T(l, 'Letzter Tag', 'Last day'), '–'], rows: [], alert: T(l, 'Die Kündigung liegt vor dem Beginn.', 'The notice is dated before the start.'), vide: true };
    const r = kuendigungsEnde(D(v.eintritt), D(v.zugang), v.wer === 2 ? 'an' : 'ag', v.probe);
    const regel = r.regel === 'probe' ? T(l, 'Probezeit: zwei Wochen, zu jedem Tag', 'Probation: two weeks, to any day') : r.regel === 'staffel' ? T(l, `${num(r.monate, l)} Monat(e) zum Monatsende`, `${num(r.monate, l)} month(s) to the end of a month`) : T(l, 'vier Wochen zum 15. oder Monatsende', 'four weeks to the 15th or end of a month');
    return {
      head: [T(l, 'Letzter Tag des Arbeitsverhältnisses', 'Last day of employment'), datum(r.ende, l, true)],
      rows: [
        [T(l, 'Frist', 'Notice'), regel],
        [T(l, 'Probezeit endet am', 'Probation ends on'), r.probeEnde ? datum(r.probeEnde, l) : T(l, 'keine vereinbart', 'none agreed')],
      ],
      alert: v.probe > 6 ? T(l, 'Die kurze Frist gilt höchstens für die ersten sechs Monate.', 'The short notice applies for the first six months at most.') : undefined,
      note: T(l, 'Maßgeblich ist der Tag, an dem die schriftliche Kündigung bei Ihnen ankommt, nicht das Datum auf dem Brief. Ein Vertrag oder Tarifvertrag kann längere Fristen vorsehen.', 'What counts is the day the written notice reaches you, not the date on the letter. A contract or collective agreement may give longer notice.'),
      sources: T(l, '§ 622 Abs. 1 bis 3, §§ 187, 188 BGB.', 's. 622(1)–(3), ss. 187, 188 BGB.'),
    };
  },
});
