import { abfindung1a, moisPleins } from '../engine';
import { P } from '../engine/params';
import { T, eur, num, EX, J, D, datum, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Abfindung nach § 1a KSchG (brutto)', 'Severance under s. 1a KSchG (gross)'),
  cta: '',
  ensuite: { texte: T(l, `Steht das Angebot im Kündigungsschreiben? Entscheiden Sie innerhalb von ${P.frist.klage_wochen} Wochen ab Erhalt: Klagen Sie, entsteht dieser Anspruch nicht; lassen Sie die Klagefrist verstreichen, steht Ihnen die Abfindung mit dem Ende der Kündigungsfrist zu.`, `Is the offer in the dismissal letter? Decide within ${P.frist.klage_wochen} weeks of receiving it: if you sue, this claim does not arise; if you let the claim deadline pass, the payment is due when the notice period ends.`), lien: weiter(l, 'kuendigungsschutzklage', 'Letzten Tag für die Klage und Kosten berechnen', 'Work out your last day to sue and the costs') },
  exemple: (v) => T(l, `Beispiel: ${eur(v.brutto, l)} im Monat, beschäftigt vom ${datum(D(v.eintritt), l)} bis ${datum(D(v.ende), l)}`, `Example: ${eur(v.brutto, l)} a month, employed from ${datum(D(v.eintritt), l)} to ${datum(D(v.ende), l)}`),
  inputs: [
    { id: 'brutto', label: T(l, 'Monatsverdienst brutto', 'Monthly pay, gross'), def: EX.brutto, unit: '€', max: 100000, help: T(l, 'Mit regelmäßigen Zulagen und anteiligen Sonderzahlungen', 'Including regular allowances and a share of bonuses') },
    { id: 'eintritt', label: T(l, 'Beginn des Arbeitsverhältnisses', 'Start of employment'), def: J(EX.eintritt), date: true },
    { id: 'ende', label: T(l, 'Ende nach der Kündigungsfrist', 'End after the notice period'), def: J('2027-01-31'), date: true },
  ],
  run: (v) => {
    const m = moisPleins(D(v.eintritt), D(v.ende + 1));
    const a = abfindung1a(v.brutto, m);
    return {
      head: [T(l, 'Abfindung, brutto', 'Severance, gross'), eur(a.betrag, l)],
      rows: [
        [T(l, 'Volle Monate', 'Full months'), num(m, l)],
        [T(l, 'Angerechnete Jahre', 'Years counted'), num(a.jahre, l)],
        [T(l, 'Je Jahr', 'Per year'), eur(P.kschg.abfindung_1a_faktor * v.brutto, l)],
      ],
      note: T(l, 'Nur wenn der Arbeitgeber betriebsbedingt kündigt, die Abfindung im Schreiben anbietet und Sie die Klagefrist verstreichen lassen. Steuer und Sozialabgaben sind nicht abgezogen.', 'Only if the employer dismisses for operational reasons, offers the payment in the letter and you let the claim deadline pass. Tax and contributions are not deducted.'),
      sources: T(l, '§ 1a Abs. 1 und 2 KSchG.', 's. 1a(1) and (2) KSchG.'),
    };
  },
});
