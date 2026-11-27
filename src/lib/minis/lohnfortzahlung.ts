import { lohnfortzahlung } from '../engine';
import { P } from '../engine/params';
import { T, EX, J, D, datum, num, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Bis wann Ihr Arbeitgeber das Gehalt weiterzahlt', 'How long your employer keeps paying you'),
  cta: '',
  ensuite: { texte: T(l, 'Melden Sie sich sofort bei Ihrem Arbeitgeber krank, mit der voraussichtlichen Dauer, und lassen Sie die Krankheit ärztlich feststellen.', 'Report sick to your employer at once, with how long it is likely to last, and have a doctor certify it.'), lien: weiter(l, 'krankmeldung-arbeitgeber', 'Bis wann muss die Krankschreibung da sein?', 'When is the sick note due?') },
  exemple: (v) => T(l, `Beispiel: beschäftigt seit ${datum(D(v.eintritt), l)}, krank ab ${datum(D(v.beginn), l)}`, `Example: employed since ${datum(D(v.eintritt), l)}, ill from ${datum(D(v.beginn), l)}`),
  inputs: [
    { id: 'beginn', label: T(l, 'Erster Krankheitstag', 'First day off sick'), def: J('2026-12-01'), date: true, help: T(l, 'Erster ganzer Tag, an dem Sie nicht arbeiten konnten', 'First full day you could not work') },
    { id: 'eintritt', label: T(l, 'Im Job seit', 'In this job since'), def: J(EX.eintritt as string), date: true, help: T(l, `Wichtig: In den ersten ${P.basis.lfz_wartezeit_wochen} Wochen im neuen Job zahlt der Arbeitgeber noch nicht`, `Important: in the first ${P.basis.lfz_wartezeit_wochen} weeks of a new job the employer does not pay yet`) },
    { id: 'dieselbe', label: T(l, `Wegen derselben Krankheit in den letzten ${P.lfz.rahmen_monate} Monaten schon krankgeschrieben?`, `Off sick with the same illness in the last ${P.lfz.rahmen_monate} months?`), def: 2, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '2', label: T(l, 'Nein', 'No') }] },
    { id: 'erster', label: T(l, 'Erste Krankschreibung wegen dieser Krankheit begann am', 'First sick leave for this illness began on'), def: J('2026-09-01'), date: true, showIf: (v) => v.dieselbe === 1 },
    { id: 'ende', label: T(l, 'Letzte Krankschreibung wegen dieser Krankheit endete am', 'Last sick leave for this illness ended on'), def: J('2026-09-20'), date: true, showIf: (v) => v.dieselbe === 1 },
    { id: 'tage', label: T(l, 'Dafür schon bezahlte Krankheitstage', 'Sick days already paid for it'), def: 20, unit: T(l, 'Tage', 'days'), max: 7 * P.basis.lfz_wochen, showIf: (v) => v.dieselbe === 1, help: T(l, 'Kalendertage mit Lohnfortzahlung, zusammengezählt', 'Calendar days of sick pay, added up') },
  ],
  run: (v) => {
    const r = lohnfortzahlung(D(v.eintritt), D(v.beginn), v.dieselbe === 1 ? { erster: D(v.erster), ende: D(v.ende), tage: v.tage } : undefined);
    if (!r.gueltig) return { head: [T(l, 'Lohnfortzahlung', 'Sick pay'), '–'], rows: [], vide: true, alert: T(l, 'Der erste Krankheitstag liegt vor dem Beginn des Arbeitsverhältnisses.', 'The first sick day is before the job started.') };
    const rows: Array<[string, string]> = [
      [T(l, 'Der Arbeitgeber zahlt höchstens noch', 'The employer pays at most another'), T(l, `${num(r.rest, l)} Kalendertage`, `${num(r.rest, l)} calendar days`)],
      [T(l, 'Danach zahlt die Krankenkasse Krankengeld ab', 'After that the health insurer pays sickness benefit from'), datum(r.krankengeldAb, l)],
    ];
    // Encore dans les 4 premières semaines : la réponse est « à partir de quand », pas « jusqu'à quand » (testeurs, tour 01).
    const erstAb = r.inWartezeit && !!r.bis;
    return {
      reponse: erstAb ? T(l, `Noch nicht: Ihr Arbeitgeber zahlt erst ab ${datum(r.wartezeitAb, l, true)}`, `Not yet: your employer only pays from ${datum(r.wartezeitAb, l, true)}`) : undefined,
      ton: erstAb ? 'attention' : undefined,
      head: erstAb ? [T(l, 'Dann zahlt er, solange Sie krankgeschrieben sind, höchstens bis einschließlich', 'Then, while you are signed off sick, at most up to and including'), datum(r.bis!, l, true)] : r.bis ? [T(l, 'Ihr Arbeitgeber zahlt, solange Sie krankgeschrieben sind, höchstens bis einschließlich', 'While you are signed off sick, your employer pays at most up to and including'), datum(r.bis, l, true)] : [T(l, 'Lohnfortzahlung für diese Krankheit', 'Sick pay for this illness'), T(l, 'aufgebraucht', 'used up')],
      alert: r.inWartezeit ? T(l, `Vor diesem Tag zahlt Ihr Arbeitgeber nichts: Sie sind noch keine ${P.basis.lfz_wartezeit_wochen} Wochen im Job. Bis dahin zahlt die Krankenkasse Krankengeld, wenn Sie gesetzlich versichert sind und Anspruch darauf haben. Danach zahlt der Arbeitgeber volle ${P.basis.lfz_wochen} Wochen.`, `Before that day your employer pays nothing: you have been in the job for less than ${P.basis.lfz_wartezeit_wochen} weeks. Until then the health insurer pays sickness benefit if you are a statutory member entitled to it. After that the employer pays a full ${P.basis.lfz_wochen} weeks.`) : (!r.neu ? T(l, 'Dieselbe Krankheit innerhalb der Fristen: Die bezahlten Tage werden angerechnet.', 'Same illness within the time limits: days already paid are deducted.') : undefined),
      rows,
      ensuite: r.inWartezeit ? { texte: T(l, 'Melden Sie sich sofort bei Ihrem Arbeitgeber krank und fragen Sie Ihre Krankenkasse nach Krankengeld für die Zeit davor.', 'Report sick to your employer at once and ask your health insurer about sickness benefit for the time before.'), lien: weiter(l, 'krankmeldung-arbeitgeber', 'Bis wann muss die Krankschreibung da sein?', 'When is the sick note due?') } : undefined,
      note: T(l, 'Weitergezahlt wird das Gehalt für Ihre regelmäßige Arbeitszeit, ohne Überstundenvergütung. Eine neue, andere Krankheit gibt einen neuen Anspruch, wenn die erste Krankschreibung vorher endete.', 'You keep the pay for your regular working hours, without overtime pay. A new, different illness gives a new claim if the first sick leave ended before it began.'),
      details: T(l, `Gezählt werden Kalendertage, Wochenenden eingeschlossen. Der Rechner nimmt an, dass Sie die ganze Zeit krankgeschrieben bleiben. Neuer Anspruch für dieselbe Krankheit: wenn Sie vorher mindestens ${P.lfz.neu_monate} Monate deswegen nicht krank waren oder ${P.lfz.rahmen_monate} Monate seit Beginn der ersten Krankschreibung vergangen sind, hier ab ${datum(r.rahmenAb, l)}.`, `Calendar days are counted, weekends included. The calculator assumes you stay off sick throughout. A new claim for the same illness arises if you were not off with it for at least ${P.lfz.neu_monate} months before, or ${P.lfz.rahmen_monate} months have passed since the first sick leave began, here from ${datum(r.rahmenAb, l)}.`),
      sources: T(l, '§§ 3, 4 EntgFG; BAG, Urteil vom 26.05.1999, 5 AZR 476/98', '§§ 3, 4 EntgFG; Federal Labour Court, 26 May 1999, 5 AZR 476/98'),
    };
  },
});
