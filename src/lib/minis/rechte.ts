import { kschgGilt, arbeitgeberMonate, moisPleins } from '../engine';
import { P } from '../engine/params';
import { heute as jourCalcul } from '../today';
import { T, num, EX, J, D, datum, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Welche Rechte gelten für mich?', 'Which rights apply to me?'),
  cta: '',
  ensuite: { texte: T(l, `Kündigung erhalten? Dann zählt jeder Tag: Die Klage muss innerhalb von ${P.frist.klage_wochen} Wochen ab Erhalt beim Arbeitsgericht sein.`, `Been dismissed? Every day counts: your claim must reach the labour court within ${P.frist.klage_wochen} weeks of receipt.`), lien: weiter(l, 'kuendigungsschutzklage', 'Letzten Tag für die Klage berechnen', 'Work out your last day to sue') },
  exemple: (v) => T(l, `Beispiel: ${num(v.tageWoche, l)} Arbeitstage pro Woche, seit ${datum(D(v.eintritt), l)} in einem Betrieb mit ${num(v.beschaeftigte, l)} Beschäftigten`, `Example: ${num(v.tageWoche, l)} working days a week, since ${datum(D(v.eintritt), l)} in a business with ${num(v.beschaeftigte, l)} staff`),
  inputs: [
    { id: 'beschaeftigte', label: T(l, 'Beschäftigte im Betrieb (ohne Auszubildende)', 'Staff in the business (without apprentices)'), def: EX.beschaeftigte, max: 100000, help: T(l, 'Eine ungefähre Zahl genügt; Teilzeit bis 20 Stunden zählt halb, bis 30 Stunden zu drei Vierteln', 'A rough number will do; part-timers up to 20 hours count half, up to 30 hours three quarters'), decimals: 2 },
    { id: 'eintritt', label: T(l, 'Beschäftigt seit', 'Employed since'), def: J(EX.eintritt), date: true },
    { id: 'tageWoche', label: T(l, 'Arbeitstage pro Woche', 'Working days per week'), def: EX.tageWoche, max: 6, decimals: 1 },
  ],
  run: (v) => {
    const b = P.basis, heute = jourCalcul(), ein = D(v.eintritt);
    const k = kschgGilt(v.beschaeftigte, ein, heute);
    const monate = moisPleins(ein, heute), jahre = Math.floor(monate / 12);
    const urlaub = Math.ceil((b.urlaub_werktage * Math.min(v.tageWoche, b.werktage_woche)) / b.werktage_woche - 1e-9);
    const lfz = heute >= D(v.eintritt + 7 * b.lfz_wartezeit_wochen);
    const m = arbeitgeberMonate(jahre);
    return {
      reponse: k.gilt ? T(l, 'Ja, das Kündigungsschutzgesetz gilt für Sie', 'Yes, the Protection against Dismissal Act covers you') : !k.wartezeit ? T(l, `Noch nicht: Das Kündigungsschutzgesetz gilt erst nach ${P.kschg.wartezeit_monate} Monaten im Betrieb`, `Not yet: the Protection against Dismissal Act applies only after ${P.kschg.wartezeit_monate} months with the employer`) : T(l, 'Nein: Ihr Betrieb ist zu klein für das Kündigungsschutzgesetz', 'No: your business is too small for the Protection against Dismissal Act'),
      ton: k.gilt ? 'favorable' : !k.wartezeit ? 'attention' : 'defavorable',
      head: [T(l, 'Nötig', 'Needed'), T(l, `mehr als ${num(P.kschg.schwelle_neu, l)} Beschäftigte und mehr als ${num(P.kschg.wartezeit_monate, l)} Monate im Betrieb`, `more than ${num(P.kschg.schwelle_neu, l)} staff and more than ${num(P.kschg.wartezeit_monate, l)} months with the employer`)],
      verdict: true,
      alert: k.wartezeit && !k.betrieb ? T(l, 'Kleinbetrieb: das Gericht prüft keinen Kündigungsgrund (Ausnahme für Altbeschäftigte von vor 2004).', 'Small business: the court does not review the reason for dismissal (exception for staff hired before 2004).') : undefined,
      rows: [
        [T(l, 'Gesetzlicher Mindesturlaub pro Jahr', 'Statutory minimum holiday per year'), T(l, `${num(urlaub, l)} Arbeitstage`, `${num(urlaub, l)} working days`)],
        [T(l, 'Lohn bei Krankheit', 'Pay when sick'), lfz ? T(l, `bis ${num(b.lfz_wochen, l)} Wochen`, `up to ${num(b.lfz_wochen, l)} weeks`) : T(l, `erst nach ${num(b.lfz_wartezeit_wochen, l)} Wochen im Job`, `only after ${num(b.lfz_wartezeit_wochen, l)} weeks in the job`)],
        [T(l, 'Kündigt der Arbeitgeber: gesetzliche Frist mindestens', 'If the employer dismisses you: statutory notice at least'), m ? T(l, `${num(m, l)} Monat${m > 1 ? 'e' : ''} zum Monatsende`, `${num(m, l)} month${m > 1 ? 's' : ''} to month end`) : T(l, `${num(P.k622.grund_wochen, l)} Wochen zum 15. oder Monatsende`, `${num(P.k622.grund_wochen, l)} weeks to the 15th or month end`)],
        [T(l, 'Betriebsrat möglich', 'Works council possible'), v.beschaeftigte >= b.br_min_waehler ? T(l, 'ja', 'yes') : T(l, 'nein', 'no')],
      ],
      note: T(l, `Das ist das gesetzliche Minimum: Ein Tarifvertrag (zum Beispiel im öffentlichen Dienst) oder Ihr Arbeitsvertrag können mehr gewähren, nie weniger. Stand: ${datum(heute, l)}.`, `This is the statutory minimum: a collective agreement (in the public sector, for example) or your contract may give more, never less. As of ${datum(heute, l)}.`),
      sources: T(l, '§§ 1, 23 KSchG; § 3 BUrlG; § 3 EntgFG; § 622 BGB; § 1 BetrVG.', 'ss. 1, 23 KSchG; s. 3 BUrlG; s. 3 EntgFG; s. 622 BGB; s. 1 BetrVG.'),
    };
  },
});
