import { sonderurlaubTod, type Angehoeriger } from '../engine';
import { T, num, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const WER: Angehoeriger[] = ['ehegatte', 'lebensgefaehrte', 'kind', 'elternteil', 'geschwister', 'grosseltern', 'schwiegereltern'];
const LAB: Record<Angehoeriger, [string, string]> = { ehegatte: ['Ehepartner oder eingetragener Lebenspartner', 'Spouse or registered civil partner'], lebensgefaehrte: ['Lebensgefährtin oder Lebensgefährte (unverheiratet, gemeinsamer Haushalt)', 'Unmarried partner you live with'], kind: ['Kind', 'Child'], elternteil: ['Mutter oder Vater', 'Mother or father'], geschwister: ['Bruder oder Schwester', 'Brother or sister'], grosseltern: ['Großmutter oder Großvater', 'Grandparent'], schwiegereltern: ['Schwiegermutter oder Schwiegervater', 'Parent-in-law'] };
export default (l: L): MiniSpec => ({
  title: T(l, 'Freie Tage beim Tod eines Angehörigen', 'Paid days off when a relative dies'),
  cta: '',
  ensuite: { texte: T(l, 'Sagen Sie Ihrer Personalabteilung Bescheid und nennen Sie die Tage, die Sie brauchen.', 'Tell your HR department and name the days you need.') },
  inputs: [
    { id: 'regime', label: T(l, 'Wo arbeiten Sie?', 'Where do you work?'), def: 0, choisir: T(l, 'Arbeitgeber wählen', 'Choose your employer'), help: T(l, 'TVöD: Tarifvertrag für den öffentlichen Dienst von Bund und Kommunen. TV-L: Tarifvertrag für den öffentlichen Dienst der Länder.', 'TVöD: collective agreement for the public service of the federal government and municipalities. TV-L: collective agreement for the public service of the federal states.'), options: [{ value: '2', label: T(l, 'Stadt, Gemeinde, Landkreis oder Bund (Tarifvertrag TVöD)', 'Town, municipality, district or federal government (TVöD agreement)') }, { value: '3', label: T(l, 'Bundesland (Tarifvertrag TV-L)', 'Federal state (TV-L agreement)') }, { value: '1', label: T(l, 'Anderer Arbeitgeber', 'Another employer') }] },
    { id: 'wer', label: T(l, 'Wer ist gestorben?', 'Who has died?'), def: 0, choisir: T(l, 'Angehörigen wählen', 'Choose the relative'), options: WER.map((w, i) => ({ value: String(i + 1), label: LAB[w][l === 'en' ? 1 : 0] })) },
  ],
  run: (v) => {
    const wer = WER[v.wer - 1], r = sonderurlaubTod(v.regime === 2 ? 'tvoed' : v.regime === 3 ? 'tvl' : 'gesetz', wer);
    if (r.tage === null) return {
      head: [T(l, 'Bezahlte freie Tage', 'Paid days off'), T(l, 'keine feste Zahl', 'no fixed number')],
      rows: [[T(l, 'Grundlage', 'Basis'), T(l, 'kurze, unverschuldete Verhinderung', 'short absence through no fault of yours')]],
      note: T(l, 'Das Gesetz sichert den Lohn nur für eine verhältnismäßig nicht erhebliche Zeit.', 'The statute only keeps your pay for a relatively short time.'),
      ensuite: { texte: T(l, 'Schauen Sie in Arbeitsvertrag und Tarifvertrag: Dort können feste Tage stehen. Dann sagen Sie Ihrer Personalabteilung Bescheid.', 'Check your contract and collective agreement: they may set fixed days. Then tell your HR department.') },
      sources: T(l, '§ 616 BGB.', 's. 616 BGB.'),
    };
    return {
      reponse: r.tage === 0 ? T(l, 'Kein fester Anspruch auf bezahlte freie Tage', 'No fixed right to paid days off') : T(l, `Ja: ${num(r.tage, l)} bezahlte freie Arbeitstage`, `Yes: ${num(r.tage, l)} paid working days off`),
      ton: r.tage === 0 ? 'attention' : 'favorable',
      // § 29 Abs. 3 Satz 1 TVöD / TV-L (lu le 2026-11-27) : « Der Arbeitgeber kann in sonstigen dringenden Fällen … bis zu drei Arbeitstagen gewähren » ; rien sur un ajout aux jours de l'Abs. 1.
      head: r.tage === 0 ? [T(l, 'In sonstigen dringenden Fällen kann der Arbeitgeber bezahlt freistellen (kein Anspruch)', 'In other urgent cases the employer may grant paid time off (no entitlement)'), T(l, `bis zu ${num(r.ermessen, l)} Arbeitstage`, `up to ${num(r.ermessen, l)} working days`)] : [T(l, 'Entgelt', 'Pay'), T(l, 'wird für diese Tage weitergezahlt', 'continues for these days')],
      rows: [],
      note: T(l, 'Für mehr Zeit: Urlaub nehmen oder um unbezahlte Freistellung bitten.', 'For more time: take holiday or ask for unpaid leave.'),
      ensuite: r.tage === 0 ? { texte: T(l, 'Fragen Sie Ihre Personalabteilung, ob sie Ihnen freie Tage gewährt.', 'Ask your HR department whether it will grant you days off.') } : undefined,
      sources: v.regime === 2 ? T(l, '§ 29 Abs. 1 Buchst. b und Abs. 3 TVöD.', 's. 29(1)(b) and (3) TVöD.') : T(l, '§ 29 Abs. 1 Buchst. b und Abs. 3 TV-L.', 's. 29(1)(b) and (3) TV-L.'),
    };
  },
});
