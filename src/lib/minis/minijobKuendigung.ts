import { frist, kuendigungsEnde, kschgGilt } from '../engine';
import { P } from '../engine/params';
import { T, num, EX, J, D, datum, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Kündigung im Minijob: Frist und Schutz', 'Dismissal in a mini-job: notice and protection'),
  cta: '',
  lignesLibres: 'délai et date de fin, aucun montant',
  ensuite: { texte: T(l, `Halten Sie eine Kündigung des Arbeitgebers für unwirksam, muss Ihre Klage innerhalb von ${P.frist.klage_wochen} Wochen ab Erhalt beim Arbeitsgericht sein.`, `If you think the employer’s notice is invalid, your claim must reach the labour court within ${P.frist.klage_wochen} weeks of receipt.`), lien: weiter(l, 'kuendigungsschutzklage', 'Letzten Tag für die Klage und Kosten berechnen', 'Work out your last day to sue and the costs') },
  exemple: (v) => T(l, `Beispiel: Minijob seit ${datum(D(v.eintritt), l)}, Kündigung erhalten am ${datum(D(v.zugang), l)}`, `Example: mini-job since ${datum(D(v.eintritt), l)}, notice received on ${datum(D(v.zugang), l)}`),
  inputs: [
    { id: 'eintritt', label: T(l, 'Im Minijob seit', 'In the mini-job since'), def: J(EX.eintritt), date: true },
    { id: 'zugang', label: T(l, 'Kündigung erhalten am', 'Notice received on'), def: J('2026-12-01'), date: true },
    { id: 'wer', label: T(l, 'Wer kündigt?', 'Who gives notice?'), def: 0, choisir: T(l, 'Wer kündigt?', 'Who gives notice?'), options: [{ value: '1', label: T(l, 'Arbeitgeber', 'Employer') }, { value: '2', label: T(l, 'Ich selbst', 'Me') }] },
    { id: 'eff', label: T(l, 'Beschäftigte im Betrieb (Teilzeit anteilig)', 'Staff in the business (part-timers pro rata)'), def: EX.beschaeftigte, max: 100000, decimals: 2, help: T(l, 'Vollzeit 1, über 20 bis 30 Std. 0,75, bis 20 Std. 0,5', 'Full-time 1, over 20 to 30 h 0.75, up to 20 h 0.5') },
  ],
  run: (v) => {
    if (v.zugang < v.eintritt) return { head: [T(l, 'Letzter Tag', 'Last day'), '–'], rows: [], alert: T(l, 'Die Kündigung liegt vor dem Beginn.', 'The notice is dated before the start.'), vide: true };
    const r = kuendigungsEnde(D(v.eintritt), D(v.zugang), v.wer === 2 ? 'an' : 'ag', 0);
    const g = kschgGilt(v.eff, D(v.eintritt), D(v.zugang));
    return {
      head: [T(l, 'Letzter Tag im Minijob', 'Last day in the mini-job'), datum(r.ende, l, true)],
      rows: [
        [T(l, 'Frist', 'Notice'), r.regel === 'staffel' ? T(l, `${num(r.monate, l)} Monat(e) zum Monatsende`, `${num(r.monate, l)} month(s) to the end of a month`) : T(l, 'vier Wochen zum 15. oder Monatsende', 'four weeks to the 15th or end of a month')],
        [T(l, 'Jahre im Betrieb', 'Years in the job'), num(r.jahre, l)],
        [T(l, 'Kündigungsschutzgesetz', 'Protection against Dismissal Act'), g.gilt ? T(l, 'gilt: Kündigung braucht einen Grund', 'applies: dismissal needs a reason') : T(l, 'gilt nicht', 'does not apply')],
        [T(l, `Minijob-Grenze ${D(v.zugang).slice(0, 4)}`, `Mini-job ceiling ${D(v.zugang).slice(0, 4)}`), `${num(P.lohn.geringfuegig[D(v.zugang) >= '2027-01-01' ? '2027' : '2026'], l)} €`],
      ],
      ensuite: v.wer === 2 ? { texte: T(l, 'Geben Sie Ihre Kündigung schriftlich auf Papier mit Ihrer Unterschrift ab.', 'Hand in your notice in writing, on paper, with your signature.') } : { texte: T(l, `Halten Sie die Kündigung für unwirksam, muss Ihre Klage spätestens am ${datum(frist(D(v.zugang), P.frist.klage_wochen).ende, l, true)} beim Arbeitsgericht sein.`, `If you think the notice is invalid, your claim must reach the labour court by ${datum(frist(D(v.zugang), P.frist.klage_wochen).ende, l, true)}.`), lien: weiter(l, 'kuendigungsschutzklage', 'Letzten Tag für die Klage und Kosten berechnen', 'Work out your last day to sue and the costs') },
      note: T(l, 'Für Minijobs gelten dieselben Fristen und derselbe Kündigungsschutz wie für alle Arbeitnehmer. Die Kündigung muss schriftlich auf Papier mit Unterschrift sein.', 'Mini-jobs have the same notice periods and protection as all employees. Notice must be in writing on paper and signed.'),
      sources: T(l, '§§ 622, 623 BGB; §§ 1, 23 KSchG; § 8 SGB IV.', 'ss. 622, 623 BGB; ss. 1, 23 KSchG; s. 8 SGB IV.'),
    };
  },
});
