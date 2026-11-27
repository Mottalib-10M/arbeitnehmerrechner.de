import { effectif, kschgGilt, addMonths } from '../engine';
import { P } from '../engine/params';
import { heute as jourCalcul } from '../today';
import { T, num, EX, J, D, datum, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Gilt das Kündigungsschutzgesetz für mich?', 'Does the Protection against Dismissal Act cover me?'),
  cta: '',
  lignesLibres: 'verdict (loi applicable ou non), aucun montant',
  ensuite: { texte: T(l, `Kündigung erhalten? Die Klage muss innerhalb von ${P.frist.klage_wochen} Wochen ab Erhalt beim Arbeitsgericht sein.`, `Been dismissed? Your claim must reach the labour court within ${P.frist.klage_wochen} weeks of receiving the notice.`), lien: weiter(l, 'kuendigungsschutzklage', 'Letzten Tag für die Klage berechnen', 'Work out your last day to sue') },
  exemple: () => P.exemple.description[l],
  inputs: [
    { id: 'vollzeit', label: T(l, 'Beschäftigte über 30 Stunden pro Woche', 'Staff working over 30 hours a week'), def: EX.beschaeftigte, max: 100000, help: T(l, 'Sie selbst mitzählen; Auszubildende nicht', 'Count yourself; leave out apprentices') },
    { id: 'bis30', label: T(l, 'Teilzeit über 20 bis 30 Stunden', 'Part-time over 20 up to 30 hours'), def: 0, max: 100000 },
    { id: 'bis20', label: T(l, 'Teilzeit bis 20 Stunden (auch Minijobs)', 'Part-time up to 20 hours (mini-jobs too)'), def: 0, max: 100000 },
    { id: 'eintritt', label: T(l, 'Im Betrieb seit', 'With the employer since'), def: J(EX.eintritt), date: true },
    { id: 'alt', label: T(l, 'Davon schon Ende 2003 beschäftigt (Teilzeit anteilig)', 'Of whom already employed at the end of 2003 (part-timers pro rata)'), def: 0, max: 100000, decimals: 2, avance: true, help: T(l, 'Nur wichtig in kleinen Betrieben, wenn Sie selbst vor 2004 eingestellt wurden', 'Only matters in small firms if you were hired before 2004') },
  ],
  run: (v) => {
    const k = P.kschg, eff = effectif(v.vollzeit, v.bis20, v.bis30);
    const g = kschgGilt(eff, D(v.eintritt), jourCalcul(), v.alt);
    const wartezeitEnde = datum(addMonths(D(v.eintritt), k.wartezeit_monate), l);
    return {
      reponse: g.gilt ? T(l, 'Ja, er gilt für Sie', 'Yes, it covers you') : !g.betrieb ? T(l, 'Nein: Ihr Betrieb ist zu klein', 'No: your firm is too small') : T(l, `Noch nicht: Schutz ab ${wartezeitEnde}`, `Not yet: protected from ${wartezeitEnde}`),
      ton: g.gilt ? 'favorable' : !g.betrieb ? 'defavorable' : 'attention',
      head: [T(l, 'Nötig', 'Needed'), T(l, `mehr als ${num(k.schwelle_neu, l)} Beschäftigte und mehr als ${num(k.wartezeit_monate, l)} Monate im Betrieb`, `more than ${num(k.schwelle_neu, l)} staff and more than ${num(k.wartezeit_monate, l)} months with the employer`)],
      verdict: true,
      alert: !g.betrieb ? T(l, `Kleinbetrieb: ${num(eff, l, 2)} Beschäftigte (Teilzeit anteilig gezählt), nötig sind mehr als ${num(k.schwelle_neu, l)}.`, `Small firm: ${num(eff, l, 2)} staff (part-timers counted pro rata), more than ${num(k.schwelle_neu, l)} are needed.`) : undefined,
      rows: [
        [T(l, 'Ihr Betrieb zählt (Teilzeit anteilig)', 'Your firm counts (part-timers pro rata)'), T(l, `${num(eff, l, Number.isInteger(eff) ? 0 : 2)} Beschäftigte`, `${num(eff, l, Number.isInteger(eff) ? 0 : 2)} staff`)],
        [T(l, 'Monate im Betrieb', 'Months with the employer'), num(g.monate, l)],
      ],
      ensuite: g.gilt ? { texte: T(l, `Kündigung erhalten? Dann können Sie sie vom Arbeitsgericht prüfen lassen: Die Klage muss innerhalb von ${num(P.frist.klage_wochen, l)} Wochen ab Erhalt dort sein.`, `Been dismissed? You can have it reviewed by the labour court: your claim must reach it within ${num(P.frist.klage_wochen, l)} weeks of receipt.`), lien: weiter(l, 'kuendigungsschutzklage', 'Letzten Tag für die Klage berechnen', 'Work out your last day to sue') }
        : { texte: T(l, `Kündigung erhalten? Der Sonderkündigungsschutz (Schwangerschaft, Elternzeit, Schwerbehinderung, Betriebsrat) gilt trotzdem. Wer sich wehren will, klagt innerhalb von ${num(P.frist.klage_wochen, l)} Wochen ab Erhalt.`, `Been dismissed? Special protection (pregnancy, parental leave, severe disability, works council) still applies. To fight it, sue within ${num(P.frist.klage_wochen, l)} weeks of receipt.`), lien: weiter(l, 'kuendigungsschutzklage', 'Letzten Tag für die Klage berechnen', 'Work out your last day to sue') },
      note: T(l, `Stand: ${datum(jourCalcul(), l)}. Der Sonderkündigungsschutz (Schwangerschaft, Elternzeit, Schwerbehinderung, Betriebsrat) gilt unabhängig davon.`, `As of ${datum(jourCalcul(), l)}. Special protection (pregnancy, parental leave, severe disability, works council) applies regardless.`),
      sources: T(l, '§ 1 Abs. 1 und § 23 Abs. 1 KSchG.', 's. 1(1) and s. 23(1) KSchG.'),
    };
  },
});
