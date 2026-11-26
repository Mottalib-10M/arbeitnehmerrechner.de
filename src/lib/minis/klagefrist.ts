import { frist, klagekosten, wochentag } from '../engine';
import { P } from '../engine/params';
import { T, eur, EX, J, D, datum, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Letzter Tag für die Klage und Kostenrisiko', 'Last day to sue and cost risk'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: Kündigung erhalten am ${datum(D(v.zugang), l)}, ${eur(v.brutto, l)} brutto im Monat`, `Example: notice received on ${datum(D(v.zugang), l)}, ${eur(v.brutto, l)} gross a month`),
  inputs: [
    { id: 'zugang', label: T(l, 'Kündigung erhalten am', 'Notice received on'), def: J('2026-12-01'), date: true, help: T(l, 'Tag, an dem der Brief in Ihrem Briefkasten lag oder Ihnen übergeben wurde', 'Day the letter was in your letterbox or handed to you') },
    { id: 'brutto', label: T(l, 'Bruttogehalt im Monat', 'Gross salary per month'), def: EX.brutto, unit: '€', max: 100000 },
  ],
  run: (v) => {
    const f = frist(D(v.zugang), P.frist.klage_wochen);
    const u = klagekosten(v.brutto, 'urteil'), g = klagekosten(v.brutto, 'vergleich');
    const tag = T(l, ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])[wochentag(f.ende)];
    return {
      head: [T(l, 'Klage muss beim Arbeitsgericht sein bis', 'Claim must reach the labour court by'), datum(f.ende, l)],
      alert: f.verschoben ? T(l, `Die drei Wochen enden an einem Wochenende oder Feiertag (${datum(f.roh, l)}): Frist läuft bis ${tag}.`, `Three weeks end on a weekend or public holiday (${datum(f.roh, l)}): deadline runs to ${tag}.`) : undefined,
      rows: [
        [T(l, 'Streitwert (3 Monatsgehälter)', 'Value in dispute (3 months’ pay)'), eur(u.streitwert, l)],
        [T(l, 'Ihr Anwalt bei Vergleich', 'Your lawyer if you settle'), eur(g.anwalt, l, 2)],
        [T(l, 'Ihr Anwalt bei Urteil', 'Your lawyer if a judgment is given'), eur(u.anwalt, l, 2)],
        [T(l, 'Gerichtskosten bei Urteil', 'Court fees if a judgment is given'), eur(u.gericht, l, 2)],
        [T(l, 'Gerichtskosten bei Vergleich', 'Court fees if you settle'), eur(0, l)],
      ],
      go: weiter(l, 'kuendigungsschutzgesetz', 'Gilt das Kündigungsschutzgesetz für mich? Jetzt prüfen', 'Does the Protection against Dismissal Act cover me? Check now'),
      note: T(l, 'In der ersten Instanz zahlt jede Seite ihren Anwalt selbst, auch wer gewinnt. Gerichtskosten trägt, wer verliert. Mit Rechtsschutzversicherung oder Gewerkschaft zahlen Sie oft nichts davon.', 'At first instance each side pays its own lawyer, even the winner. Court fees fall on the losing side. Legal expenses insurance or a union often covers all of it.'),
      details: T(l, 'Landesfeiertage am Ort des Gerichts sind nicht eingerechnet: Fällt das Ende auf einen, verschiebt es sich noch einen Tag. Reichen Sie die Klage besser einige Tage vorher ein. Anwaltskosten: Verfahrensgebühr 1,3, Terminsgebühr 1,2, bei Vergleich Einigungsgebühr 1,0, Auslagenpauschale und 19 % Umsatzsteuer.', 'Holidays that apply only in the court’s federal state are not counted: if the deadline lands on one, it moves on a day. File a few days early. Lawyer’s fees: procedural fee 1.3, hearing fee 1.2, settlement fee 1.0 if you settle, expenses allowance and 19% VAT.'),
      sources: T(l, '§ 4 KSchG, §§ 187, 188 BGB, § 222 ZPO; § 42 Abs. 2 und § 34 GKG mit KV 8210; § 13 RVG mit VV 3100, 3104, 1003, 7002, 7008; § 12a ArbGG.', 's. 4 KSchG, ss. 187, 188 BGB, s. 222 ZPO; s. 42(2) and s. 34 GKG with fee item 8210; s. 13 RVG with items 3100, 3104, 1003, 7002, 7008; s. 12a ArbGG.'),
    };
  },
});
