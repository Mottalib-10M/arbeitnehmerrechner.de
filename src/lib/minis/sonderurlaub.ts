import { sonderurlaubTod, type Angehoeriger } from '../engine';
import { T, num, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const WER: Angehoeriger[] = ['ehegatte', 'lebensgefaehrte', 'kind', 'elternteil', 'geschwister', 'grosseltern', 'schwiegereltern'];
const LAB: Record<Angehoeriger, [string, string]> = { ehegatte: ['Ehepartner oder eingetragener Lebenspartner', 'Spouse or registered civil partner'], lebensgefaehrte: ['Lebensgefährtin oder Lebensgefährte (unverheiratet, gemeinsamer Haushalt)', 'Unmarried partner you live with'], kind: ['Kind', 'Child'], elternteil: ['Mutter oder Vater', 'Mother or father'], geschwister: ['Bruder oder Schwester', 'Brother or sister'], grosseltern: ['Großmutter oder Großvater', 'Grandparent'], schwiegereltern: ['Schwiegermutter oder Schwiegervater', 'Parent-in-law'] };
export default (l: L): MiniSpec => ({
  title: T(l, 'Freie Tage beim Tod eines Angehörigen', 'Paid days off when a relative dies'),
  cta: '',
  inputs: [
    { id: 'regime', label: T(l, 'Wo arbeiten Sie?', 'Where do you work?'), def: 0, choisir: T(l, 'Arbeitgeber wählen', 'Choose your employer'), options: [{ value: '2', label: T(l, 'Stadt, Gemeinde, Landkreis oder Bund (Tarifvertrag TVöD)', 'Town, municipality, district or federal government (TVöD agreement)') }, { value: '3', label: T(l, 'Bundesland (Tarifvertrag TV-L)', 'Federal state (TV-L agreement)') }, { value: '1', label: T(l, 'Anderer Arbeitgeber', 'Another employer') }] },
    { id: 'wer', label: T(l, 'Wer ist gestorben?', 'Who has died?'), def: 0, choisir: T(l, 'Angehörigen wählen', 'Choose the relative'), options: WER.map((w, i) => ({ value: String(i + 1), label: LAB[w][l === 'en' ? 1 : 0] })) },
  ],
  run: (v) => {
    const wer = WER[v.wer - 1], r = sonderurlaubTod(v.regime === 2 ? 'tvoed' : v.regime === 3 ? 'tvl' : 'gesetz', wer);
    if (r.tage === null) return {
      head: [T(l, 'Bezahlte freie Tage', 'Paid days off'), T(l, 'keine feste Zahl', 'no fixed number')],
      rows: [[T(l, 'Grundlage', 'Basis'), T(l, 'kurze, unverschuldete Verhinderung', 'short absence through no fault of yours')]],
      note: T(l, 'Das Gesetz sichert den Lohn nur für eine verhältnismäßig nicht erhebliche Zeit. Schauen Sie in Arbeitsvertrag und Tarifvertrag: Viele nennen feste Tage.', 'The statute only keeps your pay for a relatively short time. Check your contract and collective agreement: many set fixed days.'),
      sources: T(l, '§ 616 BGB.', 's. 616 BGB.'),
    };
    return {
      head: [T(l, 'Bezahlte freie Tage', 'Paid days off'), T(l, `${num(r.tage, l)} Arbeitstage`, `${num(r.tage, l)} working days`)],
      alert: r.tage === 0 ? T(l, `Kein fester Anspruch; der Arbeitgeber kann in dringenden Fällen bis zu ${num(r.ermessen, l)} Tage gewähren.`, `No fixed right; in urgent cases the employer may grant up to ${num(r.ermessen, l)} days.`) : undefined,
      rows: [[T(l, 'In dringenden Fällen zusätzlich möglich, wenn der Arbeitgeber zustimmt (kein Anspruch)', 'In urgent cases also possible if the employer agrees (no entitlement)'), T(l, `bis zu ${num(r.ermessen, l)} Tage`, `up to ${num(r.ermessen, l)} days`)]],
      note: T(l, 'Entgelt wird für diese Tage weitergezahlt. So gehen Sie vor: Sagen Sie Ihrer Personalabteilung Bescheid und nennen Sie die Tage, die Sie brauchen. Mehr freie Zeit geht über Urlaub oder unbezahlte Freistellung.', 'Pay continues for these days. What to do: tell your HR department and name the days you need. More time off comes from holiday or unpaid leave.'),
      sources: v.regime === 2 ? T(l, '§ 29 Abs. 1 Buchst. b und Abs. 3 TVöD.', 's. 29(1)(b) and (3) TVöD.') : T(l, '§ 29 Abs. 1 Buchst. b und Abs. 3 TV-L.', 's. 29(1)(b) and (3) TV-L.'),
    };
  },
});
