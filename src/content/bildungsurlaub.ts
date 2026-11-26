/** Bildungsurlaub : jours, délai de demande et Wartezeit par Land (synthèse LSJV, Stand Oktober 2025 ; SächsQZG dès 2027). */
import { defineGuide, type Helpers } from '../lib/guide-types';
type Land = { name: string; tage: number; periode?: number; antrag_wochen?: number; wartezeit?: number | null; ab_2027?: { tage: number; antrag_wochen: number } };
const LL = (H: Helpers) => Object.values(H.P.bildung.laender as Record<string, Land>);
const tab = (H: Helpers) => {
  const de = H.lang === 'de';
  return H.table(de ? ['Land', 'Tage', 'Antrag vorher', 'Wartezeit'] : ['State', 'Days', 'Notice', 'Qualifying period'], LL(H).map((l) => {
    const x = l.tage ? l : l.ab_2027 ? { ...l, ...l.ab_2027, periode: 1 } : null;
    if (!x) return [l.name, de ? 'kein Gesetz' : 'no act', '–', '–'];
    const tage = `${H.num(x.tage)} ${x.periode === 2 ? (de ? 'in 2 Jahren' : 'per 2 years') : (de ? 'pro Jahr' : 'a year')}${l.ab_2027 ? (de ? ` (ab ${H.num(2027)})` : ` (from ${H.num(2027)})`) : ''}`;
    return [l.name, tage, de ? `${H.num(x.antrag_wochen!)} Wochen` : `${H.num(x.antrag_wochen!)} weeks`, x.wartezeit ? (de ? `${H.num(x.wartezeit)} Monate` : `${H.num(x.wartezeit)} months`) : (de ? 'Landesgesetz prüfen' : 'check the act')];
  }), de ? 'Bildungsurlaub bei einer Fünftagewoche, nach der Übersicht des LSJV Rheinland-Pfalz (Stand Oktober 2025)' : 'Educational leave on a five-day week, from the LSJV Rhineland-Palatinate overview (October 2025)', ['l', 'l', 'r', 'l']);
};
const nw = (H: Helpers) => H.M.bildungsurlaub('NW', H.P.exemple.valeurs.tageWoche as number, '2027-03-01');
export default defineGuide({
  id: 'bildungsurlaub', group: 'urlaub', order: 18, tool: 'mini', mini: 'bildungsurlaub',
  related: ['bundesurlaubsgesetz', 'sonderurlaub-todesfall', 'urlaubsanspruch-minijob', 'betriebsrat'],
  sources: ['ur_lsjv', 'ur_saechsqzg'],
  de: {
    slug: 'bildungsurlaub', nav: 'Bildungsurlaub', card: 'Tage, Antragsfrist und Wartezeit für Bildungsurlaub in Ihrem Bundesland.',
    title: 'Bildungsurlaub 2026 nach Bundesland: Tage und Antragsfrist',
    description: 'Bildungsurlaub in Ihrem Bundesland: wie viele Tage, bis wann der Antrag beim Arbeitgeber sein muss, welche Wartezeit gilt. Mit Sachsen ab 2027, ohne Anmeldung.',
    h1: 'Bildungsurlaub: Ihre Tage und Ihr letzter Antragstag',
    intro: 'Bildungsurlaub ist Ländersache: Jedes Land regelt Tage, Fristen und Ausnahmen selbst. Wählen Sie Ihr Bundesland und den Kursbeginn, der Rechner nennt Ihren Anspruch und den letzten Tag für den Antrag.',
    resume: (H) => `Bildungsurlaub, je nach Land auch Bildungszeit oder Bildungsfreistellung, ist bezahlte Freistellung für anerkannte Kurse der beruflichen oder politischen Weiterbildung. Er kommt zum Erholungsurlaub hinzu. Ein Bundesgesetz gibt es nicht. Vierzehn Länder haben eigene Gesetze, Bayern hat keines, und Sachsen führt ab ${H.num(2027)} einen Anspruch von ${H.num(H.P.bildung.laender.SN.ab_2027.tage)} Tagen pro Jahr ein. In den meisten Ländern stehen bei einer Fünftagewoche fünf Arbeitstage pro Jahr zu, in einigen zehn Tage in zwei Jahren. Wer an weniger Tagen arbeitet, hat anteilig weniger. Der Antrag muss je nach Land vier bis zwölf Wochen vor Kursbeginn beim Arbeitgeber sein, meist schriftlich und mit dem Nachweis, dass der Kurs anerkannt ist. In Nordrhein-Westfalen sind es ${H.num(nw(H).gesetz ? nw(H).antragWochen : 0)} Wochen: Für einen Kurs am ${H.date('2027-03-01')} also bis zum ${H.date(nw(H).gesetz ? nw(H).antragBis : '2027-03-01')}. Viele Länder verlangen, dass das Arbeitsverhältnis schon sechs Monate besteht, und manche nehmen kleine Betriebe aus.`,
    faqs: (H) => [
      { q: 'Gilt das Gesetz meines Wohnorts oder meines Arbeitsplatzes?', a: 'Maßgeblich ist der Schwerpunkt Ihres Arbeitsverhältnisses, also in der Regel das Land, in dem Ihr Betrieb oder Ihr Arbeitsplatz liegt. Wer in Bayern wohnt und in Hessen arbeitet, hat Anspruch nach hessischem Recht. Wer im Homeoffice in einem anderen Land arbeitet, sollte mit dem Arbeitgeber klären, welcher Betrieb maßgeblich ist.' },
      { q: 'Welche Kurse werden als Bildungsurlaub anerkannt?', a: 'Nur Veranstaltungen, die nach dem jeweiligen Landesrecht anerkannt sind, meist berufliche Weiterbildung, politische Bildung oder Qualifizierung für ein Ehrenamt. Erholung, Freizeitkurse und Schulungen für rein betriebliche Zwecke sind ausgeschlossen. Der Kursanbieter sagt Ihnen, ob und in welchem Land sein Kurs anerkannt ist, und stellt den Nachweis für Ihren Arbeitgeber aus.' },
      { q: 'Darf der Arbeitgeber den Bildungsurlaub ablehnen?', a: 'Nur aus den Gründen, die das Landesgesetz nennt: etwa fehlende Anerkennung des Kurses, verpasste Antragsfrist, dringende betriebliche Belange oder Urlaubswünsche von Kollegen, die Vorrang haben. Einige Länder setzen Obergrenzen für kleine Betriebe. Die Ablehnung muss in mehreren Ländern schriftlich und innerhalb einer kurzen Frist erfolgen. Ein abgelehnter Anspruch kann oft ins Folgejahr übertragen werden.' },
      { q: 'Bekomme ich während des Bildungsurlaubs mein Gehalt?', a: 'Ja. Bildungsurlaub ist bezahlte Freistellung: Der Arbeitgeber zahlt das Entgelt weiter wie an Arbeitstagen. Die Kursgebühren, Reise und Unterkunft zahlen Sie dagegen in der Regel selbst. Manche Länder erstatten kleinen Betrieben einen Teil des fortgezahlten Lohns, damit sie die Freistellung leichter gewähren.' },
    ],
    body: (H) => `
<h2>Bildungsurlaub in allen Bundesländern im Überblick</h2>
<p>Die Tabelle fasst die Landesgesetze nach der amtlichen ${H.src('ur_lsjv', 'Übersicht des Landesamts für Soziales, Jugend und Versorgung Rheinland-Pfalz')} zusammen. Wo die Übersicht keine Wartezeit nennt, prüfen Sie das Landesgesetz selbst; der Rechner zeigt dann keinen Wert. Für Sachsen gilt das ${H.src('ur_saechsqzg', 'Sächsische Qualifizierungszeitgesetz')} ab dem 1. Januar ${H.num(2027)}.</p>
${tab(H)}
<h2>So berechnet der Rechner Ihren Anspruch</h2>
<p>Die Tage gelten für eine Fünftagewoche. Arbeiten Sie an weniger Tagen, rechnet der Rechner den Anspruch anteilig um, wie es die meisten Landesgesetze vorsehen. Den letzten Antragstag ermittelt er, indem er die Antragsfrist des Landes in Wochen vom ersten Kurstag zurückrechnet. Stellen Sie den Antrag besser früher: Die Fristen sind Mindestfristen, und gute Kurse sind schnell voll.</p>
<h2>Was in Ihrem Antrag stehen sollte</h2>
<p>Nennen Sie Titel, Anbieter, Ort und Termine des Kurses und legen Sie das Programm sowie den Nachweis der Anerkennung bei. Bitten Sie um schriftliche Bestätigung. Bildungsurlaub ist unabhängig vom ${H.a('bundesurlaubsgesetz', 'Erholungsurlaub nach dem Bundesurlaubsgesetz')}: Er wird nicht darauf angerechnet und verlängert ihn nicht.</p>`,
  },
  en: {
    slug: 'educational-leave', nav: 'Educational leave', card: 'Days, application deadline and qualifying period for educational leave in your federal state.',
    title: 'Educational leave Germany 2026 by state: days and deadline',
    description: 'Educational leave (Bildungsurlaub) in your German state: how many days, by when your request must reach the employer, which qualifying period applies.',
    h1: 'Educational leave in Germany: your days and last day to apply',
    intro: 'Educational leave (Bildungsurlaub) is a matter for the federal states: each sets its own days, deadlines and exceptions. Choose your state and the course start; the calculator shows your entitlement and the last day to apply.',
    resume: (H) => `Educational leave, called Bildungsurlaub, Bildungszeit or Bildungsfreistellung depending on the state, is paid time off for approved courses in vocational or civic education. It comes on top of ordinary holiday. There is no federal law. Fourteen states have their own acts, Bavaria has none, and Saxony introduces a right to ${H.num(H.P.bildung.laender.SN.ab_2027.tage)} days a year from ${H.num(2027)}. Most states give five working days a year on a five-day week; some give ten days over two years. If you work fewer days, you get proportionally less. Depending on the state, your request must reach the employer four to twelve weeks before the course starts, usually in writing with proof that the course is approved. In North Rhine-Westphalia the notice is ${H.num(nw(H).gesetz ? nw(H).antragWochen : 0)} weeks: for a course on ${H.date('2027-03-01')}, by ${H.date(nw(H).gesetz ? nw(H).antragBis : '2027-03-01')}. Many states require six months in the job, and some exclude small firms.`,
    faqs: (H) => [
      { q: 'Does the law of the state where I live or where I work apply?', a: 'What counts is where your employment is centred, usually the state in which your workplace or the business is located. Someone living in Bavaria and working in Hesse has rights under Hessian law. If you work from home in another state, clarify with your employer which establishment counts.' },
      { q: 'Which courses count as educational leave?', a: 'Only courses approved under the relevant state law, mostly vocational training, civic education or training for voluntary roles. Recreation, hobby courses and training purely for the employer’s own purposes are excluded. The course provider will tell you whether and in which state the course is approved and issue the proof for your employer.' },
      { q: 'Can my employer refuse educational leave?', a: 'Only on the grounds the state act lists: for example a course that is not approved, a missed deadline, urgent operational needs or colleagues’ holiday wishes that take priority. Some states cap the total in small firms. In several states a refusal must be in writing and within a short period. A refused entitlement can often be carried into the next year.' },
      { q: 'Am I paid during educational leave?', a: 'Yes. Educational leave is paid time off: the employer keeps paying you as on working days. Course fees, travel and accommodation are usually your own cost. Some states refund small firms part of the wages they keep paying, to make it easier for them to grant the leave.' },
    ],
    body: (H) => `
<h2>Educational leave in every German state at a glance</h2>
<p>The table summarises the state acts using the official ${H.src('ur_lsjv', 'overview by the Rhineland-Palatinate office for social affairs, youth and welfare')}. Where the overview gives no qualifying period, check the state act yourself; the calculator then shows no figure. Saxony’s ${H.src('ur_saechsqzg', 'Qualification Time Act')} applies from 1 January ${H.num(2027)}.</p>
${tab(H)}
<h2>How the calculator works out your entitlement</h2>
<p>The days apply to a five-day week. If you work fewer days, the calculator converts the entitlement pro rata, as most state acts provide. It finds the last day to apply by counting the state’s notice period in weeks back from the first day of the course. Apply earlier if you can: these are minimum periods, and good courses fill up quickly.</p>
<h2>What your request should contain</h2>
<p>Give the course title, provider, place and dates, and attach the programme and proof of approval. Ask for written confirmation. Educational leave is separate from ${H.a('bundesurlaubsgesetz', 'holiday under the Federal Holidays Act')}: it is not deducted from it and does not extend it.</p>`,
  },
});
