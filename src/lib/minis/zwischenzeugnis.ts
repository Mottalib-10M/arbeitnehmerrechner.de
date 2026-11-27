import { zwischenzeugnisAnspruch } from '../engine';
import { T, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Kann ich ein Zwischenzeugnis verlangen?', 'Can I demand an interim reference?'),
  cta: '',
  ensuite: { texte: T(l, 'Bitten Sie schriftlich, nennen Sie den Anlass und setzen Sie eine Frist.', 'Ask in writing, give your reason and set a deadline.'), lien: weiter(l, 'zeugnisgenerator', 'Zeugnis selbst entwerfen', 'Draft a reference yourself') },
  inputs: [
    { id: 'grund', label: T(l, 'Ihr Anlass', 'Your reason'), def: 0, choisir: T(l, 'Ihr Anlass', 'Your reason'), options: [
      { value: '1', label: T(l, 'Neue Vorgesetzte', 'New manager') }, { value: '2', label: T(l, 'Neue Aufgaben, Versetzung', 'New role or transfer') },
      { value: '3', label: T(l, 'Elternzeit, lange Pause', 'Parental leave, long break') }, { value: '4', label: T(l, 'Bewerbung, Stelle wackelt', 'Applying elsewhere, job at risk') },
      { value: '5', label: T(l, 'Kein besonderer Anlass', 'No particular reason') }] },
    { id: 'tarif', label: T(l, 'Arbeiten Sie im öffentlichen Dienst (Tarifvertrag TV-L oder TVöD)?', 'Do you work in the public sector (TV-L or TVöD agreement)?'), def: 0, choisir: T(l, 'Bitte wählen', 'Please choose'), help: T(l, 'TVöD: Tarifvertrag für den öffentlichen Dienst von Bund und Kommunen. TV-L: Tarifvertrag für den öffentlichen Dienst der Länder.', 'TVöD: collective agreement for the public service of the federal government and municipalities. TV-L: collective agreement for the public service of the federal states.'), options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '2', label: T(l, 'Nein, weiß nicht', 'No, not sure') }] },
  ],
  run: (v) => {
    const a = zwischenzeugnisAnspruch(v.grund, v.tarif);
    return {
      reponse: { ja: T(l, 'Ja, Sie haben Anspruch', 'Yes, you are entitled'), wahrscheinlich: T(l, 'Wahrscheinlich ja', 'Probably yes'), nein: T(l, 'Eher nein', 'Probably not') }[a],
      ton: ({ ja: 'favorable', wahrscheinlich: 'attention', nein: 'defavorable' } as const)[a],
      head: [T(l, 'Rechtsgrundlage', 'Legal basis'), a === 'ja' ? T(l, 'Tarifvertrag: triftiger Grund genügt', 'Collective agreement: a good reason suffices') : a === 'wahrscheinlich' ? T(l, 'kein Gesetz, berechtigtes Interesse', 'no statute, legitimate interest') : T(l, 'ohne Anlass meist kein Anspruch', 'usually no right without a reason')],
      verdict: true,
      ensuite: a === 'nein' ? { texte: T(l, 'Fragen Sie trotzdem freundlich schriftlich nach.', 'Ask politely in writing anyway.') } : undefined,
      rows: [
        [T(l, 'Ausstellung', 'Issue'), a === 'ja' ? T(l, 'unverzüglich', 'without undue delay') : T(l, 'in angemessener Zeit', 'within a reasonable time')],
      ],
      note: T(l, 'Freundlich gefragt, stellen viele Arbeitgeber es auch ohne Pflicht aus.', 'Asked politely, many employers issue one even without a duty.'),
      sources: T(l, '§ 35 Abs. 2 und 4 TV-L und TVöD; § 109 GewO gilt nur für das Endzeugnis.', 's. 35(2) and (4) TV-L and TVöD; s. 109 GewO covers only the final reference.'),
    };
  },
});
