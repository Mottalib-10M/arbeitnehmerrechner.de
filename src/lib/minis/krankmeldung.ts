import { krankmeldung } from '../engine';
import { P } from '../engine/params';
import { T, J, D, datum, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Bis wann die Krankschreibung vorliegen muss', 'When your sick note is due'),
  cta: '',
  ensuite: { texte: T(l, 'Sagen Sie Ihrem Arbeitgeber sofort Bescheid, dass Sie krank sind und wie lange voraussichtlich.', 'Tell your employer at once that you are ill and how long it is likely to last.'), lien: weiter(l, 'lohnfortzahlung', 'Wie lange zahlt der Arbeitgeber weiter?', 'How long does the employer keep paying?') },
  exemple: (v) => T(l, `Beispiel: krank ab ${datum(D(v.erster), l, true)}`, `Example: ill from ${datum(D(v.erster), l, true)}`),
  inputs: [
    { id: 'erster', label: T(l, 'Erster Krankheitstag', 'First day off sick'), def: J('2026-12-04'), date: true },
    { id: 'kasse', label: T(l, 'Wie sind Sie versichert?', 'How are you insured?'), def: 0, choisir: T(l, 'Versicherung wählen', 'Choose insurance'), options: [{ value: '1', label: T(l, 'Gesetzlich', 'Statutory') }, { value: '2', label: T(l, 'Privat', 'Private') }, { value: '3', label: T(l, 'Minijob im Privathaushalt', 'Mini-job in a private household') }] },
    { id: 'frueh', label: T(l, 'Verlangt Ihr Arbeitgeber das Attest ab dem ersten Tag?', 'Does your employer want a note from day one?'), def: 2, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '2', label: T(l, 'Nein', 'No') }], avance: true, decisif: true },
  ],
  run: (v) => {
    const k = krankmeldung(D(v.erster), v.frueh === 1);
    const eau = v.kasse === 1;
    return {
      head: eau ? [T(l, 'Spätestens beim Arzt am', 'See a doctor by'), datum(k.attestBis, l, true)] : [T(l, 'Attest beim Arbeitgeber spätestens am', 'Note to your employer by'), datum(k.attestBis, l, true)],
      rows: [
        [T(l, 'Krankmeldung an den Arbeitgeber', 'Tell your employer'), T(l, 'sofort, am ersten Tag', 'at once, on day one')],
        [T(l, 'Wer schickt die Krankschreibung?', 'Who sends the sick note?'), eau ? T(l, 'Arztpraxis an die Krankenkasse, der Arbeitgeber ruft sie ab', 'Practice to the insurer; the employer retrieves it') : T(l, 'Sie selbst, auf Papier oder als Scan', 'You do, on paper or as a scan')],
        [T(l, `Krank länger als ${P.krank.attest_tage} Kalendertage`, `Off sick more than ${P.krank.attest_tage} calendar days`), T(l, 'Attest nötig', 'note required')],
      ],
      alert: eau ? T(l, 'Gesetzlich Versicherte geben kein Papier mehr ab: Sie lassen die Arbeitsunfähigkeit rechtzeitig feststellen, den Rest erledigen Praxis und Kasse. Die Krankmeldung beim Arbeitgeber bleibt Ihre Pflicht.', 'Statutory members no longer hand in paper: you have the doctor certify in time, practice and insurer do the rest. Telling your employer is still your job.') : undefined,
      note: T(l, 'Dauert die Krankheit länger als bescheinigt, brauchen Sie eine Folgebescheinigung. Ein Attest von einem Arzt ohne Kassenzulassung geht nicht elektronisch: Dann bringen Sie es selbst.', 'If you stay ill longer than certified, you need a follow-up note. A note from a doctor outside the statutory scheme is not electronic: hand it in yourself.'),
      details: T(l, 'Gerechnet wird mit Arbeitstagen von Montag bis Freitag und den bundesweiten Feiertagen. Arbeiten Sie samstags oder gilt in Ihrem Land ein weiterer Feiertag, kann Ihr Stichtag abweichen.', 'Working days are Monday to Friday plus nationwide public holidays. If you work Saturdays or your state has an extra holiday, your date may differ.'),
      sources: T(l, '§ 5 Abs. 1 und 1a EntgFG', '§ 5(1) and (1a) EntgFG'),
    };
  },
});
