import { verfall } from '../engine';
import { T, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wann verfällt mein Urlaub?', 'When does my holiday lapse?'),
  cta: '',
  exemple: (v) => T(l, `Beispiel: Urlaub aus ${v.jahr}`, `Example: holiday from ${v.jahr}`),
  inputs: [
    { id: 'jahr', label: T(l, 'Urlaubsjahr', 'Holiday year'), def: 2026, options: [{ value: '2025', label: '2025' }, { value: '2026', label: '2026' }, { value: '2027', label: '2027' }] },
    { id: 'hinweis', label: T(l, 'Hat der Arbeitgeber Sie rechtzeitig auf den Resturlaub und den Verfall hingewiesen?', 'Did your employer tell you in time about the remaining days and that they will lapse?'), def: 0, choisir: T(l, 'Hinweis bekommen?', 'Notice received?'), options: [{ value: '1', label: T(l, 'Ja, schriftlich', 'Yes, in writing') }, { value: '2', label: T(l, 'Nein', 'No') }] },
    { id: 'krank', label: T(l, 'Waren Sie krank?', 'Were you ill?'), def: 0, choisir: T(l, 'Krank?', 'Ill?'), options: [{ value: '1', label: T(l, 'Nein', 'No') }, { value: '2', label: T(l, 'Das ganze Jahr', 'The whole year') }, { value: '3', label: T(l, 'Erst gearbeitet, dann lange krank', 'Worked, then long-term ill') }] },
  ],
  run: (v) => {
    const r = verfall(v.jahr, v.hinweis === 1, v.krank === 2 ? 'ganz' : v.krank === 3 ? 'spaeter' : 'nein');
    return {
      head: [T(l, `Gesetzlicher Urlaub ${v.jahr}`, `Statutory holiday ${v.jahr}`), r.verfaellt ? T(l, `verfällt am ${datum(r.am, l)}`, `lapses on ${datum(r.am, l)}`) : T(l, 'verfällt nicht', 'does not lapse')],
      verdict: true,
      rows: r.uebertrag ? [[T(l, 'Bei Übertragung aus dringenden Gründen', 'If carried over for urgent reasons'), T(l, `bis ${datum(r.uebertrag, l)}`, `until ${datum(r.uebertrag, l)}`)]] : [],
      note: r.grund === 'hinweis' ? T(l, 'Ohne Hinweis des Arbeitgebers bleibt der Urlaub bestehen. Fordern Sie ihn schriftlich an.', 'Without the employer’s notice the holiday stays. Ask for it in writing.') : r.grund === 'krank15' ? T(l, 'Bei langer Krankheit gilt die Grenze von 15 Monaten nach Ende des Urlaubsjahres.', 'For long illness the limit is 15 months after the end of the holiday year.') : T(l, 'Nehmen Sie den Urlaub vor diesem Tag oder lassen Sie sich die Übertragung bestätigen.', 'Take the holiday before that day or get the carry-over confirmed.'),
      sources: T(l, '§ 7 Abs. 3 BUrlG; BAG, 20.12.2022, 9 AZR 245/19.', 's. 7(3) BUrlG; Federal Labour Court, 20 Dec 2022, 9 AZR 245/19.'),
    };
  },
});
