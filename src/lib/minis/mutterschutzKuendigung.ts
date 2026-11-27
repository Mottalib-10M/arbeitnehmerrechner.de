import { mutterschutzKuendigung } from '../engine';
import { P } from '../engine/params';
import { T, J, D, datum, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Kündigung in der Schwangerschaft: Ihre Fristen', 'Dismissal in pregnancy: your deadlines'),
  cta: '',
  ensuite: { texte: T(l, `Sagen Sie Ihrem Arbeitgeber rechtzeitig Bescheid und reichen Sie sicherheitshalber innerhalb von ${P.frist.klage_wochen} Wochen ab Erhalt Klage ein.`, `Tell your employer in time and, to be safe, file a claim within ${P.frist.klage_wochen} weeks of receipt.`), lien: weiter(l, 'kuendigungsschutzklage', 'Letzten Tag für die Klage und Kosten berechnen', 'Work out your last day to sue and the costs') },
  exemple: (v) => T(l, `Beispiel: Kündigung erhalten am ${datum(D(v.zugang), l)}, Entbindung am ${datum(D(v.datum), l)}`, `Example: notice received on ${datum(D(v.zugang), l)}, birth on ${datum(D(v.datum), l)}`),
  inputs: [
    { id: 'zugang', label: T(l, 'Kündigung erhalten am', 'Notice received on'), def: J('2026-12-01'), date: true },
    { id: 'fall', label: T(l, 'Ihre Lage', 'Your situation'), def: 0, choisir: T(l, 'Lage wählen', 'Choose'), options: [{ value: '1', label: T(l, 'Schwanger', 'Pregnant') }, { value: '2', label: T(l, 'Kind geboren', 'Child born') }, { value: '3', label: T(l, `Fehlgeburt nach der ${P.mutterschutz.fehlgeburt_ab_woche}. Woche`, `Miscarriage after week ${P.mutterschutz.fehlgeburt_ab_woche}`) }] },
    { id: 'datum', label: T(l, 'Entbindung, errechneter Termin oder Fehlgeburt am', 'Birth, due date or miscarriage on'), def: J('2026-10-10'), date: true },
    { id: 'lang', label: T(l, 'Frühgeburt, Mehrlinge oder Behinderung des Kindes?', 'Premature, multiple birth or child with a disability?'), def: 2, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '2', label: T(l, 'Nein', 'No') }], avance: true, decisif: true, showIf: (v) => v.fall !== 3 },
  ],
  run: (v) => {
    const fall = v.fall === 3 ? 'fehlgeburt' : v.fall === 1 ? 'schwanger' : 'geburt';
    const m = mutterschutzKuendigung(D(v.zugang), fall, D(v.datum), v.lang === 1);
    const rows: Array<[string, string]> = [
      [T(l, 'Kündigungsschutz besteht bis', 'Protection lasts until'), datum(m.schutzBis, l) + (fall === 'schwanger' ? T(l, ' (nach errechnetem Termin)', ' (based on the due date)') : '')],
    ];
    if (m.schutzfrist) rows.push([T(l, 'Mutterschutzfrist nach der Geburt endet', 'Maternity leave after birth ends'), datum(m.schutzfrist, l)]);
    return {
      head: [T(l, 'Arbeitgeber informieren bis', 'Tell your employer by'), datum(m.mitteilungBis, l, true)],
      alert: m.geschuetzt ? T(l, 'Die Kündigung fiel in die Schutzzeit: Ohne Zulassung durch die Landesbehörde ist sie unwirksam, wenn der Arbeitgeber Bescheid wusste oder Sie ihn rechtzeitig informieren.', 'The notice fell within the protected period: without approval from the state authority it is void if the employer knew or you tell them in time.') : T(l, 'Die Kündigung ging nach dem Ende der Schutzzeit zu: Der besondere Schutz greift nicht mehr.', 'The notice arrived after the protected period ended: the special protection no longer applies.'),
      rows,
      ensuite: m.geschuetzt ? { texte: T(l, `Teilen Sie Ihrem Arbeitgeber ${{ schwanger: 'die Schwangerschaft', geburt: 'die Entbindung', fehlgeburt: 'die Fehlgeburt' }[fall]} bis ${datum(m.mitteilungBis, l, true)} mit und reichen Sie sicherheitshalber bis ${datum(m.klage.ende, l)} Klage beim Arbeitsgericht ein.`, `Tell your employer about ${{ schwanger: 'the pregnancy', geburt: 'the birth', fehlgeburt: 'the miscarriage' }[fall]} by ${datum(m.mitteilungBis, l, true)} and, to be safe, file a claim at the labour court by ${datum(m.klage.ende, l)}.`), lien: weiter(l, 'kuendigungsschutzklage', 'Letzten Tag für die Klage und Kosten berechnen', 'Work out your last day to sue and the costs') }
        : { texte: T(l, `Halten Sie die Kündigung aus anderen Gründen für unwirksam, muss Ihre Klage bis ${datum(m.klage.ende, l)} beim Arbeitsgericht sein.`, `If you think the notice is invalid for other reasons, your claim must reach the labour court by ${datum(m.klage.ende, l)}.`), lien: weiter(l, 'kuendigungsschutzklage', 'Letzten Tag für die Klage und Kosten berechnen', 'Work out your last day to sue and the costs') },
      note: T(l, 'Verpassen Sie die zwei Wochen ohne eigenes Verschulden, etwa weil Sie selbst noch nichts von der Schwangerschaft wussten, genügt es, den Arbeitgeber unverzüglich danach zu informieren.', 'If you miss the two weeks through no fault of your own, for instance because you did not yet know you were pregnant, telling the employer without delay afterwards is enough.'),
      details: T(l, `Schutz nach der Geburt: bis zum Ende der Mutterschutzfrist, mindestens ${P.mutterschutz.kuendigung_monate} Monate. Die Mutterschutzfrist dauert ${P.mutterschutz.nach_wochen} Wochen, ${P.mutterschutz.nach_wochen_lang} Wochen bei Früh- und Mehrlingsgeburt und, auf Antrag, bei Behinderung des Kindes; bei einer Frühgeburt kommen die vor der Geburt nicht genommenen Tage hinzu, die der Rechner nicht kennt. Hat die Behörde der Kündigung zugestimmt, läuft die Klagefrist erst ab Bekanntgabe dieser Entscheidung an Sie.`, `Protection after birth: until maternity leave ends, at least ${P.mutterschutz.kuendigung_monate} months. Maternity leave lasts ${P.mutterschutz.nach_wochen} weeks, ${P.mutterschutz.nach_wochen_lang} weeks for premature and multiple births and, on request, if the child has a disability; after a premature birth the days not taken before birth are added, which the calculator does not know. If the authority approved the dismissal, the claim period runs only from the day you are notified of that decision.`),
      sources: T(l, '§§ 3, 17 MuSchG; § 4 KSchG', '§§ 3, 17 MuSchG; § 4 KSchG'),
    };
  },
});
