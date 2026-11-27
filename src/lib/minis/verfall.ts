import { verfall } from '../engine';
import { T, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wann verfällt mein Urlaub?', 'When does my holiday lapse?'),
  cta: '',
  ensuite: { texte: T(l, 'Nehmen Sie den Urlaub vor dem Verfall oder lassen Sie sich die Übertragung bestätigen.', 'Take the holiday before it lapses or get the carry-over confirmed.') },
  exemple: (v) => T(l, `Beispiel: Urlaub aus ${v.jahr}`, `Example: holiday from ${v.jahr}`),
  inputs: [
    { id: 'jahr', label: T(l, 'Urlaubsjahr', 'Holiday year'), def: 2026, options: [{ value: '2025', label: '2025' }, { value: '2026', label: '2026' }, { value: '2027', label: '2027' }] },
    { id: 'hinweis', label: T(l, 'Hat der Arbeitgeber Sie rechtzeitig auf den Resturlaub und den Verfall hingewiesen?', 'Did your employer tell you in time about the remaining days and that they will lapse?'), def: 0, choisir: T(l, 'Hinweis bekommen?', 'Notice received?'), options: [{ value: '1', label: T(l, 'Ja, schriftlich', 'Yes, in writing') }, { value: '2', label: T(l, 'Nein', 'No') }] },
    { id: 'krank', label: T(l, 'Waren Sie krank?', 'Were you ill?'), def: 0, choisir: T(l, 'Krank?', 'Ill?'), options: [{ value: '1', label: T(l, 'Nein', 'No') }, { value: '2', label: T(l, 'Das ganze Jahr', 'The whole year') }, { value: '3', label: T(l, 'Erst gearbeitet, dann lange krank', 'Worked, then long-term ill') }] },
  ],
  run: (v) => {
    const r = verfall(v.jahr, v.hinweis === 1, v.krank === 2 ? 'ganz' : v.krank === 3 ? 'spaeter' : 'nein');
    return {
      reponse: r.verfaellt ? T(l, `Ja, er verfällt am ${datum(r.am, l)}`, `Yes, it lapses on ${datum(r.am, l)}`) : T(l, 'Nein, er verfällt nicht', 'No, it does not lapse'),
      ton: r.verfaellt ? 'attention' : undefined,
      head: r.uebertrag ? [T(l, 'Bei Übertragung aus dringenden Gründen: bis', 'If carried over for urgent reasons: until'), datum(r.uebertrag, l)] : [T(l, 'Gesetzlicher Urlaub aus', 'Statutory holiday from'), String(v.jahr)],
      verdict: true,
      rows: [],
      note: r.grund === 'hinweis' ? T(l, 'Ohne Hinweis des Arbeitgebers bleibt der Urlaub bestehen.', 'Without the employer’s notice the holiday stays.') : r.grund === 'krank15' ? T(l, 'Bei langer Krankheit gilt die Grenze von 15 Monaten nach Ende des Urlaubsjahres.', 'For long illness the limit is 15 months after the end of the holiday year.') : undefined,
      ensuite: r.grund === 'hinweis' ? { texte: T(l, 'Fordern Sie Ihren Urlaub schriftlich an.', 'Ask for your holiday in writing.') } : r.verfaellt ? { texte: T(l, 'Nehmen Sie den Urlaub vor diesem Tag oder lassen Sie sich die Übertragung bestätigen.', 'Take the holiday before that day or get the carry-over confirmed.') } : undefined,
      sources: T(l, '§ 7 Abs. 3 BUrlG; BAG, 20.12.2022, 9 AZR 245/19.', 's. 7(3) BUrlG; Federal Labour Court, 20 Dec 2022, 9 AZR 245/19.'),
    };
  },
});
