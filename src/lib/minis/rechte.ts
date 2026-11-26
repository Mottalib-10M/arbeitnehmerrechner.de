import { kschgGilt, arbeitgeberMonate, moisPleins } from '../engine';
import { P } from '../engine/params';
import { heute as jourCalcul } from '../today';
import { T, num, EX, J, D, datum, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Welche Rechte gelten für mich?', 'Which rights apply to me?'),
  cta: '',
  exemple: () => P.exemple.description[l],
  inputs: [
    { id: 'beschaeftigte', label: T(l, 'Beschäftigte im Betrieb (ohne Auszubildende)', 'Staff in the business (without apprentices)'), def: EX.beschaeftigte, max: 100000, help: T(l, 'Teilzeit bis 20 Stunden zählt halb, bis 30 Stunden zu drei Vierteln', 'Part-timers up to 20 hours count half, up to 30 hours three quarters'), decimals: 2 },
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
      head: [T(l, 'Kündigungsschutzgesetz', 'Protection against Dismissal Act'), k.gilt ? T(l, 'gilt für Sie', 'covers you') : T(l, 'gilt nicht', 'does not cover you')],
      verdict: true,
      alert: !k.wartezeit ? T(l, `Noch in den ersten ${P.kschg.wartezeit_monate} Monaten: der allgemeine Kündigungsschutz greift erst danach.`, `Still in the first ${P.kschg.wartezeit_monate} months: general protection starts after that.`) : !k.betrieb ? T(l, 'Kleinbetrieb: das Gericht prüft keinen Kündigungsgrund (Ausnahme für Altbeschäftigte von vor 2004).', 'Small business: the court does not review the reason for dismissal (exception for staff hired before 2004).') : undefined,
      rows: [
        [T(l, 'Mindesturlaub pro Jahr', 'Minimum holiday per year'), T(l, `${num(urlaub, l)} Arbeitstage`, `${num(urlaub, l)} working days`)],
        [T(l, 'Lohn bei Krankheit', 'Pay when sick'), lfz ? T(l, `bis ${num(b.lfz_wochen, l)} Wochen`, `up to ${num(b.lfz_wochen, l)} weeks`) : T(l, `erst nach ${num(b.lfz_wartezeit_wochen, l)} Wochen im Job`, `only after ${num(b.lfz_wartezeit_wochen, l)} weeks in the job`)],
        [T(l, 'Kündigungsfrist des Arbeitgebers', 'Employer’s notice period'), m ? T(l, `${num(m, l)} Monat${m > 1 ? 'e' : ''} zum Monatsende`, `${num(m, l)} month${m > 1 ? 's' : ''} to month end`) : T(l, `${num(P.k622.grund_wochen, l)} Wochen zum 15. oder Monatsende`, `${num(P.k622.grund_wochen, l)} weeks to the 15th or month end`)],
        [T(l, 'Betriebsrat möglich', 'Works council possible'), v.beschaeftigte >= b.br_min_waehler ? T(l, 'ja', 'yes') : T(l, 'nein', 'no')],
      ],
      go: weiter(l, 'kuendigungsschutzklage', 'Kündigung erhalten? Letzten Tag für die Klage berechnen', 'Been dismissed? Work out your last day to sue'),
      note: T(l, `Stand: ${datum(heute, l)}. Ein Tarifvertrag oder Ihr Arbeitsvertrag können mehr gewähren, nie weniger als das Gesetz.`, `As of ${datum(heute, l)}. A collective agreement or your contract may give more, never less than the statute.`),
      sources: T(l, '§§ 1, 23 KSchG; § 3 BUrlG; § 3 EntgFG; § 622 BGB; § 1 BetrVG.', 'ss. 1, 23 KSchG; s. 3 BUrlG; s. 3 EntgFG; s. 622 BGB; s. 1 BetrVG.'),
    };
  },
});
