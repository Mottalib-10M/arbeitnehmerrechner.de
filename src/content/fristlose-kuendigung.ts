/** Fristlose Kündigung : 2 semaines à compter de la connaissance des faits (§ 626 Abs. 2 BGB), Klagefrist en second. Dates : moteur (fristlos). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const w = (H: Helpers) => H.P.frist.fristlos_wochen as number;
const ex = (H: Helpers) => H.M.fristlos('2026-11-20', '2026-12-01');
const spaet = (H: Helpers) => H.M.fristlos('2026-11-20', '2026-12-07');
export default defineGuide({
  id: 'fristlose-kuendigung', group: 'kuendigung', order: 23, tool: 'mini', mini: 'fristlos',
  related: ['kuendigungsschutzklage', 'abmahnung', 'kuendigungsschutzgesetz', 'krankmeldung-arbeitgeber'],
  sources: ['bgb626', 'bgb623', 'kschg4', 'bgb187', 'bgb188', 'bgb193', 'sgb3_159'],
  de: {
    slug: 'fristlose-kuendigung', nav: 'Fristlose Kündigung', card: 'Kam die Kündigung innerhalb von zwei Wochen nach Kenntnis? Mit dem letzten Tag für die Klage.',
    title: 'Fristlose Kündigung: Zweiwochenfrist prüfen und klagen',
    description: 'Fristlose Kündigung: Tag der Kenntnis und Zugang eingeben, sehen, ob die Zweiwochenfrist nach § 626 BGB eingehalten ist und bis wann Sie Klage erheben können.',
    h1: 'Fristlose Kündigung: kam sie innerhalb der zwei Wochen?',
    intro: 'Eine fristlose Kündigung muss innerhalb von zwei Wochen erklärt werden, nachdem der Arbeitgeber vom Grund erfahren hat. Geben Sie beide Daten ein: Der Rechner zeigt, ob die Frist eingehalten ist, und nennt den letzten Tag für Ihre Klage.',
    resume: (H) => `Nach § 626 BGB kann jede Seite das Arbeitsverhältnis aus wichtigem Grund ohne Kündigungsfrist beenden, wenn ihr die Fortsetzung bis zum Ablauf der ordentlichen Frist unter Abwägung aller Umstände nicht zuzumuten ist. Dafür hat sie nur ${w(H)} Wochen Zeit, gerechnet ab dem Tag, an dem der Kündigungsberechtigte die maßgebenden Tatsachen erfährt. Kommt sie später, ist sie als fristlose Kündigung unwirksam, selbst wenn der Grund an sich ausgereicht hätte. Die Kündigung braucht Schriftform mit eigenhändiger Unterschrift; eine E-Mail genügt nicht. Auf Ihr Verlangen muss der Arbeitgeber den Grund unverzüglich schriftlich mitteilen. Wehren können Sie sich nur mit einer Klage beim Arbeitsgericht innerhalb von ${H.P.frist.klage_wochen} Wochen nach Zugang. Die Klagefrist beginnt mit dem Zugang, nicht mit der Kenntnis des Arbeitgebers. Entscheidend ist, wann die Kündigung zugeht, nicht wann sie geschrieben wurde.`,
    exemple: (H) => ({ titre: `Arbeitgeber erfuhr am ${H.date('2026-11-20')} vom Vorfall`, html: `Erfuhr der Arbeitgeber am ${H.date('2026-11-20')} vom Vorfall, musste die Kündigung bis zum ${H.date(ex(H).ende)} bei Ihnen eingehen. Klagen konnten Sie dann bis zum ${H.date(ex(H).klage.ende)}.` }),
    faqs: (H) => [
      { q: 'Ab wann läuft die Zweiwochenfrist bei einer fristlosen Kündigung?', a: 'Ab dem Tag, an dem die Person, die kündigen darf, die für die Kündigung maßgebenden Tatsachen kennt. Das ist nicht unbedingt der Tag des Vorfalls: Erfährt der Arbeitgeber erst später davon, beginnt die Frist erst dann. Der Rechner fragt deshalb nach diesem Tag und nicht nach dem Datum des Vorfalls. Kennen Sie ihn nicht, probieren Sie mehrere mögliche Daten aus und sehen Sie, ab wann es knapp wird.' },
      { q: 'Kann ich als Arbeitnehmer auch fristlos kündigen?', a: `Ja. § 626 BGB gilt für beide Seiten. Auch Sie brauchen einen wichtigen Grund, und auch für Sie gilt die Frist von ${w(H)} Wochen ab Kenntnis. Ihre Kündigung braucht ebenfalls Schriftform. Vorsicht beim Arbeitslosengeld: Wer selbst kündigt, riskiert eine Sperrzeit, wenn kein wichtiger Grund im Sinne des Sozialrechts vorliegt.` },
      { q: 'Muss in der fristlosen Kündigung der Grund stehen?', a: 'Nein, die Wirksamkeit hängt nicht davon ab, dass der Grund im Schreiben steht. Sie können aber verlangen, dass der Arbeitgeber Ihnen den Kündigungsgrund unverzüglich schriftlich mitteilt. Tun Sie das, am besten ebenfalls schriftlich: So wissen Sie früh, worauf sich der Arbeitgeber stützt, und können die Erfolgsaussichten einer Klage besser einschätzen.' },
      { q: 'Was passiert, wenn ich gegen die fristlose Kündigung nicht klage?', a: `Dann wird sie nach Ablauf von ${H.P.frist.klage_wochen} Wochen wirksam, auch wenn die Zweiwochenfrist verpasst war oder kein wichtiger Grund vorlag. Das Gericht prüft beides nur auf Ihre Klage hin. Die Frist für die Klage beginnt mit dem Zugang der Kündigung, nicht mit dem Tag, an dem der Arbeitgeber vom Grund erfuhr.` },
    ],
    body: (H) => `
<h2>So prüft der Rechner die fristlose Kündigung</h2>
<p>Die Frist beginnt mit der Kenntnis des Kündigungsberechtigten; dieser Tag zählt nicht mit (${H.src('bgb187')}). Sie endet ${w(H)} Wochen später am gleichen Wochentag (${H.src('bgb188')}). Bis dahin muss die Kündigung zugegangen sein, also im Briefkasten liegen oder übergeben sein; das Datum auf dem Brief zählt nicht (${H.src('bgb626')}).</p>
${H.table(['', 'Rechtzeitig', 'Zu spät'], [
  ['Kenntnis des Arbeitgebers', H.date('2026-11-20'), H.date('2026-11-20')],
  ['Zweiwochenfrist endet', H.date(ex(H).ende), H.date(spaet(H).ende)],
  ['Kündigung erhalten', H.date('2026-12-01'), H.date('2026-12-07')],
  ['Klage bis', H.date(ex(H).klage.ende), H.date(spaet(H).klage.ende)],
], 'Beispiel mit zwei Zugangsdaten', ['l', 'r', 'r'])}
<p>Fällt das Fristende auf einen Samstag, Sonntag oder Feiertag, nennt der Rechner trotzdem diesen Tag. ${H.src('bgb193')} verschiebt Fristen für Willenserklärungen auf den nächsten Werktag; ob das für die Zweiwochenfrist gilt, sagt § 626 BGB nicht ausdrücklich, deshalb nimmt der Rechner den früheren Tag. Kam die Kündigung erst am nächsten Werktag nach einem solchen Fristende, meldet er einen Grenzfall und nicht „zu spät“.</p>
<h2>Der wichtige Grund: was das Gericht abwägt</h2>
<p>Eine fristlose Kündigung setzt Tatsachen voraus, die es der kündigenden Seite unzumutbar machen, das Arbeitsverhältnis bis zum Ende der ordentlichen Kündigungsfrist fortzusetzen. Das Gericht wägt alle Umstände des Einzelfalls und die Interessen beider Seiten ab. Einen Katalog von Gründen enthält das Gesetz nicht. Welche Rolle eine vorherige ${H.a('abmahnung', 'Abmahnung')} spielt, erklärt die eigene Seite dazu. Auch eine verspätete ${H.a('krankmeldung-arbeitgeber', 'Krankmeldung')} wird an diesem Maßstab gemessen.</p>
<h2>Form, Klage und Arbeitslosengeld</h2>
<p>Jede Kündigung eines Arbeitsverhältnisses braucht die Schriftform; die elektronische Form ist ausgeschlossen (${H.src('bgb623')}). Eine Kündigung per E-Mail, SMS oder Messenger beendet das Arbeitsverhältnis deshalb nicht. Gegen eine schriftliche fristlose Kündigung klagen Sie innerhalb von ${H.P.frist.klage_wochen} Wochen nach Zugang beim Arbeitsgericht (${H.src('kschg4')}); die Fristberechnung mit Wochenenden und Feiertagen und die Kosten zeigt die Seite zur ${H.a('kuendigungsschutzklage', 'Kündigungsschutzklage')}. Für das Arbeitslosengeld gilt: Eine Sperrzeit wegen Arbeitsaufgabe dauert bis zu ${H.P.sperrzeit.arbeitsaufgabe_wochen} Wochen (${H.src('sgb3_159')}).</p>`,
  },
  en: {
    slug: 'summary-dismissal', nav: 'Summary dismissal', card: 'Did the notice arrive within two weeks of the employer learning the facts? With your claim deadline.',
    title: 'Summary dismissal in Germany: check the two-week limit',
    description: 'Summary dismissal in Germany: enter when the employer knew and when you got notice to see if the two-week limit of § 626 BGB was met and your claim deadline.',
    h1: 'Summary dismissal in Germany: was it within two weeks?',
    intro: 'A summary dismissal (fristlose Kündigung) in Germany must be given within two weeks of the employer learning the reason. Enter both dates: the calculator shows whether the limit was met and the last day for your claim.',
    resume: (H) => `Under § 626 of the Civil Code (BGB) either side may end the employment for good cause without notice, if continuing until the ordinary notice period ends cannot reasonably be expected, weighing all the circumstances. It has only ${w(H)} weeks to do so, counted from the day the person entitled to dismiss learns the relevant facts. If it arrives later, it is invalid as a summary dismissal, even if the reason itself would have been enough. Notice must be in writing with a handwritten signature; an e-mail is not enough. If you ask, the employer must give you the reason in writing without delay. You can only challenge it with a claim at the labour court within ${H.P.frist.klage_wochen} weeks of receipt. The claim period starts on receipt, not when the employer gained knowledge.`,
    exemple: (H) => ({ titre: `Employer learned of the incident on ${H.date('2026-11-20')}`, html: `If the employer learned of the incident on ${H.date('2026-11-20')}, the notice had to reach you by ${H.date(ex(H).ende)}. The claim could then be filed by ${H.date(ex(H).klage.ende)}.` }),
    faqs: (H) => [
      { q: 'When does the two-week limit for a summary dismissal start?', a: 'On the day the person entitled to dismiss knows the facts the dismissal relies on. That is not necessarily the day of the incident: if the employer only finds out later, the period only starts then. That is why the calculator asks for this day rather than the date of the incident. If you do not know it, try several possible dates and see where it gets tight.' },
      { q: 'Can I as an employee also resign without notice?', a: `Yes. § 626 BGB applies to both sides. You too need good cause, and the ${w(H)}-week limit from knowledge applies to you as well. Your notice must also be in writing. Be careful with unemployment benefit: resigning yourself risks a benefit ban unless there is good cause in the sense of social security law.` },
      { q: 'Does a summary dismissal letter have to state the reason?', a: 'No, validity does not depend on the reason being in the letter. But you can require the employer to give you the reason in writing without delay. Do so, preferably in writing too: you then know early what the employer relies on and can better judge your chances in a claim.' },
      { q: 'What happens if I do not challenge a summary dismissal?', a: `It becomes valid once ${H.P.frist.klage_wochen} weeks have passed, even if the two-week limit was missed or there was no good cause. The court only examines either point if you sue. The claim period starts when you receive the notice, not on the day the employer learned of the reason.` },
    ],
    body: (H) => `
<h2>How the calculator checks a summary dismissal</h2>
<p>The period starts when the person entitled to dismiss gains knowledge; that day is not counted (${H.src('bgb187')}). It ends ${w(H)} weeks later on the same weekday (${H.src('bgb188')}). By then the notice must have been received, that is, be in your letterbox or handed to you; the date on the letter does not count (${H.src('bgb626')}).</p>
${H.table(['', 'In time', 'Too late'], [
  ['Employer’s knowledge', H.date('2026-11-20'), H.date('2026-11-20')],
  ['Two-week limit ends', H.date(ex(H).ende), H.date(spaet(H).ende)],
  ['Notice received', H.date('2026-12-01'), H.date('2026-12-07')],
  ['Claim by', H.date(ex(H).klage.ende), H.date(spaet(H).klage.ende)],
], 'Example with two dates of receipt', ['l', 'r', 'r'])}
<p>If the limit ends on a Saturday, Sunday or public holiday, the calculator still shows that day. ${H.src('bgb193')} moves time limits for declarations to the next working day; § 626 BGB does not say expressly whether that applies to the two-week limit, so the calculator takes the earlier day. If the notice arrived on the next working day after such an end date, it reports a borderline case rather than “too late”.</p>
<h2>Good cause: what the court weighs</h2>
<p>A summary dismissal requires facts that make it unreasonable for the dismissing side to continue the employment until the ordinary notice period ends. The court weighs all the circumstances of the case and the interests of both sides. The statute contains no list of reasons. The role of a prior ${H.a('abmahnung', 'formal warning')} is explained on its own page. A late ${H.a('krankmeldung-arbeitgeber', 'sick note')} is measured against the same standard.</p>
<h2>Form, claim and unemployment benefit</h2>
<p>Every termination of employment must be in writing; electronic form is excluded (${H.src('bgb623')}). Notice by e-mail, text message or messenger therefore does not end the employment. Against a written summary dismissal you sue at the labour court within ${H.P.frist.klage_wochen} weeks of receipt (${H.src('kschg4')}); the deadline with weekends and holidays and the costs are on the ${H.a('kuendigungsschutzklage', 'unfair dismissal claim')} page. For unemployment benefit, a ban for giving up work lasts up to ${H.P.sperrzeit.arbeitsaufgabe_wochen} weeks (${H.src('sgb3_159')}).</p>`,
  },
});
