/** Lohnfortzahlung im Krankheitsfall : six semaines, Wartezeit, même maladie (EntgFG §§ 3, 4). Dates : moteur (lohnfortzahlung). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const B = (H: Helpers) => H.P.basis;
const ex = (H: Helpers) => H.M.lohnfortzahlung(H.P.exemple.valeurs.eintritt as string, '2026-12-01');
const neu = (H: Helpers) => H.M.lohnfortzahlung('2026-11-02', '2026-11-16');
export default defineGuide({
  id: 'lohnfortzahlung', group: 'krank', order: 20, tool: 'mini', mini: 'lohnfortzahlung',
  related: ['krankmeldung-arbeitgeber', 'elternzeit-beantragen', 'kuendigungsschutzgesetz'],
  sources: ['entgfg3', 'fa_entgfg4', 'fa_entgfg5', 'fa_bag476', 'sgb5_44', 'bgb187', 'bgb188'],
  de: {
    slug: 'lohnfortzahlung', nav: 'Lohnfortzahlung', card: 'Bis zu welchem Tag der Arbeitgeber zahlt, mit Wartezeit und Wiederholungserkrankung.',
    title: 'Lohnfortzahlung im Krankheitsfall: Ende der 6 Wochen',
    description: 'Lohnfortzahlung im Krankheitsfall: ersten Krankheitstag eingeben, sehen, bis wann der Arbeitgeber zahlt, mit Wartezeit und Anrechnung bei derselben Krankheit.',
    h1: 'Lohnfortzahlung im Krankheitsfall: bis wann zahlt der Arbeitgeber?',
    intro: 'Die Lohnfortzahlung im Krankheitsfall dauert bis zu sechs Wochen. Geben Sie den ersten Krankheitstag ein: Der Rechner nennt den letzten bezahlten Tag, berücksichtigt die Wartezeit am Anfang des Jobs und rechnet frühere Krankschreibungen wegen derselben Krankheit an.',
    resume: (H) => `Werden Sie ohne eigenes Verschulden krank, zahlt der Arbeitgeber nach § 3 EntgFG Ihr Gehalt bis zu ${B(H).lfz_wochen} Wochen weiter. Gezählt werden Kalendertage, Wochenenden eingeschlossen. Den Anspruch gibt es erst nach ${B(H).lfz_wartezeit_wochen} Wochen ununterbrochener Beschäftigung. Wer in dieser Wartezeit krank wird und es danach bleibt, bekommt ab ihrem Ende volle ${B(H).lfz_wochen} Wochen. Davor zahlt bei gesetzlich Versicherten mit Anspruch auf Krankengeld die Krankenkasse; nicht jeder hat diesen Anspruch, fragen Sie Ihre Krankenkasse. Kehrt dieselbe Krankheit zurück, werden die schon bezahlten Tage angerechnet, außer Sie waren vorher mindestens ${H.P.lfz.neu_monate} Monate deswegen nicht krank oder seit Beginn der ersten Krankschreibung sind ${H.P.lfz.rahmen_monate} Monate vergangen. Weitergezahlt wird das Entgelt für Ihre regelmäßige Arbeitszeit, Überstundenvergütung zählt nicht dazu. Der Rechner nimmt an, dass Sie die ganze Zeit krankgeschrieben bleiben; sind Sie früher wieder gesund, endet die Zahlung früher.`,
    exemple: (H) => ({ titre: `Beschäftigt seit ${H.date(H.P.exemple.valeurs.eintritt as string)}, krank ab ${H.date('2026-12-01')}`, html: `Im Beispiel, beschäftigt seit ${H.date(H.P.exemple.valeurs.eintritt as string)} und krank ab ${H.date('2026-12-01')}, endet die Lohnfortzahlung am ${H.date(ex(H).bis!)}; ab dem ${H.date(ex(H).krankengeldAb)} zahlt die Krankenkasse Krankengeld.` }),
    faqs: (H) => [
      { q: 'Zählen Wochenenden und Feiertage zu den sechs Wochen?', a: `Ja. Die ${B(H).lfz_wochen} Wochen sind Kalenderwochen, also ${7 * B(H).lfz_wochen} Kalendertage am Stück, egal an wie vielen Tagen Sie sonst arbeiten. Auch Teilzeitkräfte und Minijobber bekommen deshalb nicht mehr Tage, sondern dieselbe Zeitspanne. Bezahlt wird für jeden Tag das, was Sie an diesem Tag regulär verdient hätten.` },
      { q: 'Was gilt, wenn ich im ersten Monat im neuen Job krank werde?', a: `In den ersten ${B(H).lfz_wartezeit_wochen} Wochen des Arbeitsverhältnisses zahlt der Arbeitgeber nichts; gesetzlich Versicherte mit Anspruch auf Krankengeld bekommen es dann von der Kasse; nicht jeder hat diesen Anspruch, fragen Sie Ihre Krankenkasse. Dauert die Krankheit über die Wartezeit hinaus, entsteht der Anspruch mit ihrem Ende, und zwar für volle ${B(H).lfz_wochen} Wochen: Tage in der Wartezeit werden nicht abgezogen, so das Bundesarbeitsgericht.` },
      { q: 'Bekomme ich bei einer neuen Krankheit wieder sechs Wochen?', a: 'Das Gesetz begrenzt die Anrechnung ausdrücklich auf dieselbe Krankheit: Nur wer wegen derselben Krankheit erneut arbeitsunfähig wird, muss sich frühere Tage abziehen lassen. Eine andere Krankheit, die nach dem Ende der ersten Krankschreibung beginnt, löst deshalb einen eigenen Anspruch aus. Überschneiden sich zwei Krankheiten, fragen Sie besser nach, denn dann ist die Rechnung schwieriger.' },
      { q: 'Wird mein Gehalt bei Krankheit in voller Höhe weitergezahlt?', a: 'Ja, für Ihre regelmäßige Arbeitszeit. Nicht dazu gehören die Vergütung für Überstunden und Aufwendungsersatz wie Fahrtkosten, die bei Krankheit gar nicht anfallen. Bei Akkord- oder Leistungslohn zählt der Durchschnitt, den Sie in der regelmäßigen Arbeitszeit erzielen können. Steuern und Sozialabgaben gehen davon ab wie in jedem anderen Monat.' },
    ],
    body: (H) => `
<h2>So rechnet der Rechner die Lohnfortzahlung im Krankheitsfall</h2>
<p>Der erste Tag zählt, an dem Sie ganz nicht arbeiten konnten. Von dort laufen ${B(H).lfz_wochen} Wochen, das sind ${7 * B(H).lfz_wochen} Kalendertage (${H.src('entgfg3')}). Der Rechner nimmt an, dass Sie die ganze Zeit krankgeschrieben bleiben. Sind Sie früher wieder gesund, endet die Zahlung natürlich früher, und die nicht verbrauchten Tage können bei einer Rückkehr derselben Krankheit noch zählen.</p>
<h2>Die Wartezeit von vier Wochen</h2>
<p>Der Anspruch entsteht erst nach ${B(H).lfz_wartezeit_wochen} Wochen ununterbrochenen Arbeitsverhältnisses. Wer in dieser Zeit krank wird und darüber hinaus krank bleibt, bekommt ab dem Ende der Wartezeit volle ${B(H).lfz_wochen} Wochen; Krankheitstage in der Wartezeit werden nicht angerechnet (${H.src('fa_bag476')}). Beispiel: Beginn am ${H.date('2026-11-02')}, krank ab ${H.date('2026-11-16')}. Der Arbeitgeber zahlt ab dem ${H.date(neu(H).wartezeitAb)} bis zum ${H.date(neu(H).bis!)}. Davor zahlt bei gesetzlich Versicherten mit Anspruch auf Krankengeld die Krankenkasse (${H.src('sgb5_44')}).</p>
<h2>Dieselbe Krankheit kommt zurück</h2>
<p>Werden Sie wegen derselben Krankheit erneut arbeitsunfähig, zählen die schon bezahlten Tage mit. Volle ${B(H).lfz_wochen} Wochen gibt es nur wieder, wenn eine von zwei Bedingungen erfüllt ist:</p>
${H.table(['Bedingung', 'Wirkung'], [
  [`Vorher mindestens ${H.P.lfz.neu_monate} Monate nicht wegen dieser Krankheit arbeitsunfähig`, `neuer Anspruch über ${B(H).lfz_wochen} Wochen`],
  [`${H.P.lfz.rahmen_monate} Monate seit Beginn der ersten Arbeitsunfähigkeit wegen dieser Krankheit vergangen`, `neuer Anspruch über ${B(H).lfz_wochen} Wochen`],
  ['keine der beiden', 'nur die restlichen Tage'],
], '§ 3 Abs. 1 Satz 2 EntgFG', ['l', 'l'])}
<p>Ob zwei Krankschreibungen dieselbe Krankheit betreffen, kann Ihnen im Zweifel Ihr Arzt sagen. Ist alles aufgebraucht, zahlt die Krankenkasse Krankengeld.</p>
<h2>Was weitergezahlt wird</h2>
<p>Fortgezahlt wird das Entgelt, das Ihnen bei Ihrer regelmäßigen Arbeitszeit zusteht (${H.src('fa_entgfg4')}). Überstundenvergütung zählt nicht dazu, ebenso wenig Ersatz für Kosten, die bei Krankheit nicht entstehen. Die Zahlung hängt davon ab, dass Sie die Krankheit rechtzeitig melden und nachweisen; die Fristen dafür zeigt der Rechner zur ${H.a('krankmeldung-arbeitgeber', 'Krankmeldung beim Arbeitgeber')}. Eine Kündigung aus Anlass der Krankheit beendet die Lohnfortzahlung nicht vorzeitig; das gilt nach dem Bundesarbeitsgericht sogar in der Wartezeit.</p>`,
  },
  en: {
    slug: 'sick-pay', nav: 'Sick pay', card: 'The day your employer stops paying, with the waiting period and repeat illness.',
    title: 'Sick pay in Germany: when the six weeks of full pay end',
    description: 'Sick pay in Germany: enter your first day off sick and see until when your employer pays, with the four-week waiting period and repeat absence for one illness.',
    h1: 'Sick pay in Germany: until when does your employer pay?',
    intro: 'Sick pay from your employer in Germany lasts up to six weeks. Enter the first day you were off sick: the calculator shows the last paid day, allows for the waiting period at the start of a job and deducts earlier sick leave for the same illness.',
    resume: (H) => `If you fall ill through no fault of your own, § 3 of the Continued Remuneration Act (EntgFG) makes your employer keep paying you for up to ${B(H).lfz_wochen} weeks. Calendar days count, weekends included. The right only starts after ${B(H).lfz_wartezeit_wochen} weeks of uninterrupted employment. If you fall ill during that waiting period and stay ill, you get a full ${B(H).lfz_wochen} weeks from its end. If the same illness returns, days already paid are deducted, unless you were not off with it for at least ${H.P.lfz.neu_monate} months beforehand or ${H.P.lfz.rahmen_monate} months have passed since the first sick leave began. You keep the pay for your regular working hours; overtime pay is not included. The calculator assumes you stay off sick throughout; if you recover sooner, the payment ends sooner.`,
    exemple: (H) => ({ titre: `Employed since ${H.date(H.P.exemple.valeurs.eintritt as string)}, ill from ${H.date('2026-12-01')}`, html: `In the example, employed since ${H.date(H.P.exemple.valeurs.eintritt as string)} and ill from ${H.date('2026-12-01')}, sick pay ends on ${H.date(ex(H).bis!)}; from ${H.date(ex(H).krankengeldAb)} the health insurer pays sickness benefit.` }),
    faqs: (H) => [
      { q: 'Do weekends and public holidays count towards the six weeks?', a: `Yes. The ${B(H).lfz_wochen} weeks are calendar weeks, so ${7 * B(H).lfz_wochen} calendar days in a row, however many days you normally work. Part-timers and mini-jobbers therefore get the same span of time, not more days. For each day you receive what you would normally have earned on that day.` },
      { q: 'What if I fall ill in my first month in a new job?', a: `In the first ${B(H).lfz_wartezeit_wochen} weeks of employment the employer pays nothing; statutory members entitled to sickness benefit get it from their insurer instead; not everyone has that entitlement, so ask your insurer. If the illness continues past the waiting period, the right arises when it ends, for a full ${B(H).lfz_wochen} weeks: days in the waiting period are not deducted, according to the Federal Labour Court.` },
      { q: 'Do I get six weeks again for a different illness?', a: 'The law limits the deduction expressly to the same illness: only if the same illness makes you unfit for work again are earlier days deducted. A different illness that begins after the first sick leave has ended therefore gives a separate right. If two illnesses overlap, ask for advice, because the calculation is then harder.' },
      { q: 'Is my salary paid in full while I am off sick?', a: 'Yes, for your regular working hours. Overtime pay is not included, nor are reimbursed costs such as travel expenses that do not arise while you are ill. For piece-rate or performance pay, the average you can earn in your regular hours counts.' },
    ],
    body: (H) => `
<h2>How the calculator works out sick pay in Germany</h2>
<p>It starts on the first day you could not work at all. From there ${B(H).lfz_wochen} weeks run, that is ${7 * B(H).lfz_wochen} calendar days (${H.src('entgfg3')}). The calculator assumes you remain signed off throughout. If you recover sooner, payment of course ends sooner, and the unused days may still count if the same illness returns.</p>
<h2>The four-week waiting period</h2>
<p>The right only arises after ${B(H).lfz_wartezeit_wochen} weeks of uninterrupted employment. If you fall ill within that time and stay ill beyond it, you get a full ${B(H).lfz_wochen} weeks from the end of the waiting period; sick days inside it are not deducted (${H.src('fa_bag476')}). Example: start on ${H.date('2026-11-02')}, ill from ${H.date('2026-11-16')}. The employer pays from ${H.date(neu(H).wartezeitAb)} to ${H.date(neu(H).bis!)}. Before that, the health insurer pays statutory members who are entitled to sickness benefit (${H.src('sgb5_44')}).</p>
<h2>When the same illness comes back</h2>
<p>If the same illness makes you unfit for work again, the days already paid count. A full ${B(H).lfz_wochen} weeks is available again only if one of two conditions is met:</p>
${H.table(['Condition', 'Effect'], [
  [`Not unfit for work with this illness for at least ${H.P.lfz.neu_monate} months before`, `new right to ${B(H).lfz_wochen} weeks`],
  [`${H.P.lfz.rahmen_monate} months since the first sick leave for this illness began`, `new right to ${B(H).lfz_wochen} weeks`],
  ['neither', 'only the remaining days'],
], '§ 3(1) sentence 2 EntgFG', ['l', 'l'])}
<p>If in doubt, your doctor can tell you whether two sick notes concern the same illness. Once everything is used up, the health insurer pays sickness benefit.</p>
<h2>What you are paid</h2>
<p>You receive the pay due for your regular working hours (${H.src('fa_entgfg4')}). Overtime pay is not included, nor is reimbursement of costs that do not arise while you are ill. Payment depends on reporting and proving the illness in time; the deadlines are in the calculator for the ${H.a('krankmeldung-arbeitgeber', 'sick note to your employer')}. A dismissal prompted by the illness does not end sick pay early; according to the Federal Labour Court this holds even within the waiting period.</p>`,
  },
});
