import { abmahnungPruefen } from '../engine';
import { T, num, type L } from './_kit';
import { jaNein } from './_janein';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => {
  const fragen: Record<string, [string, string]> = {
    konkret: [T(l, 'Nennt sie Datum und genaues Verhalten?', 'Does it give the date and the exact conduct?'), T(l, 'Fehlt das Datum oder den genauen Vorgang', 'Date or exact incident missing')],
    wahr: [T(l, 'Stimmen alle geschilderten Tatsachen?', 'Are all the facts stated true?'), T(l, 'Mindestens eine Tatsache ist falsch', 'At least one fact is wrong')],
    pflicht: [T(l, 'Sagt sie, was Sie künftig anders tun sollen?', 'Does it say what you must do differently?'), T(l, 'Verletzte Pflicht oder Erwartung nicht benannt', 'Breached duty or expected conduct not stated')],
    warnung: [T(l, 'Droht sie Folgen bis zur Kündigung an?', 'Does it threaten consequences up to dismissal?'), T(l, 'Keine Androhung von Folgen', 'No threat of consequences')],
    verhaeltnis: [T(l, 'Steht der Vorwurf im Verhältnis zur Rüge?', 'Is the reprimand proportionate to the issue?'), T(l, 'Bagatelle oder unverhältnismäßige Rüge', 'Trivial issue or disproportionate reprimand')],
  };
  return {
    title: T(l, 'Abmahnung prüfen: fünf Fragen', 'Check a written warning: five questions'),
    cta: '',
    inputs: Object.entries(fragen).map(([id, [q]]) => jaNein(l, id, q)),
    run: (v) => {
      const r = abmahnungPruefen(v as never);
      return {
        head: [T(l, 'Ihre Abmahnung', 'Your warning letter'), r.ermahnung ? T(l, 'eher nur eine Ermahnung', 'only a reprimand, it seems') : r.angreifbar ? T(l, 'angreifbar', 'open to challenge') : T(l, 'formal stimmig', 'formally sound')],
        verdict: true,
        alert: r.angreifbar ? T(l, 'Verlangen Sie schriftlich die Entfernung aus der Personalakte und setzen Sie eine Frist.', 'Ask in writing for it to be removed from your personnel file and set a deadline.') : undefined,
        rows: [
          [T(l, 'Punkte, die halten', 'Points that hold'), `${num(r.halten, l)} / ${num(5, l)}`],
          ...r.schwach.map((k): [string, string] => [fragen[k][1], T(l, 'Schwachstelle', 'weak point')]),
          [T(l, 'Gegendarstellung zur Personalakte', 'Your own statement on file'), T(l, 'immer möglich', 'always possible')],
        ],
        note: T(l, 'Eine berechtigte Abmahnung bleibt in der Akte, solange sie für das Arbeitsverhältnis noch Bedeutung haben kann. Eine feste Löschfrist gibt es nicht.', 'A justified warning stays on file as long as it may still matter for the employment. There is no fixed deletion period.'),
        sources: T(l, '§ 314 Abs. 2 BGB; § 83 Abs. 2 BetrVG; BAG, Urteil vom 19.07.2012 – 2 AZR 782/11.', 's. 314(2) BGB; s. 83(2) BetrVG; Federal Labour Court, 19 July 2012 – 2 AZR 782/11.'),
      };
    },
  };
};
