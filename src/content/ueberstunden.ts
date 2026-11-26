/** Überstunden : rémunération brute selon le contrat, contrôle Mindestlohn, part exonérée § 3b EStG. Pas de net (frontière). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const X = (H: Helpers) => H.P.exemple.valeurs;
const sl = (H: Helpers) => H.M.stundenlohn(X(H).brutto as number, X(H).wochenstunden as number);
const Z = (H: Helpers) => H.P.zuschlag3b;
const ML = (H: Helpers) => H.P.lohn.mindestlohn;
const ex = (H: Helpers) => H.M.ueberstunden(10, sl(H), 0.25, 'normal');
export default defineGuide({
  id: 'ueberstunden', group: 'zeit', order: 12, tool: 'mini', mini: 'ueberstunden',
  related: ['arbeitszeitgesetz', 'betriebsrat', 'resturlaub', 'urlaubsanspruch-minijob'],
  sources: ['ze_estg3b', 'ze_milog1', 'milov5', 'ze_arbzg3'],
  de: {
    slug: 'ueberstunden', nav: 'Überstunden', card: 'Was Ihre Überstunden brutto bringen, mit Zuschlag laut Vertrag und steuerfreiem Anteil.',
    title: 'Überstunden 2026: Vergütung und steuerfreie Zuschläge',
    description: 'Überstunden berechnen: Stunden, Gehalt und vereinbarten Zuschlag eingeben, Bruttovergütung und steuerfreien Anteil für Nacht, Sonntag, Feiertag sehen.',
    h1: 'Überstunden: was sie brutto bringen',
    intro: 'Mehrarbeit wird nicht automatisch mit Zuschlag bezahlt, aber nachts, sonntags und an Feiertagen ist ein Teil des Zuschlags steuerfrei. Der Rechner zeigt beides für Ihre Überstunden.',
    resume: (H) => `Ein gesetzlicher Anspruch auf einen Überstundenzuschlag besteht nicht. Ob und wie Überstunden bezahlt werden, regeln Arbeitsvertrag, Tarifvertrag oder Betriebsvereinbarung: mit Geld, mit Freizeitausgleich oder mit beidem. Fehlt eine Regel, kommt es auf die Umstände an; der Rechner nimmt dann den normalen Stundenlohn ohne Zuschlag, wenn Sie den Zuschlag auf null setzen. Ihr Stundenlohn ergibt sich aus Monatsgehalt mal drei, geteilt durch dreizehn Wochen mal Wochenstunden; bei ${H.eur(X(H).brutto as number)} und ${H.num(X(H).wochenstunden as number)} Stunden sind das ${H.eur(sl(H), 2)}. Zehn Überstunden mit einem vereinbarten Zuschlag von einem Viertel bringen so ${H.eur(ex(H).summe, 2)} brutto. Für jede Stunde muss mindestens der Mindestlohn bezahlt werden: ${H.eur(ML(H)['2026'], 2)} im Jahr ${H.num(2026)}, ${H.eur(ML(H)['2027'], 2)} ab ${H.num(2027)}. Zuschläge für tatsächliche Nachtarbeit, Sonntags- und Feiertagsarbeit sind bis zu festen Prozentsätzen steuerfrei; normale Überstunden am Tag dagegen nicht.`,
    faqs: (H) => [
      { q: 'Muss ich Überstunden machen, wenn der Arbeitgeber sie anordnet?', a: 'Nur wenn Ihr Arbeitsvertrag, ein Tarifvertrag oder eine Betriebsvereinbarung das vorsieht oder ein echter Notfall vorliegt. Ohne eine solche Grundlage dürfen Sie Überstunden ablehnen. Die Grenzen des Arbeitszeitgesetzes gelten in jedem Fall, gleich was im Vertrag steht. Lassen Sie sich angeordnete Überstunden am besten schriftlich bestätigen.' },
      { q: 'Gilt der Mindestlohn auch für Überstunden?', a: `Ja. Jede gearbeitete Stunde muss mindestens mit dem Mindestlohn vergütet sein, auch jede Überstunde. Wer ein festes Monatsgehalt bekommt, sollte deshalb prüfen, ob Gehalt geteilt durch alle tatsächlich gearbeiteten Stunden noch über ${H.eur(ML(H)['2026'], 2)} liegt. Liegt es darunter, schuldet der Arbeitgeber die Differenz. Der Rechner prüft Ihren vertraglichen Stundenlohn.` },
      { q: 'Wie viele Überstunden sind am Tag erlaubt?', a: `Das Arbeitszeitgesetz erlaubt ${H.num(H.P.arbzg.tag_max)} Stunden je Werktag, mit Ausgleich im Durchschnitt bis zu ${H.num(H.P.arbzg.tag_ausnahme)} Stunden. Mehr ist auch mit Ihrem Einverständnis nicht zulässig, außer in den Ausnahmefällen, die das Gesetz selbst regelt. Führen Sie eine eigene Liste mit Beginn, Ende und Pausen, damit Sie Ihre Stunden später belegen können.` },
      { q: 'Warum ist nur ein Teil des Zuschlags steuerfrei?', a: `Das Einkommensteuergesetz befreit Zuschläge nur bis zu festen Sätzen und nur auf einen Stundenlohn von höchstens ${H.eur(Z(H).grundlohn_max)}. Zahlt Ihr Arbeitgeber einen höheren Zuschlag, ist der Rest steuerpflichtig. Für normale Überstunden am Tag gibt es keine Steuerbefreiung, auch wenn ein Zuschlag gezahlt wird. Den Nettobetrag berechnet dieser Rechner nicht.` },
    ],
    body: (H) => `
<h2>Überstunden: was Gesetz und Vertrag sagen</h2>
<p>Das Arbeitszeitgesetz begrenzt die Arbeitszeit, regelt aber keine Bezahlung (${H.src('ze_arbzg3')}). Die Vergütung folgt aus Ihrem Vertrag. Untergrenze ist der Mindestlohn nach ${H.src('ze_milog1')}: Jede gearbeitete Stunde muss mindestens mit dem Mindestlohn bezahlt sein, also ${H.eur(ML(H)['2026'], 2)} ab Januar ${H.num(2026)} und ${H.eur(ML(H)['2027'], 2)} ab Januar ${H.num(2027)} nach ${H.src('milov5')}. Wer ein festes Gehalt bekommt und viele unbezahlte Überstunden macht, kann darunter rutschen. Der Rechner warnt dann.</p>
<h2>Steuerfreie Zuschläge für Nacht, Sonntag und Feiertag</h2>
<p>${H.src('ze_estg3b')} befreit Zuschläge, die neben dem Grundlohn für tatsächlich geleistete Arbeit zu diesen Zeiten gezahlt werden, bis zu folgenden Sätzen:</p>
${H.table(['Arbeit', 'Steuerfrei bis'], [
  [`Nacht, ${H.num(Z(H).nacht_von)} bis ${H.num(Z(H).nacht_bis)} Uhr`, H.pct(Z(H).nacht, 0)],
  ['Nacht 0 bis 4 Uhr, wenn vor 0 Uhr begonnen', H.pct(Z(H).nacht_0_4, 0)],
  ['Sonntag', H.pct(Z(H).sonntag, 0)],
  ['Gesetzlicher Feiertag, 31.12. ab 14 Uhr', H.pct(Z(H).feiertag, 0)],
  ['24.12. ab 14 Uhr, 25. und 26.12., 1. Mai', H.pct(Z(H).hochfest, 0)],
], `Grundlohn für die Steuerbefreiung höchstens ${H.eur(Z(H).grundlohn_max)} je Stunde`, ['l', 'r'])}
<p>Welche Tage Feiertage sind, richtet sich nach dem Ort der Arbeitsstätte. Der steuerfreie Teil ist auch beitragsfrei in der Sozialversicherung nur in den dort geltenden Grenzen; das prüft dieser Rechner nicht.</p>
<h2>Freizeitausgleich statt Geld</h2>
<p>Viele Betriebe führen ein Arbeitszeitkonto, auf dem Überstunden als Plusstunden landen und später abgefeiert werden. Was mit Plusstunden am Ende des Arbeitsverhältnisses geschieht, regelt Ihre Vereinbarung zum Arbeitszeitkonto. Achten Sie auf vertragliche Ausschlussfristen. Wie viele Stunden am Tag überhaupt zulässig sind, prüft die Seite ${H.a('arbeitszeitgesetz', 'Arbeitszeitgesetz')}.</p>`,
  },
  en: {
    slug: 'overtime-pay', nav: 'Overtime', card: 'What your overtime brings, gross, with the agreed premium and the tax-free part.',
    title: 'Overtime pay Germany 2026: pay and tax-free premiums',
    description: 'Calculate overtime pay in Germany: enter hours, salary and agreed premium, see gross pay and the tax-free part for night, Sunday and holiday work. No sign-up.',
    h1: 'Overtime pay in Germany: what it brings, gross',
    intro: 'Overtime pay in Germany (Überstunden) does not automatically include a premium, but at night, on Sundays and on public holidays part of the premium is tax-free. The calculator shows both for your overtime.',
    resume: (H) => `There is no statutory right to an overtime premium in Germany. Whether and how overtime is paid is set by your contract, a collective agreement or a works agreement: in money, in time off, or both. If there is no rule, it depends on the circumstances; set the premium to zero and the calculator uses your ordinary hourly rate. Your hourly rate is monthly pay times three, divided by thirteen weeks times weekly hours; on ${H.eur(X(H).brutto as number)} and ${H.num(X(H).wochenstunden as number)} hours that is ${H.eur(sl(H), 2)}. Ten hours of overtime with an agreed premium of a quarter therefore bring ${H.eur(ex(H).summe, 2)} gross. Every hour must be paid at least at the minimum wage: ${H.eur(ML(H)['2026'], 2)} in ${H.num(2026)}, ${H.eur(ML(H)['2027'], 2)} from ${H.num(2027)}. Premiums for actual night, Sunday and holiday work are tax-free up to fixed percentages; ordinary daytime overtime is not.`,
    faqs: (H) => [
      { q: 'Do I have to work overtime when my employer orders it?', a: 'Only if your contract, a collective agreement or a works agreement provides for it, or in a genuine emergency. Without such a basis you may refuse. The limits of the Working Hours Act apply in every case, whatever your contract says.' },
      { q: 'Does the minimum wage apply to overtime too?', a: `Yes. Every hour worked must be paid at least at the minimum wage, every overtime hour included. If you are on a fixed monthly salary, check whether your salary divided by all hours actually worked is still above ${H.eur(ML(H)['2026'], 2)}. If it is below, the employer owes the difference. The calculator checks your contractual hourly rate.` },
      { q: 'How much overtime is allowed per day?', a: `The Working Hours Act allows ${H.num(H.P.arbzg.tag_max)} hours per working day, and up to ${H.num(H.P.arbzg.tag_ausnahme)} hours if it averages out. More is not allowed even with your consent, except in the special cases the Act itself sets out. Keep your own record of start, end and breaks so you can prove your hours later.` },
      { q: 'Why is only part of the premium tax-free?', a: `Income tax law exempts premiums only up to fixed rates and only on an hourly wage of at most ${H.eur(Z(H).grundlohn_max)}. If your employer pays a higher premium, the rest is taxable. Normal daytime overtime carries no exemption even if a premium is paid. This calculator does not work out the net amount.` },
    ],
    body: (H) => `
<h2>Overtime pay in Germany: what the law and your contract say</h2>
<p>The Working Hours Act limits working time but does not deal with pay (${H.src('ze_arbzg3')}). Pay follows from your contract. The floor is the minimum wage under ${H.src('ze_milog1')}: every hour worked must be paid at least at the minimum wage, which is ${H.eur(ML(H)['2026'], 2)} from January ${H.num(2026)} and ${H.eur(ML(H)['2027'], 2)} from January ${H.num(2027)} under ${H.src('milov5')}. Someone on a fixed salary who works a lot of unpaid overtime can fall below it. The calculator then warns you.</p>
<h2>Tax-free premiums for night, Sunday and holiday work</h2>
<p>${H.src('ze_estg3b')} exempts premiums paid on top of the basic wage for work actually done at these times, up to these rates:</p>
${H.table(['Work', 'Tax-free up to'], [
  [`Night, ${H.num(Z(H).nacht_von)}:00 to ${H.num(Z(H).nacht_bis)}:00`, H.pct(Z(H).nacht, 0)],
  ['Night midnight to 4:00, if started before midnight', H.pct(Z(H).nacht_0_4, 0)],
  ['Sunday', H.pct(Z(H).sonntag, 0)],
  ['Public holiday, 31 Dec from 14:00', H.pct(Z(H).feiertag, 0)],
  ['24 Dec from 14:00, 25 and 26 Dec, 1 May', H.pct(Z(H).hochfest, 0)],
], `Basic wage for the exemption capped at ${H.eur(Z(H).grundlohn_max)} an hour`, ['l', 'r'])}
<p>Which days are public holidays depends on where you work. Whether the tax-free part is also free of social security contributions depends on separate limits; this calculator does not check that.</p>
<h2>Time off instead of money</h2>
<p>Many firms keep a working-time account where overtime is banked as plus hours and taken off later. What happens to plus hours when the job ends is set by your working-time account agreement. Watch for contractual cut-off periods. How many hours a day are allowed at all is checked on the page on the ${H.a('arbeitszeitgesetz', 'Working Hours Act')}.</p>`,
  },
});
