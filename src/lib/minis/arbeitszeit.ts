import { arbeitstag } from '../engine';
import { P } from '../engine/params';
import { T, num, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Hält mein Dienstplan das Arbeitszeitgesetz ein?', 'Does my rota comply with the Working Hours Act?'),
  cta: '',
  sansEnsuite: 'aucune démarche officielle lue pour un planning non conforme (autorité de contrôle du Land, Betriebsrat : non sourcés)',
  exemple: (v) => T(l, `Beispiel: ${num(v.std, l, 1)} Stunden an ${num(v.tage, l)} Tagen, ${num(v.pause, l)} Minuten Pause`, `Example: ${num(v.std, l, 1)} hours on ${num(v.tage, l)} days, ${num(v.pause, l)} minutes’ break`),
  inputs: [
    { id: 'std', label: T(l, 'Arbeitszeit pro Tag, ohne Pausen', 'Working time per day, without breaks'), def: 9.5, unit: 'h', max: 24, decimals: 2 },
    { id: 'pause', label: T(l, 'Pausen pro Tag', 'Breaks per day'), def: 30, unit: 'min', max: 240 },
    { id: 'tage', label: T(l, 'Arbeitstage pro Woche', 'Working days per week'), def: EX.tageWoche, max: 7 },
    { id: 'ruhe', label: T(l, 'Stunden zwischen Feierabend und nächstem Beginn', 'Hours between finishing and starting again'), def: 12, unit: 'h', max: 48, decimals: 1 },
  ],
  run: (v) => {
    const a = P.arbzg, r = arbeitstag(v.std, v.pause, v.tage, v.ruhe);
    const fehler = [!r.pauseOk, r.tag === 'verboten', !r.ruheOk, r.sonntag, r.woche > r.wocheAusnahme].filter(Boolean).length;
    return {
      reponse: fehler ? T(l, `Nein: ${fehler === 1 ? 'ein Verstoß' : `${num(fehler, l)} Verstöße`} gegen das Arbeitszeitgesetz`, `No: ${fehler === 1 ? 'one breach' : `${num(fehler, l)} breaches`} of the Working Hours Act`) : r.tag === 'ausgleich' ? T(l, 'Ja, wenn die Stunden im Schnitt ausgeglichen werden', 'Yes, if the hours are averaged out') : T(l, 'Ja, Ihr Dienstplan ist zulässig', 'Yes, your rota complies'),
      ton: fehler ? 'defavorable' : r.tag === 'ausgleich' ? 'attention' : 'favorable',
      head: [T(l, 'Stunden pro Woche', 'Hours per week'), T(l, `${num(r.woche, l, 1)} von höchstens ${num(r.wocheAusnahme, l)}`, `${num(r.woche, l, 1)} of at most ${num(r.wocheAusnahme, l)}`)],
      verdict: true,
      rows: [
        [T(l, 'Tägliche Arbeitszeit', 'Daily working time'), r.tag === 'ok' ? T(l, `bis ${num(a.tag_max, l)} h: in Ordnung`, `up to ${num(a.tag_max, l)} h: fine`) : r.tag === 'ausgleich' ? T(l, `über ${num(a.tag_max, l)} h: nur mit Ausgleich im Schnitt`, `over ${num(a.tag_max, l)} h: only if averaged out`) : T(l, `über ${num(a.tag_ausnahme, l)} h: nicht erlaubt`, `over ${num(a.tag_ausnahme, l)} h: not allowed`)],
        [T(l, 'Mindestpause', 'Minimum break'), T(l, `${num(r.pauseNoetig, l)} min${r.pauseOk ? '' : ' – zu kurz'}`, `${num(r.pauseNoetig, l)} min${r.pauseOk ? '' : ' – too short'}`)],
        [T(l, 'Ruhezeit', 'Rest period'), r.ruheOk ? T(l, 'ausreichend', 'sufficient') : T(l, `unter ${num(a.ruhe_std, l)} Stunden`, `under ${num(a.ruhe_std, l)} hours`)],
      ],
      alert: r.sonntag ? T(l, 'Sieben Arbeitstage: Sonntagsarbeit ist nur in Ausnahmebereichen erlaubt und braucht einen Ersatzruhetag.', 'Seven working days: Sunday work is only allowed in exempt sectors and needs a substitute rest day.') : undefined,
      note: T(l, `Über ${num(a.tag_max, l)} Stunden täglich sind erlaubt, wenn der Schnitt in ${num(a.ausgleich_monate, l)} Monaten oder ${num(a.ausgleich_wochen, l)} Wochen ${num(a.tag_max, l)} Stunden je Werktag nicht übersteigt. Ausnahmen regelt das Gesetz für besondere Fälle.`, `Over ${num(a.tag_max, l)} hours a day is allowed if the average over ${num(a.ausgleich_monate, l)} months or ${num(a.ausgleich_wochen, l)} weeks stays at ${num(a.tag_max, l)} hours per working day. The Act sets out exceptions for special cases.`),
      sources: T(l, '§§ 3, 4, 5, 9, 11 ArbZG.', 'ss. 3, 4, 5, 9, 11 ArbZG.'),
    };
  },
});
