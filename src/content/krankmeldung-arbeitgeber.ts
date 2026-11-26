/** Krankmeldung beim Arbeitgeber : Anzeige sofort, Attest ab plus de 3 jours calendaires (EntgFG § 5). Dates : moteur (krankmeldung). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const n = (H: Helpers) => H.P.krank.attest_tage as number;
const ex = (H: Helpers) => H.M.krankmeldung('2026-12-04');
const mo = (H: Helpers) => H.M.krankmeldung('2026-11-30');
export default defineGuide({
  id: 'krankmeldung-arbeitgeber', group: 'krank', order: 21, tool: 'mini', mini: 'krankmeldung',
  related: ['lohnfortzahlung', 'abmahnung', 'fristlose-kuendigung'],
  sources: ['fa_entgfg5', 'fa_entgfg7', 'entgfg3', 'bgb626', 'feiertageBw'],
  de: {
    slug: 'krankmeldung-arbeitgeber', nav: 'Krankmeldung', card: 'Wann Sie sich krankmelden und bis zu welchem Tag die Krankschreibung vorliegen muss.',
    title: 'Krankmeldung beim Arbeitgeber: Fristen für das Attest',
    description: 'Krankmeldung beim Arbeitgeber: ersten Krankheitstag eingeben, sehen, bis wann Sie zum Arzt müssen oder das Attest vorliegen muss, gesetzlich wie privat.',
    h1: 'Krankmeldung beim Arbeitgeber: bis wann muss das Attest da sein?',
    intro: 'Die Krankmeldung beim Arbeitgeber hat zwei Teile: die sofortige Mitteilung und den Nachweis durch den Arzt. Geben Sie den ersten Krankheitstag ein: Der Rechner nennt den Tag, an dem die Krankschreibung spätestens vorliegen oder festgestellt sein muss.',
    resume: (H) => `Nach § 5 EntgFG müssen Sie Ihrem Arbeitgeber unverzüglich mitteilen, dass Sie arbeitsunfähig sind und wie lange voraussichtlich, also am ersten Tag, am besten vor Arbeitsbeginn. Dauert die Arbeitsunfähigkeit länger als ${n(H)} Kalendertage, brauchen Sie eine ärztliche Bescheinigung spätestens am darauffolgenden Arbeitstag. Wer am ${H.date('2026-12-04')} krank wird, einem Freitag, braucht sie also bis zum ${H.date(ex(H).attestBis)}. Gesetzlich Versicherte geben keinen gelben Schein mehr ab: Sie lassen die Arbeitsunfähigkeit bis zu diesem Tag vom Arzt feststellen, die Praxis meldet sie der Krankenkasse, und der Arbeitgeber ruft sie dort ab. Privat Versicherte, Minijobber im Privathaushalt und Patienten eines Arztes ohne Kassenzulassung legen die Bescheinigung weiter selbst vor. Der Arbeitgeber darf das Attest schon früher verlangen, auch ab dem ersten Tag. Dauert die Krankheit länger als bescheinigt, brauchen Sie eine neue Bescheinigung. Wer die Pflichten verletzt, riskiert, dass der Arbeitgeber die Zahlung zurückhält, solange der Nachweis fehlt.`,
    faqs: (H) => [
      { q: 'Wie melde ich mich richtig krank, per Telefon oder per E-Mail?', a: 'Das Gesetz schreibt keine Form vor, nur, dass die Meldung unverzüglich beim Arbeitgeber ankommt, mit der voraussichtlichen Dauer. Ein Anruf bei der zuständigen Person vor Arbeitsbeginn ist am sichersten. Schreiben Sie eine E-Mail oder Nachricht, achten Sie darauf, dass jemand sie rechtzeitig liest. Viele Betriebe regeln den Weg im Arbeitsvertrag oder in einer Betriebsvereinbarung.' },
      { q: 'Muss ich meinem Arbeitgeber sagen, welche Krankheit ich habe?', a: 'Nein. Mitteilen müssen Sie nur, dass Sie arbeitsunfähig sind und wie lange voraussichtlich. § 5 EntgFG verlangt eine Bescheinigung über die Arbeitsunfähigkeit und ihre voraussichtliche Dauer, von einer Diagnose ist dort nicht die Rede. Was Ihnen fehlt, ist also nicht Teil der Krankmeldung. Melden Sie also nur, dass und wie lange Sie fehlen, und schicken Sie keine Befunde mit.' },
      { q: 'Darf mein Arbeitgeber schon am ersten Tag ein Attest verlangen?', a: `Ja. § 5 EntgFG erlaubt ihm ausdrücklich, die Bescheinigung früher zu verlangen als nach ${n(H)} Kalendertagen, auch ab dem ersten Krankheitstag. Das kann für einzelne Beschäftigte gelten oder im Arbeitsvertrag stehen. Im Rechner stellen Sie das unter den weiteren Angaben ein: Dann müssen Sie noch am ersten Tag zum Arzt.` },
      { q: 'Was passiert, wenn die Krankschreibung zu spät kommt?', a: 'Solange die Bescheinigung fehlt, darf der Arbeitgeber die Lohnfortzahlung nach § 7 EntgFG verweigern, außer Sie trifft keine Schuld an der Verspätung. Das Recht gilt nur, solange der Nachweis fehlt: Kommt er, ist das Gehalt für die Krankheitstage zu zahlen. Wiederholte Verspätungen können zu einer Abmahnung führen und bei weiteren Verstößen zu einer Kündigung. Melden Sie sich deshalb lieber einmal zu früh als einmal zu spät.' },
    ],
    body: (H) => `
<h2>So rechnet der Rechner den Termin für die Krankmeldung beim Arbeitgeber</h2>
<p>Der erste Krankheitstag zählt als Tag eins. Dauert die Arbeitsunfähigkeit länger als ${n(H)} Kalendertage, muss die Bescheinigung am folgenden Arbeitstag vorliegen (${H.src('fa_entgfg5')}). Der Rechner nimmt dafür den Tag nach dem dritten Kalendertag und schiebt ihn auf den nächsten Arbeitstag, wenn er auf ein Wochenende oder einen bundesweiten Feiertag fällt (${H.src('feiertageBw', 'Übersicht der Feiertage')}).</p>
${H.table(['Erster Krankheitstag', 'Attest spätestens'], [
  [H.date('2026-11-30') + ' (Montag)', H.date(mo(H).attestBis)],
  [H.date('2026-12-04') + ' (Freitag)', H.date(ex(H).attestBis)],
  [H.date('2026-12-23') + ' (Mittwoch)', H.date(H.M.krankmeldung('2026-12-23').attestBis)],
], 'Arbeitstage Montag bis Freitag, bundesweite Feiertage', ['l', 'r'])}
<p>Arbeiten Sie auch samstags oder gilt in Ihrem Land ein zusätzlicher Feiertag, kann Ihr Stichtag abweichen. Der Rechner nennt dann eher einen zu frühen als einen zu späten Tag.</p>
<h2>Elektronische Krankschreibung: was sich für gesetzlich Versicherte ändert</h2>
<p>Für Mitglieder einer gesetzlichen Krankenkasse gelten die Vorlagepflichten nicht mehr. Stattdessen müssen sie die Arbeitsunfähigkeit zu denselben Zeitpunkten ärztlich feststellen lassen und sich eine Bescheinigung aushändigen lassen. Die Daten gehen von der Praxis an die Krankenkasse, der Arbeitgeber ruft sie dort ab. Ihre Pflicht, sich sofort beim Arbeitgeber zu melden, bleibt.</p>
<p>Zwei Gruppen sind ausgenommen und legen die Bescheinigung weiter selbst vor: geringfügig Beschäftigte in Privathaushalten und alle, deren Arbeitsunfähigkeit ein Arzt feststellt, der nicht an der vertragsärztlichen Versorgung teilnimmt, etwa ein reiner Privatarzt. Privat Versicherte reichen die Bescheinigung ohnehin selbst ein.</p>
<h2>Krankmeldung und Lohnfortzahlung</h2>
<p>Die Meldung ist Voraussetzung dafür, dass der Arbeitgeber das Gehalt weiterzahlt (${H.src('entgfg3')}). Wie lange das geht, zeigt der Rechner zur ${H.a('lohnfortzahlung', 'Lohnfortzahlung')}. Wer sich wiederholt nicht oder zu spät meldet, riskiert eine ${H.a('abmahnung', 'Abmahnung')}; ob ein Verstoß sogar eine ${H.a('fristlose-kuendigung', 'fristlose Kündigung')} trägt, hängt nach ${H.src('bgb626')} von allen Umständen des Einzelfalls ab. Solange die Bescheinigung fehlt, kann der Arbeitgeber die Zahlung verweigern (${H.src('fa_entgfg7')}).</p>`,
  },
  en: {
    slug: 'sick-note-employer', nav: 'Sick note', card: 'When to call in sick and by which day your sick note must be with your employer.',
    title: 'Sick note for your employer in Germany: the deadlines',
    description: 'Sick note for your employer in Germany: enter your first day off sick and see when to visit a doctor or hand in the note, with statutory or private insurance.',
    h1: 'Sick note for your employer in Germany: when is it due?',
    intro: 'A sick note for your employer in Germany has two parts: telling the employer at once and proof from a doctor. Enter your first day off sick: the calculator shows the day by which your sick note must be issued or handed in.',
    resume: (H) => `Under § 5 of the Continued Remuneration Act (EntgFG) you must tell your employer without delay that you are unfit for work and how long it is likely to last, so on the first day, ideally before work starts. If you are off for more than ${n(H)} calendar days, you need a doctor’s certificate by the following working day at the latest. If you fall ill on ${H.date('2026-12-04')}, a Friday, it is due by ${H.date(ex(H).attestBis)}. Members of statutory health insurance no longer hand in a paper note: they have a doctor certify the incapacity by that day, the practice reports it to the insurer, and the employer retrieves it there. Private patients, mini-jobbers in private households and patients of a doctor outside the statutory scheme still hand in the certificate themselves. The employer may ask for it earlier, even from the first day. If you stay ill longer than certified, you need a new certificate. Breaching these duties lets the employer withhold pay for as long as the proof is missing.`,
    faqs: (H) => [
      { q: 'How should I call in sick, by phone or by e-mail?', a: 'The law prescribes no form, only that the message reaches your employer without delay, with the likely duration. A call to the right person before work starts is the safest. If you send an e-mail or message, make sure someone reads it in time. Many firms set out the channel in the contract or a works agreement.' },
      { q: 'Do I have to tell my employer what illness I have?', a: 'No. You only have to report that you are unfit for work and for how long it is expected to last. § 5 EntgFG requires a certificate of the incapacity and its likely duration; it says nothing about a diagnosis. What is wrong with you is therefore not part of reporting sick. So report only that you are off and for how long, and do not send medical findings.' },
      { q: 'Can my employer demand a sick note on the first day?', a: `Yes. § 5 EntgFG expressly allows the employer to ask for the certificate earlier than after ${n(H)} calendar days, even from the first day of illness. This can apply to individual staff or be written into the contract. In the calculator you set this under the further details: you then need to see a doctor on day one.` },
      { q: 'What happens if the sick note comes late?', a: 'As long as the certificate is missing, § 7 EntgFG lets the employer refuse sick pay, unless the delay is not your fault. The right lasts only while the proof is missing: once it arrives, the sick days must be paid. Repeated delays can lead to a formal warning and, after further breaches, to dismissal. So it is better to report once too early than once too late.' },
    ],
    body: (H) => `
<h2>How the calculator dates your sick note for the employer</h2>
<p>Your first day of illness is day one. If the incapacity lasts more than ${n(H)} calendar days, the certificate must be there on the following working day (${H.src('fa_entgfg5')}). The calculator takes the day after the third calendar day and moves it to the next working day if it falls on a weekend or a nationwide public holiday (${H.src('feiertageBw', 'list of public holidays')}).</p>
${H.table(['First day off sick', 'Note due by'], [
  [H.date('2026-11-30') + ' (Monday)', H.date(mo(H).attestBis)],
  [H.date('2026-12-04') + ' (Friday)', H.date(ex(H).attestBis)],
  [H.date('2026-12-23') + ' (Wednesday)', H.date(H.M.krankmeldung('2026-12-23').attestBis)],
], 'Working days Monday to Friday, nationwide public holidays', ['l', 'r'])}
<p>If you also work on Saturdays or your state has an extra holiday, your date may differ. The calculator then gives a day that is too early rather than too late.</p>
<h2>Electronic sick notes: what changes for statutory members</h2>
<p>For members of a statutory health insurer the duty to hand in the certificate no longer applies. Instead they must have a doctor establish the incapacity at the same points in time and obtain a copy of the certificate. The data goes from the practice to the insurer, and the employer retrieves it there. Your duty to tell the employer at once remains.</p>
<p>Two groups are excluded and still hand in the certificate themselves: people in marginal employment in private households, and anyone whose incapacity is certified by a doctor who is not part of statutory outpatient care, such as a purely private doctor. Private patients hand in their certificate themselves anyway.</p>
<h2>Sick notes and sick pay</h2>
<p>Reporting is a condition for your employer continuing to pay you (${H.src('entgfg3')}). How long that lasts is shown by the ${H.a('lohnfortzahlung', 'sick pay')} calculator. Failing to report, or reporting late, again and again risks a ${H.a('abmahnung', 'formal warning')}; whether a breach can even support a ${H.a('fristlose-kuendigung', 'summary dismissal')} depends, under ${H.src('bgb626')}, on all the circumstances of the case. While the certificate is missing, the employer may refuse to pay (${H.src('fa_entgfg7')}).</p>`,
  },
});
