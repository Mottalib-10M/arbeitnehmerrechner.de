/** Bundesurlaubsgesetz : Teilurlaub l'année d'entrée ou de sortie (§§ 4, 5 BUrlG). Frontière : pas de minimum générique par jours/semaine. */
import { defineGuide, type Helpers } from '../lib/guide-types';
const U = (H: Helpers) => H.P.urlaub;
const min = (H: Helpers) => H.M.mindestUrlaub(H.P.exemple.valeurs.tageWoche as number);
const a = (H: Helpers) => H.M.teilurlaub('2026-08-01', '2026-12-31', min(H));
const c = (H: Helpers) => H.M.teilurlaub(H.P.exemple.valeurs.eintritt as string, '2027-04-30', min(H));
export default defineGuide({
  id: 'bundesurlaubsgesetz', group: 'urlaub', order: 14, tool: 'mini', mini: 'teilurlaub',
  related: ['resturlaub', 'urlaub-verfaellt', 'urlaubsanspruch-minijob', 'bildungsurlaub'],
  sources: ['burlg3', 'ur_burlg4', 'ur_burlg5', 'ur_burlg6', 'ur_burlg7'],
  de: {
    slug: 'bundesurlaubsgesetz', nav: 'Urlaub bei Jobwechsel', card: 'Teilurlaub im Jahr des Eintritts oder Austritts, mit Wartezeit und Rundung nach dem Bundesurlaubsgesetz.',
    title: 'Bundesurlaubsgesetz 2026: Teilurlaub bei Ein- und Austritt',
    description: 'Bundesurlaubsgesetz: wie viel Urlaub steht Ihnen im Jahr des Jobwechsels zu? Zwölftel je vollem Monat, Wartezeit, Rundung ab einem halben Tag. Sofort berechnet.',
    h1: 'Bundesurlaubsgesetz: Ihr Urlaub im Jahr des Jobwechsels',
    intro: 'Wer im Laufe des Jahres anfängt oder geht, bekommt nach dem Bundesurlaubsgesetz oft nur einen Teil des Jahresurlaubs. Geben Sie Beginn und Ende ein: Der Rechner nennt die Tage und die Regel dahinter.',
    resume: (H) => `Das Bundesurlaubsgesetz gibt jedem Arbeitnehmer mindestens ${H.num(H.P.basis.urlaub_werktage)} Werktage Urlaub im Jahr, gerechnet auf eine Sechstagewoche; bei fünf Arbeitstagen sind das ${H.num(min(H))} Tage. Den vollen Anspruch erwirbt man aber erst nach einer Wartezeit von ${H.num(U(H).wartezeit_monate)} Monaten. Wer so spät im Jahr anfängt, dass die Wartezeit erst im Folgejahr endet, bekommt im Eintrittsjahr für jeden vollen Beschäftigungsmonat ein Zwölftel. Ein Beginn am 1. August ergibt so ${H.num(a(H).monate)} Zwölftel, also ${H.num(a(H).tage, 2)} Tage. Dasselbe gilt, wenn das Arbeitsverhältnis vor Ende der Wartezeit endet oder nach erfüllter Wartezeit in der ersten Jahreshälfte. Wer dagegen in der zweiten Jahreshälfte geht, behält den vollen gesetzlichen Jahresurlaub. Bruchteile ab einem halben Tag werden aufgerundet. Urlaub, den Ihnen ein früherer Arbeitgeber für dasselbe Jahr schon gewährt hat, wird angerechnet; er stellt Ihnen dafür eine Bescheinigung aus.`,
    faqs: (H) => [
      { q: 'Was ist ein voller Monat beim Teilurlaub?', a: 'Gezählt wird ab dem Tag des Beginns, nicht nach Kalendermonaten. Wer am 15. März anfängt, hat am 14. April den ersten vollen Monat. Angebrochene Monate am Ende zählen nicht. Ein Beginn am Monatsersten ist deshalb oft günstiger als einer am Zweiten: Am Jahresende fehlt sonst ein voller Monat und damit ein Zwölftel des Jahresurlaubs.' },
      { q: 'Werden auch Bruchteile unter einem halben Tag gewährt?', a: 'Das Gesetz rundet nur Bruchteile ab einem halben Tag auf. Kleinere Bruchteile werden nicht gestrichen, sondern bleiben als Stunden bestehen: Ein Anspruch von 8,33 Tagen ergibt acht Tage und ein Drittel Tag. Der Rechner zeigt den Wert mit zwei Nachkommastellen, damit Sie den Rest mit Ihrem Arbeitgeber in Stunden umrechnen können.' },
      { q: 'Gilt die Zwölftelung auch für den Mehrurlaub aus meinem Vertrag?', a: `Das Bundesurlaubsgesetz regelt nur den gesetzlichen Mindesturlaub. Für Urlaubstage über das Minimum hinaus kann der Arbeits- oder Tarifvertrag eine eigene Regel enthalten, etwa eine anteilige Kürzung auch bei einem Austritt in der zweiten Jahreshälfte. Tragen Sie im Rechner Ihren Vertragsurlaub ein und prüfen Sie dann, ob der Vertrag für den Mehrurlaub etwas anderes sagt.` },
      { q: 'Was passiert mit Urlaub, den ich beim alten Arbeitgeber nicht mehr nehmen konnte?', a: `Er wird ausgezahlt. Kann Urlaub wegen der Beendigung des Arbeitsverhältnisses nicht mehr gewährt werden, ist er abzugelten. Die Höhe richtet sich nach dem Durchschnittsverdienst der letzten Wochen vor dem Ausscheiden. Wie viel das in Euro ist, rechnet die Seite ${H.a('resturlaub', 'Resturlaub')}.` },
    ],
    body: (H) => `
<h2>Die drei Fälle des Teilurlaubs im Bundesurlaubsgesetz</h2>
<p>${H.src('ur_burlg5')} kennt drei Fälle, in denen nur ein Zwölftel des Jahresurlaubs je vollem Monat zusteht. Fall a: Sie fangen so spät an, dass die Wartezeit von ${H.num(U(H).wartezeit_monate)} Monaten im Kalenderjahr nicht mehr erfüllt wird, also bei einem Beginn nach dem 1. Juli. Fall b: Das Arbeitsverhältnis endet, bevor die Wartezeit erfüllt ist. Fall c: Sie scheiden nach erfüllter Wartezeit in der ersten Jahreshälfte aus, spätestens am 30. Juni. Wer in der zweiten Jahreshälfte geht, behält den vollen gesetzlichen Urlaub.</p>
${H.table(['Situation', 'Regel', 'Tage'], [
  ['Beginn am 1. August, läuft weiter', 'Fall a', H.num(a(H).tage, 2)],
  [`Seit ${H.date(H.P.exemple.valeurs.eintritt as string)}, Ende am ${H.date('2027-04-30')}`, 'Fall c', H.num(c(H).tage, 2)],
  ['Ende nach dem 30. Juni, Wartezeit erfüllt', 'voll', H.num(min(H))],
], `Gesetzlicher Mindesturlaub bei ${H.num(H.P.exemple.valeurs.tageWoche as number)} Arbeitstagen pro Woche`, ['l', 'l', 'r'])}
<h2>Wartezeit und Doppelansprüche</h2>
<p>Die Wartezeit nach ${H.src('ur_burlg4')} beginnt mit dem ersten Tag des Arbeitsverhältnisses, auch wenn Sie an diesem Tag noch nicht arbeiten. Sie ist nicht die Probezeit: Auch ohne vereinbarte Probezeit gilt sie. Wechseln Sie mitten im Jahr den Arbeitgeber, verhindert ${H.src('ur_burlg6')}, dass Sie den Urlaub doppelt bekommen. Der neue Arbeitgeber zieht ab, was der alte für dasselbe Jahr schon gewährt oder ausgezahlt hat. Der alte Arbeitgeber muss Ihnen deshalb beim Ausscheiden bescheinigen, wie viel Urlaub Sie im laufenden Jahr erhalten oder abgegolten bekommen haben.</p>
<h2>Was das Gesetz außerdem festlegt</h2>
<p>Urlaub muss im laufenden Kalenderjahr gewährt und genommen werden. Eine Übertragung ins nächste Jahr ist nur aus dringenden betrieblichen oder persönlichen Gründen erlaubt, und dann bis zum 31. März (${H.src('ur_burlg7')}). Wann genau Urlaub verfällt, hängt aber auch davon ab, ob Ihr Arbeitgeber Sie rechtzeitig darauf hingewiesen hat; das rechnet die Seite ${H.a('urlaub-verfaellt', 'Urlaub verfällt')}. Für Minijobs gelten dieselben Regeln, der Anspruch wird nur auf weniger Arbeitstage umgerechnet: siehe ${H.a('urlaubsanspruch-minijob', 'Urlaubsanspruch im Minijob')}.</p>`,
  },
  en: {
    slug: 'federal-holidays-act', nav: 'Holiday when changing jobs', card: 'Partial holiday in the year you start or leave, with the qualifying period and rounding under the Federal Holidays Act.',
    title: 'Federal Holidays Act 2026: partial holiday start or exit',
    description: 'German Federal Holidays Act: how much holiday do you get in the year you change jobs? One twelfth per full month, qualifying period, rounding from half a day.',
    h1: 'Federal Holidays Act: your holiday in the year you change jobs',
    intro: 'If you start or leave during the year, the Federal Holidays Act (Bundesurlaubsgesetz) often gives you only part of the annual holiday. Enter the start and end: the calculator shows the days and the rule behind them.',
    resume: (H) => `The Federal Holidays Act gives every employee at least ${H.num(H.P.basis.urlaub_werktage)} working days of holiday a year, counted on a six-day week; on five working days a week that is ${H.num(min(H))} days. The full entitlement, however, is only earned after a qualifying period of ${H.num(U(H).wartezeit_monate)} months. If you start so late in the year that the qualifying period ends only the following year, you get one twelfth for each full month of employment in your first year. A start on 1 August therefore gives ${H.num(a(H).monate)} twelfths, or ${H.num(a(H).tage, 2)} days. The same applies if the job ends before the qualifying period is over, or in the first half of a year after it is over. If you leave in the second half of the year, you keep the full statutory annual holiday. Fractions of half a day or more are rounded up. Holiday a previous employer already gave you for the same year is set off, and that employer must certify it.`,
    faqs: (H) => [
      { q: 'What counts as a full month for partial holiday?', a: 'Months are counted from your start date, not by calendar month. If you start on 15 March, your first full month ends on 14 April. An incomplete month at the end does not count. Starting on the first of a month is therefore often better than on the second: otherwise a full month, and one twelfth of the annual holiday, is missing at year end.' },
      { q: 'Are fractions below half a day granted too?', a: 'The Act only rounds up fractions of half a day or more. Smaller fractions are not struck out; they remain as hours: an entitlement of 8.33 days gives eight days and a third of a day. The calculator shows two decimals so that you can convert the remainder into hours with your employer.' },
      { q: 'Does the one-twelfth rule also apply to extra days in my contract?', a: 'The Federal Holidays Act only governs the statutory minimum. For days above it, your contract or collective agreement may have its own rule, for example a pro rata cut even when you leave in the second half of the year. Enter your contractual holiday in the calculator and then check whether the contract says something different about the extra days.' },
      { q: 'What happens to holiday I could not take before leaving my old job?', a: `It is paid out. If holiday can no longer be granted because the employment ends, the employer must pay for it instead. The amount follows your average earnings over the last weeks before you leave. The page on ${H.a('resturlaub', 'leftover holiday')} works out the figure in euros.` },
    ],
    body: (H) => `
<h2>The three cases of partial holiday in the Federal Holidays Act</h2>
<p>${H.src('ur_burlg5')} sets out three cases in which only one twelfth of the annual holiday per full month is due. Case a: you start so late that the qualifying period of ${H.num(U(H).wartezeit_monate)} months is not completed within the calendar year, that is, a start after 1 July. Case b: the employment ends before the qualifying period is completed. Case c: you leave after completing it, in the first half of the year, on 30 June at the latest. If you leave in the second half of the year, you keep the full statutory holiday.</p>
${H.table(['Situation', 'Rule', 'Days'], [
  ['Start on 1 August, job continues', 'case a', H.num(a(H).tage, 2)],
  [`Since ${H.date(H.P.exemple.valeurs.eintritt as string)}, ending on ${H.date('2027-04-30')}`, 'case c', H.num(c(H).tage, 2)],
  ['End after 30 June, qualifying period met', 'full', H.num(min(H))],
], `Statutory minimum holiday on ${H.num(H.P.exemple.valeurs.tageWoche as number)} working days a week`, ['l', 'l', 'r'])}
<h2>Qualifying period and double entitlement</h2>
<p>The qualifying period under ${H.src('ur_burlg4')} starts on the first day of the employment, even if you do not work that day. It is not the same as probation: it applies even without agreed probation. If you change employer mid-year, ${H.src('ur_burlg6')} prevents you from receiving the holiday twice. The new employer deducts what the old one already granted or paid for the same year, which is why the old employer must certify, when you leave, how much holiday you took or were paid for in the current year.</p>
<h2>What else the Act lays down</h2>
<p>Holiday must be granted and taken in the current calendar year. Carrying it into the next year is only allowed for urgent operational or personal reasons, and then until 31 March (${H.src('ur_burlg7')}). Exactly when holiday lapses also depends on whether your employer told you about it in time; the page on ${H.a('urlaub-verfaellt', 'holiday that lapses')} works that out. Mini-jobs follow the same rules, only converted to fewer working days: see ${H.a('urlaubsanspruch-minijob', 'holiday in a mini-job')}.</p>`,
  },
});
