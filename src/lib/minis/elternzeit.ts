import { elternzeit } from '../engine';
import { istWerktagMoFr } from '../engine/dates';
import { P } from '../engine/params';
import { T, J, D, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Bis wann Sie die Elternzeit beantragen müssen', 'When to request parental leave'),
  cta: '',
  lignesLibres: 'dates de dépôt et de protection, aucun montant',
  ensuite: { texte: T(l, 'Schicken Sie den Antrag in Textform (E-Mail genügt) an Ihren Arbeitgeber.', 'Send the request to your employer in text form (an e-mail is enough).') },
  exemple: (v) => T(l, `Beispiel: Kind geboren am ${datum(D(v.geburt), l)}, Elternzeit ab ${datum(D(v.beginn), l)}`, `Example: child born on ${datum(D(v.geburt), l)}, leave from ${datum(D(v.beginn), l)}`),
  inputs: [
    { id: 'geburt', label: T(l, 'Geburtstag des Kindes (oder errechneter Termin)', 'Child’s date of birth (or due date)'), def: J('2026-03-15'), date: true },
    { id: 'beginn', label: T(l, 'Gewünschter erster Tag der Elternzeit', 'First day of leave you want'), def: J('2027-01-04'), date: true },
  ],
  run: (v) => {
    const e = elternzeit(D(v.geburt), D(v.beginn)), E = P.elternzeit;
    if (!e.moeglich) return { head: [T(l, 'Elternzeit zu diesem Datum', 'Leave on this date'), T(l, 'nicht möglich', 'not possible')], rows: [[T(l, 'Elternzeit möglich bis', 'Leave possible until'), datum(e.bis8, l)]], alert: T(l, 'Elternzeit beginnt frühestens mit der Geburt und endet spätestens am Tag vor dem achten Geburtstag.', 'Parental leave starts at birth at the earliest and ends the day before the eighth birthday at the latest.'), sources: T(l, '§ 15 Abs. 2 BEEG', '§ 15(2) BEEG'), ensuite: { texte: T(l, 'Wählen Sie einen Beginn zwischen der Geburt und dem Tag vor dem achten Geburtstag.', 'Choose a start between the birth and the day before the eighth birthday.') } };
    return {
      head: [T(l, 'Antrag muss beim Arbeitgeber sein bis', 'Request must reach your employer by'), datum(e.antragBis, l, true)],
      alert: !istWerktagMoFr(e.antragBis) ? T(l, 'Dieser Tag ist kein Arbeitstag. Geben Sie den Antrag spätestens am letzten Arbeitstag davor ab, damit er sicher rechtzeitig ankommt.', 'That day is not a working day. Hand in the request on the last working day before it at the latest, so that it arrives in time.') : e.spaet ? T(l, `Beginn nach dem dritten Geburtstag: ${e.wochen} Wochen Vorlauf, und der Arbeitgeber kann einen dritten Abschnitt in dieser Zeit aus dringenden betrieblichen Gründen ablehnen.`, `Start after the third birthday: ${e.wochen} weeks’ notice, and the employer may refuse a third block in this period for urgent operational reasons.`) : undefined,
      rows: [
        [T(l, 'Vorlauf', 'Notice period'), T(l, `${e.wochen} Wochen`, `${e.wochen} weeks`)],
        [T(l, 'Kündigungsschutz frühestens ab', 'Protection against dismissal from'), datum(e.schutzAb, l)],
        [T(l, 'Elternzeit bis zum dritten Geburtstag: längstens bis', 'Leave up to the third birthday: until'), datum(e.bis3, l)],
        [T(l, `Übertragbarer Anteil (bis ${E.uebertrag_monate} Monate): spätestens bis`, `Deferred share (up to ${E.uebertrag_monate} months): until`), datum(e.bis8, l)],
      ],
      ensuite: { texte: istWerktagMoFr(e.antragBis) ? T(l, `Schicken Sie den Antrag in Textform (E-Mail genügt) so, dass er spätestens am ${datum(e.antragBis, l, true)} bei Ihrem Arbeitgeber ist.`, `Send the request in text form (an e-mail is enough) so that it reaches your employer by ${datum(e.antragBis, l, true)} at the latest.`) : T(l, `Schicken Sie den Antrag in Textform (E-Mail genügt) so, dass er spätestens am letzten Arbeitstag vor dem ${datum(e.antragBis, l)} bei Ihrem Arbeitgeber ist.`, `Send the request in text form (an e-mail is enough) so that it reaches your employer on the last working day before ${datum(e.antragBis, l)} at the latest.`) },
      note: T(l, `Bei Beginn vor dem dritten Geburtstag legen Sie zugleich fest, welche Zeiten Sie in den nächsten ${E.zeitraum_jahre} Jahren nehmen.`, `If the leave starts before the third birthday, you also commit to the periods you will take over the next ${E.zeitraum_jahre} years.`),
      details: T(l, 'Der Rechner rechnet vorsichtig: Zwischen dem Tag, an dem Ihr Antrag eingeht, und dem Beginn liegen volle Wochen. Wer einen Tag früher abgibt, ist auf der sicheren Seite. Der Kündigungsschutz beginnt erst, wenn Sie die Elternzeit verlangt haben, und frühestens an dem genannten Tag.', 'The calculator is cautious: full weeks lie between the day your request arrives and the start. Handing it in a day earlier keeps you safe. Protection starts only once you have requested the leave, and not before the date shown.'),
      sources: T(l, '§§ 15, 16 Abs. 1, 18 Abs. 1 BEEG', '§§ 15, 16(1), 18(1) BEEG'),
    };
  },
});
