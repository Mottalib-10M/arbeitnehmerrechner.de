import { lohnfortzahlung } from '../engine';
import { P } from '../engine/params';
import { T, EX, J, D, datum, num, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Bis wann Ihr Arbeitgeber das Gehalt weiterzahlt', 'How long your employer keeps paying you'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: beschäftigt seit ${datum(D(v.eintritt), l)}, krank ab ${datum(D(v.beginn), l)}`, `Example: employed since ${datum(D(v.eintritt), l)}, ill from ${datum(D(v.beginn), l)}`),
  inputs: [
    { id: 'beginn', label: T(l, 'Erster Krankheitstag', 'First day off sick'), def: J('2026-12-01'), date: true, help: T(l, 'Erster ganzer Tag, an dem Sie nicht arbeiten konnten', 'First full day you could not work') },
    { id: 'eintritt', label: T(l, 'Beginn des Arbeitsverhältnisses', 'Start of employment'), def: J(EX.eintritt as string), date: true },
    { id: 'dieselbe', label: T(l, `Wegen derselben Krankheit in den letzten ${P.lfz.rahmen_monate} Monaten schon krankgeschrieben?`, `Off sick with the same illness in the last ${P.lfz.rahmen_monate} months?`), def: 2, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '2', label: T(l, 'Nein', 'No') }] },
    { id: 'erster', label: T(l, 'Erste Krankschreibung wegen dieser Krankheit begann am', 'First sick leave for this illness began on'), def: J('2026-09-01'), date: true, showIf: (v) => v.dieselbe === 1 },
    { id: 'ende', label: T(l, 'Letzte Krankschreibung wegen dieser Krankheit endete am', 'Last sick leave for this illness ended on'), def: J('2026-09-20'), date: true, showIf: (v) => v.dieselbe === 1 },
    { id: 'tage', label: T(l, 'Dafür schon bezahlte Krankheitstage', 'Sick days already paid for it'), def: 20, unit: T(l, 'Tage', 'days'), max: 7 * P.basis.lfz_wochen, showIf: (v) => v.dieselbe === 1, help: T(l, 'Kalendertage mit Lohnfortzahlung, zusammengezählt', 'Calendar days of sick pay, added up') },
  ],
  run: (v) => {
    const r = lohnfortzahlung(D(v.eintritt), D(v.beginn), v.dieselbe === 1 ? { erster: D(v.erster), ende: D(v.ende), tage: v.tage } : undefined);
    if (!r.gueltig) return { head: [T(l, 'Lohnfortzahlung', 'Sick pay'), '–'], rows: [], vide: true, alert: T(l, 'Der erste Krankheitstag liegt vor dem Beginn des Arbeitsverhältnisses.', 'The first sick day is before the job started.') };
    const rows: Array<[string, string]> = [
      [T(l, 'Bezahlte Krankheitstage noch offen', 'Paid sick days left'), num(r.rest, l)],
      [T(l, 'Danach Krankengeld der Krankenkasse ab', 'Then sickness benefit from the health insurer from'), datum(r.krankengeldAb, l)],
      [T(l, 'Volle sechs Wochen für dieselbe Krankheit wieder ab', 'Full six weeks again for the same illness from'), datum(r.rahmenAb, l)],
    ];
    if (r.inWartezeit) rows.unshift([T(l, 'Wartezeit erfüllt, Zahlung ab', 'Waiting period met, pay from'), datum(r.wartezeitAb, l)]);
    return {
      head: r.bis ? [T(l, 'Ihr Arbeitgeber zahlt bis einschließlich', 'Your employer pays up to and including'), datum(r.bis, l, true)] : [T(l, 'Lohnfortzahlung für diese Krankheit', 'Sick pay for this illness'), T(l, 'aufgebraucht', 'used up')],
      alert: r.inWartezeit ? T(l, `In den ersten ${P.basis.lfz_wartezeit_wochen} Wochen des Arbeitsverhältnisses zahlt der Arbeitgeber noch nicht; gesetzlich Versicherte mit Anspruch auf Krankengeld bekommen es in dieser Zeit von der Krankenkasse. Dauert die Krankheit länger, zahlt er ab dem Ende der Wartezeit volle ${P.basis.lfz_wochen} Wochen.`, `In the first ${P.basis.lfz_wartezeit_wochen} weeks of the job the employer does not pay yet; statutory members entitled to sickness benefit get it from their health insurer in that time. If the illness lasts longer, the employer pays a full ${P.basis.lfz_wochen} weeks from the end of the waiting period.`) : (!r.neu ? T(l, 'Dieselbe Krankheit innerhalb der Fristen: Die bezahlten Tage werden angerechnet.', 'Same illness within the time limits: days already paid are deducted.') : undefined),
      rows,
      go: weiter(l, 'krankmeldung-arbeitgeber', 'Bis wann muss die Krankschreibung da sein?', 'When is the sick note due?'),
      note: T(l, 'Weitergezahlt wird das Gehalt für Ihre regelmäßige Arbeitszeit, ohne Überstundenvergütung. Eine neue, andere Krankheit gibt einen neuen Anspruch, wenn die erste Krankschreibung vorher endete.', 'You keep the pay for your regular working hours, without overtime pay. A new, different illness gives a new claim if the first sick leave ended before it began.'),
      details: T(l, `Gezählt werden Kalendertage, Wochenenden eingeschlossen. Der Rechner nimmt an, dass Sie die ganze Zeit krankgeschrieben bleiben. Neuer Anspruch für dieselbe Krankheit: wenn Sie vorher mindestens ${P.lfz.neu_monate} Monate deswegen nicht krank waren oder ${P.lfz.rahmen_monate} Monate seit Beginn der ersten Krankschreibung vergangen sind.`, `Calendar days are counted, weekends included. The calculator assumes you stay off sick throughout. A new claim for the same illness arises if you were not off with it for at least ${P.lfz.neu_monate} months before, or ${P.lfz.rahmen_monate} months have passed since the first sick leave began.`),
      sources: T(l, '§§ 3, 4 EntgFG; BAG, Urteil vom 26.05.1999, 5 AZR 476/98', '§§ 3, 4 EntgFG; Federal Labour Court, 26 May 1999, 5 AZR 476/98'),
    };
  },
});
