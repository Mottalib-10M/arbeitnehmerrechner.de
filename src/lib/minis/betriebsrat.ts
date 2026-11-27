import { brMitglieder, brFreistellungen } from '../engine';
import { P } from '../engine/params';
import { T, num, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wie groß wird unser Betriebsrat?', 'How big will our works council be?'),
  cta: '',
  sansEnsuite: 'procédure d’élection du Betriebsrat (Wahlvorstand, §§ 14-17 BetrVG) non lue : aucune démarche indiquée',
  exemple: (v) => T(l, `Beispiel: Betrieb mit ${num(v.n, l)} Arbeitnehmern`, `Example: establishment with ${num(v.n, l)} employees`),
  inputs: [
    { id: 'n', label: T(l, 'Arbeitnehmer im Betrieb, in der Regel', 'Employees in the establishment, as a rule'), def: EX.beschaeftigte, max: 500000, help: T(l, 'In kleinen Betrieben zählen nur Wahlberechtigte', 'In small establishments only those entitled to vote count') },
  ],
  run: (v) => {
    const m = brMitglieder(v.n), f = brFreistellungen(v.n);
    if (!m) return { reponse: T(l, 'Nein, ein Betriebsrat ist hier nicht möglich', 'No, a works council is not possible here'), ton: 'defavorable', head: [T(l, 'Nötig: ständige wahlberechtigte Arbeitnehmer', 'Needed: permanent employees entitled to vote'), T(l, `mindestens ${num(P.basis.br_min_waehler, l)}`, `at least ${num(P.basis.br_min_waehler, l)}`)], verdict: true, rows: [], note: T(l, `Ein Betriebsrat braucht mindestens ${num(P.basis.br_min_waehler, l)} ständige wahlberechtigte Arbeitnehmer, davon ${num(P.basis.br_min_waehlbar, l)} wählbar.`, `A works council needs at least ${num(P.basis.br_min_waehler, l)} permanent employees entitled to vote, ${num(P.basis.br_min_waehlbar, l)} of them eligible to stand.`), sources: T(l, '§ 1 BetrVG.', 's. 1 BetrVG.') };
    return {
      reponse: m === 1 ? T(l, 'Ja: eine Person (Betriebsobmann)', 'Yes: one person') : T(l, `Ja: ein Betriebsrat mit ${num(m, l)} Mitgliedern`, `Yes: a works council of ${num(m, l)} members`),
      ton: 'favorable',
      head: [T(l, 'Ganz freigestellt', 'Released full-time'), f ? num(f, l) : T(l, 'keiner (unter 200 Beschäftigten)', 'none (under 200 employees)')],
      verdict: true,
      rows: [
      ],
      note: T(l, 'Freistellungen können auch geteilt werden. Tarifvertrag oder Betriebsvereinbarung können andere Freistellungen regeln.', 'Releases can also be partial. A collective or works agreement may set different releases.'),
      sources: T(l, '§§ 1, 9, 38 BetrVG.', 'ss. 1, 9, 38 BetrVG.'),
    };
  },
});
