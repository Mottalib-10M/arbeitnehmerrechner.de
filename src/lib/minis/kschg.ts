import { effectif, kschgGilt, addMonths } from '../engine';
import { P } from '../engine/params';
import { BUILD_TODAY } from '../today';
import { T, num, EX, J, D, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Gilt das Kündigungsschutzgesetz für mich?', 'Does the Protection against Dismissal Act cover me?'),
  cta: '',
  exemple: () => P.exemple.description[l],
  inputs: [
    { id: 'vollzeit', label: T(l, 'Beschäftigte über 30 Stunden pro Woche', 'Staff working over 30 hours a week'), def: EX.beschaeftigte, max: 100000, help: T(l, 'Sie selbst mitzählen; Auszubildende nicht', 'Count yourself; leave out apprentices') },
    { id: 'bis30', label: T(l, 'Teilzeit über 20 bis 30 Stunden', 'Part-time over 20 up to 30 hours'), def: 0, max: 100000 },
    { id: 'bis20', label: T(l, 'Teilzeit bis 20 Stunden (auch Minijobs)', 'Part-time up to 20 hours (mini-jobs too)'), def: 0, max: 100000 },
    { id: 'eintritt', label: T(l, 'Im Betrieb seit', 'With the employer since'), def: J(EX.eintritt), date: true },
    { id: 'alt', label: T(l, 'Davon schon Ende 2003 beschäftigt (gewichtet)', 'Of whom already employed at the end of 2003 (weighted)'), def: 0, max: 100000, decimals: 2, avance: true, help: T(l, 'Nur wichtig in kleinen Betrieben, wenn Sie selbst vor 2004 eingestellt wurden', 'Only matters in small firms if you were hired before 2004') },
  ],
  run: (v) => {
    const k = P.kschg, eff = effectif(v.vollzeit, v.bis20, v.bis30);
    const g = kschgGilt(eff, D(v.eintritt), BUILD_TODAY, v.alt);
    const wartezeitEnde = datum(addMonths(D(v.eintritt), k.wartezeit_monate), l);
    return {
      head: [T(l, 'Allgemeiner Kündigungsschutz', 'General protection against dismissal'), g.gilt ? T(l, 'Ja, er gilt', 'Yes, it applies') : T(l, 'Nein, noch nicht', 'No, not (yet)')],
      verdict: true,
      alert: !g.betrieb ? T(l, `Kleinbetrieb: ${num(eff, l, 2)} gewichtete Beschäftigte, nötig sind mehr als ${num(k.schwelle_neu, l)}.`, `Small firm: ${num(eff, l, 2)} weighted staff, more than ${num(k.schwelle_neu, l)} are needed.`) : !g.wartezeit ? T(l, `Wartezeit läuft noch: Schutz ab ${wartezeitEnde}.`, `Qualifying period still running: protected from ${wartezeitEnde}.`) : undefined,
      rows: [
        [T(l, 'Beschäftigte, gewichtet', 'Staff, weighted'), num(eff, l, 2)],
        [T(l, 'Schwelle', 'Threshold'), T(l, `mehr als ${num(k.schwelle_neu, l)}`, `more than ${num(k.schwelle_neu, l)}`)],
        [T(l, 'Monate im Betrieb', 'Months with the employer'), num(g.monate, l)],
        [T(l, 'Wartezeit erfüllt', 'Qualifying period met'), g.wartezeit ? T(l, 'ja', 'yes') : T(l, 'nein', 'no')],
      ],
      note: T(l, `Stand: ${datum(BUILD_TODAY, l)}. Der Sonderkündigungsschutz (Schwangerschaft, Elternzeit, Schwerbehinderung, Betriebsrat) gilt unabhängig davon.`, `As of ${datum(BUILD_TODAY, l)}. Special protection (pregnancy, parental leave, severe disability, works council) applies regardless.`),
      sources: T(l, '§ 1 Abs. 1 und § 23 Abs. 1 KSchG.', 's. 1(1) and s. 23(1) KSchG.'),
    };
  },
});
