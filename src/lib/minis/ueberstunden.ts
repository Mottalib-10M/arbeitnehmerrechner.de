import { ueberstunden, stundenlohn, type Zeitart } from '../engine';
import { P } from '../engine/params';
import { T, eur, num, pct, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const ART: Zeitart[] = ['normal', 'nacht', 'sonntag', 'feiertag', 'hochfest'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Was bringen meine Überstunden?', 'What is my overtime worth?'),
  cta: '',
  ensuite: { texte: T(l, 'Schauen Sie in Arbeitsvertrag, Tarifvertrag oder Betriebsvereinbarung: Dort steht, ob Überstunden bezahlt werden und mit welchem Zuschlag.', 'Check your contract, collective agreement or works agreement: it says whether overtime is paid and with what premium.') },
  exemple: (v) => T(l, `Beispiel: ${num(v.std, l)} Überstunden bei ${eur(v.brutto, l)} brutto und ${num(v.woche, l)} Wochenstunden`, `Example: ${num(v.std, l)} hours of overtime on ${eur(v.brutto, l)} gross and ${num(v.woche, l)} hours a week`),
  inputs: [
    { id: 'std', label: T(l, 'Überstunden im Monat', 'Overtime hours this month'), def: 10, unit: 'h', max: 300, decimals: 2 },
    { id: 'brutto', label: T(l, 'Bruttogehalt im Monat', 'Gross monthly pay'), def: EX.brutto, unit: '€', max: 100000 },
    { id: 'woche', label: T(l, 'Vertragliche Wochenstunden', 'Contract hours per week'), def: EX.wochenstunden, unit: 'h', max: 60, decimals: 1 },
    { id: 'zuschlag', label: T(l, 'Zuschlag laut Vertrag oder Tarif', 'Premium in contract or agreement'), def: 25, unit: '%', max: 300, help: T(l, 'Das Gesetz schreibt keinen Zuschlag vor: 0, wenn nichts vereinbart ist', 'The law sets no premium: 0 if nothing is agreed') },
    { id: 'art', label: T(l, 'Wann geleistet?', 'When worked?'), def: 0, choisir: T(l, 'Zeit wählen', 'Choose the time'), options: [{ value: '1', label: T(l, 'Tagsüber, werktags', 'Daytime, weekday') }, { value: '2', label: T(l, 'Nachts (20–6 Uhr)', 'At night (8 pm–6 am)') }, { value: '3', label: T(l, 'Sonntag', 'Sunday') }, { value: '4', label: T(l, 'Feiertag', 'Public holiday') }, { value: '5', label: T(l, '24.12. ab 14 Uhr, 25./26.12., 1.5.', '24 Dec from 2 pm, 25/26 Dec, 1 May') }] },
  ],
  run: (v) => {
    const sl = stundenlohn(v.brutto, v.woche || 1), art = ART[Math.max(0, v.art - 1)];
    const r = ueberstunden(v.std, sl, v.zuschlag / 100, art), ml = P.lohn.mindestlohn['2026'];
    return {
      head: [T(l, 'Vergütung der Überstunden, brutto', 'Overtime pay, gross'), eur(r.summe, l, 2)],
      rows: [
        [T(l, 'Stundenlohn', 'Hourly rate'), eur(sl, l, 2)],
        [T(l, 'Grundvergütung', 'Basic pay'), eur(r.grund, l, 2)],
        [T(l, 'Zuschlag', 'Premium'), eur(r.zuschlag, l, 2)],
        [T(l, 'Davon steuerfrei', 'Of which tax-free'), art === 'normal' ? T(l, 'nichts (nur Nacht, Sonntag, Feiertag)', 'nothing (night, Sunday, holiday only)') : `${eur(r.steuerfrei, l, 2)} (${T(l, 'bis', 'up to')} ${pct(r.satz, l, 0)})`],
      ],
      alert: sl < ml ? T(l, `Ihr Stundenlohn liegt unter dem Mindestlohn von ${eur(ml, l, 2)}.`, `Your hourly rate is below the minimum wage of ${eur(ml, l, 2)}.`) : undefined,
      note: T(l, `Steuerfrei ist nur der Zuschlag für tatsächliche Nacht-, Sonntags- oder Feiertagsarbeit, berechnet auf höchstens ${eur(P.zuschlag3b.grundlohn_max, l)} Stundenlohn.`, `Only the premium for actual night, Sunday or holiday work is tax-free, based on an hourly rate of at most ${eur(P.zuschlag3b.grundlohn_max, l)}.`),
      sources: T(l, '§ 3b EStG; § 1 MiLoG.', 's. 3b EStG; s. 1 MiLoG.'),
    };
  },
});
