import { frist, klagekosten, wochentag } from '../engine';
import { P } from '../engine/params';
import { T, eur, EX, J, D, datum, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Letzter Tag für die Klage und Kostenrisiko', 'Last day to sue and cost risk'),
  cta: '',
  lignesLibres: 'date limite puis 4 scénarios, chacun ce que vous payez au total ; le Streitwert (base de calcul) est dans details',
  ensuite: { texte: T(l, 'Reichen Sie die Klage beim Arbeitsgericht ein. Einen Anwalt brauchen Sie in der ersten Instanz nicht: Die Rechtsantragstelle des Arbeitsgerichts nimmt Ihre Klage auf.', 'File your claim at the labour court. You do not need a lawyer at first instance: the court’s legal applications office takes down your claim.'), lien: weiter(l, 'kuendigungsschutzgesetz', 'Gilt das Kündigungsschutzgesetz für mich? Jetzt prüfen', 'Does the Protection against Dismissal Act cover me? Check now') },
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
      head: [T(l, 'Klage muss beim Arbeitsgericht sein bis', 'Claim must reach the labour court by'), datum(f.ende, l, true)],
      alert: (f.verschoben ? T(l, `Die drei Wochen enden an einem Wochenende oder Feiertag (${datum(f.roh, l)}): Frist läuft bis ${tag}. `, `Three weeks end on a weekend or public holiday (${datum(f.roh, l)}): deadline runs to ${tag}. `) : '') + T(l, 'Das ist der letzte Tag. Reichen Sie die Klage einige Tage früher ein: Feiertage, die nur in Ihrem Bundesland gelten, sind nicht eingerechnet.', 'This is the last day. File a few days early: holidays that apply only in your federal state are not counted.'),
      rows: [
        [T(l, 'Mit Anwalt, Sie einigen sich (Vergleich): Sie zahlen insgesamt', 'With a lawyer, you settle: you pay in total'), eur(g.anwalt, l, 2)],
        [T(l, 'Mit Anwalt, Urteil, Sie gewinnen: Sie zahlen trotzdem Ihren Anwalt', 'With a lawyer, judgment, you win: you still pay your lawyer'), eur(u.anwalt, l, 2)],
        [T(l, 'Mit Anwalt, Urteil, Sie verlieren: Sie zahlen insgesamt', 'With a lawyer, judgment, you lose: you pay in total'), eur(u.anwalt + u.gericht, l, 2)],
        [T(l, 'Ohne Anwalt: Sie zahlen nur die Gerichtskosten, wenn Sie das Urteil verlieren', 'Without a lawyer: you pay only the court fees, if you lose the judgment'), eur(u.gericht, l, 2)],
      ],
      note: T(l, 'Mit Anwalt zahlt jede Seite ihren eigenen, auch wer gewinnt; beim Vergleich kommt eine Einigungsgebühr dazu. Mit Rechtsschutzversicherung oder Gewerkschaft zahlen Sie oft nichts davon.', 'With a lawyer, each side pays its own, even the winner; a settlement adds a settlement fee. Legal expenses insurance or a union often covers all of it.'),
      details: T(l, `Streitwert (3 Monatsgehälter): ${eur(u.streitwert, l)}, nur Rechengrundlage, kein Betrag, den Sie zahlen. `, `Value in dispute (3 months’ pay): ${eur(u.streitwert, l)}, basis of the fees only, not an amount you pay. `) + T(l, 'Landesfeiertage am Ort des Gerichts sind nicht eingerechnet: Fällt das Ende auf einen, verschiebt es sich noch einen Tag. Anwaltskosten: Verfahrensgebühr 1,3, Terminsgebühr 1,2, bei Vergleich Einigungsgebühr 1,0, Auslagenpauschale und 19 % Umsatzsteuer.', 'Holidays that apply only in the court’s federal state are not counted: if the deadline lands on one, it moves on a day. Lawyer’s fees: procedural fee 1.3, hearing fee 1.2, settlement fee 1.0 if you settle, expenses allowance and 19% VAT.'),
      sources: T(l, '§ 4 KSchG, §§ 187, 188 BGB, § 222 ZPO; § 42 Abs. 2 und § 34 GKG mit KV 8210; § 13 RVG mit VV 3100, 3104, 1003, 7002, 7008; § 12a ArbGG.', 's. 4 KSchG, ss. 187, 188 BGB, s. 222 ZPO; s. 42(2) and s. 34 GKG with fee item 8210; s. 13 RVG with items 3100, 3104, 1003, 7002, 7008; s. 12a ArbGG.'),
    };
  },
});
