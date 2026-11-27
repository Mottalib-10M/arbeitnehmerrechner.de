import { bildungsurlaub, LAENDER } from '../engine';
import { P } from '../engine/params';
import { T, num, EX, J, D, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const opts = LAENDER.map((c, i) => ({ value: String(i + 1), label: (P.bildung.laender as Record<string, { name: string }>)[c].name }));
export default (l: L): MiniSpec => ({
  title: T(l, 'Bildungsurlaub in meinem Bundesland', 'Educational leave in my federal state'),
  cta: '',
  ensuite: { texte: T(l, 'Stellen Sie den Antrag rechtzeitig bei Ihrem Arbeitgeber.', 'Apply to your employer in good time.') },
  exemple: (v) => T(l, `Beispiel: ${num(v.tage, l, 1)} Arbeitstage pro Woche, Kurs ab ${datum(D(v.kurs), l)}`, `Example: ${num(v.tage, l, 1)} working days a week, course from ${datum(D(v.kurs), l)}`),
  inputs: [
    { id: 'land', label: T(l, 'Bundesland Ihres Arbeitsplatzes', 'Federal state where you work'), def: 0, choisir: T(l, 'Bundesland wählen', 'Choose your state'), options: opts, rapides: ['10', '1', '2', '7'], remember: 'anr-land' },
    { id: 'tage', label: T(l, 'Arbeitstage pro Woche', 'Working days per week'), def: EX.tageWoche, max: 6, decimals: 1 },
    { id: 'kurs', label: T(l, 'Erster Kurstag', 'First day of the course'), def: J('2027-03-01'), date: true },
  ],
  run: (v) => {
    const b = bildungsurlaub(LAENDER[v.land - 1], v.tage, D(v.kurs));
    const h = b.hinweis?.[l];
    if (!b.gesetz) return { head: [b.name, T(l, 'Kein Gesetz über Bildungsurlaub', 'No educational-leave law')], rows: [], note: h ?? T(l, 'Freistellung nur über Tarifvertrag, Betriebsvereinbarung oder Absprache.', 'Time off only through a collective agreement, works agreement or by arrangement.'), ensuite: { texte: T(l, 'Fragen Sie Ihren Arbeitgeber, ob ein Tarifvertrag oder eine Betriebsvereinbarung Bildungsurlaub vorsieht.', 'Ask your employer whether a collective or works agreement provides educational leave.') }, sources: T(l, 'LSJV Rheinland-Pfalz, Übersicht Stand Oktober 2025.', 'LSJV Rhineland-Palatinate overview, October 2025.') };
    return {
      head: [T(l, `Bildungsurlaub in ${b.name}`, `Educational leave in ${b.name}`), b.periode === 2 ? T(l, `${num(b.tage, l, 1)} Tage in 2 Jahren`, `${num(b.tage, l, 1)} days per 2 years`) : T(l, `${num(b.tage, l, 1)} Tage pro Jahr`, `${num(b.tage, l, 1)} days a year`)],
      rows: [
        [T(l, 'Antragsfrist', 'Notice required'), T(l, `${num(b.antragWochen, l)} Wochen vorher`, `${num(b.antragWochen, l)} weeks before`)],
        [T(l, 'Wartezeit', 'Qualifying period'), b.wartezeit ? T(l, `${num(b.wartezeit, l)} Monate im Betrieb`, `${num(b.wartezeit, l)} months in the job`) : T(l, 'im Landesgesetz prüfen', 'check the state act')],
      ],
      note: h,
      ensuite: { texte: T(l, `Stellen Sie den Antrag bei Ihrem Arbeitgeber spätestens am ${datum(b.antragBis, l, true)}.`, `Apply to your employer no later than ${datum(b.antragBis, l, true)}.`) },
      sources: T(l, 'Landesgesetze nach der Übersicht des LSJV Rheinland-Pfalz (Stand Oktober 2025); Sachsen: SächsQZG.', 'State acts as summarised by LSJV Rhineland-Palatinate (October 2025); Saxony: SächsQZG.'),
    };
  },
});
