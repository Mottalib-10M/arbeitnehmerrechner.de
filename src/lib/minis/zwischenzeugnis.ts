import { zwischenzeugnisAnspruch } from '../engine';
import { T, type L, weiter } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Kann ich ein Zwischenzeugnis verlangen?', 'Can I demand an interim reference?'),
  cta: '',
  inputs: [
    { id: 'grund', label: T(l, 'Ihr Anlass', 'Your reason'), def: 0, choisir: T(l, 'Ihr Anlass', 'Your reason'), options: [
      { value: '1', label: T(l, 'Neue Vorgesetzte', 'New manager') }, { value: '2', label: T(l, 'Neue Aufgaben, Versetzung', 'New role or transfer') },
      { value: '3', label: T(l, 'Elternzeit, lange Pause', 'Parental leave, long break') }, { value: '4', label: T(l, 'Bewerbung, Stelle wackelt', 'Applying elsewhere, job at risk') },
      { value: '5', label: T(l, 'Kein besonderer Anlass', 'No particular reason') }] },
    { id: 'tarif', label: T(l, 'Arbeiten Sie im öffentlichen Dienst (Tarifvertrag TV-L oder TVöD)?', 'Do you work in the public sector (TV-L or TVöD agreement)?'), def: 0, choisir: T(l, 'Bitte wählen', 'Please choose'), options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '2', label: T(l, 'Nein, weiß nicht', 'No, not sure') }] },
  ],
  run: (v) => {
    const a = zwischenzeugnisAnspruch(v.grund, v.tarif);
    return {
      head: [T(l, 'Anspruch auf ein Zwischenzeugnis', 'Right to an interim reference'), { ja: T(l, 'ja', 'yes'), wahrscheinlich: T(l, 'wahrscheinlich', 'probably'), nein: T(l, 'eher nein', 'probably not') }[a]],
      verdict: true,
      rows: [
        [T(l, 'Rechtsgrundlage', 'Legal basis'), a === 'ja' ? T(l, 'Tarifvertrag: triftiger Grund genügt', 'Collective agreement: a good reason suffices') : a === 'wahrscheinlich' ? T(l, 'kein Gesetz, berechtigtes Interesse', 'no statute, legitimate interest') : T(l, 'ohne Anlass meist kein Anspruch', 'usually no right without a reason')],
        [T(l, 'Ausstellung', 'Issue'), a === 'ja' ? T(l, 'unverzüglich', 'without undue delay') : T(l, 'in angemessener Zeit', 'within a reasonable time')],
      ],
      go: weiter(l, 'zeugnisgenerator', 'Zeugnis selbst entwerfen', 'Draft a reference yourself'),
      note: T(l, 'Bitten Sie schriftlich, nennen Sie den Anlass und setzen Sie eine Frist. Freundlich gefragt, stellen viele Arbeitgeber es auch ohne Pflicht aus.', 'Ask in writing, give your reason and set a deadline. Asked politely, many employers issue one even without a duty.'),
      sources: T(l, '§ 35 Abs. 2 und 4 TV-L und TVöD; § 109 GewO gilt nur für das Endzeugnis.', 's. 35(2) and (4) TV-L and TVöD; s. 109 GewO covers only the final reference.'),
    };
  },
});
