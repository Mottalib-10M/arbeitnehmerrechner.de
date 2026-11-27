import { fristlos } from '../engine';
import { P } from '../engine/params';
import { T, J, D, datum, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Kam die fristlose Kündigung rechtzeitig?', 'Was the summary dismissal in time?'),
  cta: '',
  ensuite: { texte: T(l, `Wollen Sie sich wehren, reichen Sie die Klage innerhalb von ${P.frist.klage_wochen} Wochen ab Erhalt beim Arbeitsgericht ein.`, `If you want to fight it, file a claim at the labour court within ${P.frist.klage_wochen} weeks of receiving the notice.`), lien: weiter(l, 'kuendigungsschutzklage', 'Letzten Tag für die Klage und Kosten berechnen', 'Work out your last day to sue and the costs') },
  exemple: (v) => T(l, `Beispiel: Arbeitgeber erfuhr am ${datum(D(v.kenntnis), l)} vom Vorfall, Kündigung erhalten am ${datum(D(v.zugang), l)}`, `Example: employer learned of the incident on ${datum(D(v.kenntnis), l)}, notice received on ${datum(D(v.zugang), l)}`),
  inputs: [
    { id: 'kenntnis', label: T(l, 'Arbeitgeber erfuhr vom Kündigungsgrund am', 'Employer learned of the reason on'), def: J('2026-11-20'), date: true, help: T(l, 'Tag, an dem die Person, die kündigen darf, die Tatsachen kannte', 'Day the person entitled to dismiss knew the facts') },
    { id: 'zugang', label: T(l, 'Kündigung erhalten am', 'Notice received on'), def: J('2026-12-01'), date: true },
  ],
  run: (v) => {
    const f = fristlos(D(v.kenntnis), D(v.zugang));
    return {
      head: [T(l, 'Kündigung musste zugehen bis', 'Notice had to arrive by'), datum(f.ende, l, true)],
      alert: f.vorKenntnis ? T(l, 'Die Kündigung kam vor dem Tag, an dem der Arbeitgeber vom Grund erfuhr: Prüfen Sie die Daten.', 'The notice arrived before the employer learned of the reason: check the dates.')
        : f.rechtzeitig ? T(l, `Innerhalb von ${P.frist.fristlos_wochen} Wochen zugegangen: Die Frist ist eingehalten. Ob ein wichtiger Grund vorliegt, entscheidet erst das Gericht.`, `Arrived within ${P.frist.fristlos_wochen} weeks: the deadline was met. Whether there is good cause is for the court to decide.`)
        : f.grenzfall ? T(l, 'Grenzfall: Die Frist endete an einem Wochenende oder Feiertag, die Kündigung kam am nächsten Werktag. Sie kann dann noch rechtzeitig sein. Verlassen Sie sich nicht darauf und klagen Sie fristgerecht.', 'Borderline: the limit ended on a weekend or public holiday and the notice arrived on the next working day. It may then still be in time. Do not rely on it, and file your claim in time.')
        : T(l, `Mehr als ${P.frist.fristlos_wochen} Wochen nach Kenntnis zugegangen: Als fristlose Kündigung ist sie dann unwirksam, wenn das Datum stimmt.`, `Arrived more than ${P.frist.fristlos_wochen} weeks after the employer knew: as a summary dismissal it is then invalid, if the date is right.`),
      rows: [
        [T(l, 'Arbeitslosengeld', 'Unemployment benefit'), T(l, `Sperrzeit bis ${P.sperrzeit.arbeitsaufgabe_wochen} Wochen möglich`, `ban of up to ${P.sperrzeit.arbeitsaufgabe_wochen} weeks possible`)],
      ],
      ensuite: { texte: T(l, `Wollen Sie sich wehren, muss Ihre Klage spätestens am ${datum(f.klage.ende, l, true)} beim Arbeitsgericht sein.`, `If you want to fight it, your claim must reach the labour court by ${datum(f.klage.ende, l, true)} at the latest.`), lien: weiter(l, 'kuendigungsschutzklage', 'Letzten Tag für die Klage und Kosten berechnen', 'Work out your last day to sue and the costs') },
      note: f.wochenende ? T(l, 'Das Fristende fällt auf ein Wochenende oder einen Feiertag. Für Erklärungen mit Frist verschiebt das Gesetz das Ende auf den nächsten Werktag; ob das hier gilt, steht nicht ausdrücklich im Gesetz. Der Rechner nennt den früheren Tag.', 'The deadline falls on a weekend or public holiday. For declarations with a time limit the law moves the end to the next working day; whether that applies here is not stated expressly. The calculator shows the earlier day.') : undefined,
      details: T(l, 'Die zwei Wochen beginnen, wenn der Kündigungsberechtigte die maßgeblichen Tatsachen kennt, nicht schon beim Vorfall selbst. Entscheidend ist, wann die Kündigung zugeht, nicht wann sie geschrieben wurde. Auf Verlangen muss der Arbeitgeber den Grund unverzüglich schriftlich mitteilen.', 'The two weeks start when the person entitled to dismiss knows the relevant facts, not at the incident itself. What counts is when the notice arrives, not when it was written. On request, the employer must give the reason in writing without delay.'),
      sources: T(l, '§§ 193, 623, 626 BGB; § 4 KSchG; § 159 SGB III', '§§ 193, 623, 626 BGB; § 4 KSchG; § 159 SGB III'),
    };
  },
});
