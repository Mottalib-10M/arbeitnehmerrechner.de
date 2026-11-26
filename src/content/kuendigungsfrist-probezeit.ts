/** Kündigungsfrist Probezeit : § 622 Abs. 3 BGB (2 semaines, 6 mois au plus), puis § 622 Abs. 1. Frontière : le barème complet § 622 est chez vorlagenrechner.de. */
import { defineGuide, type Helpers } from '../lib/guide-types';
const K = (H: Helpers) => H.P.k622;
const r = (H: Helpers) => H.M.kuendigungsEnde('2026-09-01', '2026-12-01', 'ag', K(H).probe_max_monate);
const n = (H: Helpers) => H.M.kuendigungsEnde('2026-09-01', '2027-03-01', 'ag', K(H).probe_max_monate);
export default defineGuide({
  id: 'kuendigungsfrist-probezeit', group: 'kuendigung', order: 9, tool: 'mini', mini: 'probezeit',
  related: ['minijob-kuendigung', 'kuendigungsschutzklage', 'kuendigungsschutzgesetz', 'bundesurlaubsgesetz'],
  sources: ['bgb622', 'bgb187', 'bgb188', 'bgb623', 'sgb3_38', 'sgb3_159'],
  de: {
    slug: 'kuendigungsfrist-probezeit', nav: 'Kündigung in der Probezeit', card: 'Ihr letzter Arbeitstag nach einer Kündigung in der Probezeit: zwei Wochen, höchstens sechs Monate lang.',
    title: 'Kündigungsfrist Probezeit 2026: letzter Arbeitstag rechnen',
    description: 'Kündigungsfrist in der Probezeit: zwei Wochen zu jedem Tag, höchstens in den ersten sechs Monaten. Beginn und Zugang eingeben, letzten Arbeitstag sofort sehen.',
    h1: 'Kündigungsfrist in der Probezeit: Ihr letzter Arbeitstag',
    intro: 'In der Probezeit können beide Seiten mit kurzer Frist kündigen. Geben Sie Beginn, vereinbarte Probezeit und den Tag ein, an dem die Kündigung ankam: Der Rechner nennt Ihren letzten Arbeitstag.',
    resume: (H) => `Während einer vereinbarten Probezeit kann das Arbeitsverhältnis nach § 622 Abs. 3 BGB mit einer Frist von ${H.num(K(H).probe_wochen)} Wochen gekündigt werden, und zwar zu jedem beliebigen Tag, nicht nur zum 15. oder zum Monatsende. Diese kurze Frist gilt höchstens für die ersten ${H.num(K(H).probe_max_monate)} Monate. Ist eine längere Probezeit vereinbart, gilt danach die Grundfrist von ${H.num(K(H).grund_wochen)} Wochen zum 15. oder zum Ende eines Kalendermonats. Entscheidend ist der Tag, an dem die Kündigung zugeht, also in Ihren Briefkasten gelangt oder Ihnen übergeben wird. Eine Kündigung, die am letzten Tag der Probezeit zugeht, läuft noch mit der kurzen Frist. Wer am ${H.date('2026-09-01')} anfängt und am ${H.date('2026-12-01')} gekündigt wird, arbeitet bis zum ${H.date(r(H).ende)}. Die Probezeit muss vereinbart sein; ohne Vereinbarung gilt von Anfang an die Grundfrist. Arbeitsvertrag oder Tarifvertrag können andere Fristen vorsehen. Die Kündigung muss schriftlich und eigenhändig unterschrieben sein.`,
    faqs: (H) => [
      { q: 'Braucht eine Kündigung in der Probezeit einen Grund?', a: 'In der Regel nicht. Das Kündigungsschutzgesetz greift erst, wenn das Arbeitsverhältnis länger als sechs Monate besteht, und die übliche Probezeit endet spätestens dann. Unwirksam ist eine Kündigung in der Probezeit trotzdem, wenn sie gegen ein Verbot verstößt, etwa während einer Schwangerschaft, oder wenn ein bestehender Betriebsrat nicht angehört wurde.' },
      { q: 'Wie werden die zwei Wochen gezählt?', a: 'Der Tag, an dem die Kündigung ankommt, zählt nicht mit. Die Frist endet zwei Wochen später an dem Tag, der den gleichen Wochentag trägt. Kommt die Kündigung an einem Dienstag an, endet das Arbeitsverhältnis am Dienstag zwei Wochen später. Ein Ende zum 15. oder zum Monatsende ist in der Probezeit nicht nötig. Halten Sie das Datum des Zugangs schriftlich fest, etwa mit einem Foto des Briefs.' },
      { q: 'Kann die Probezeit verlängert werden?', a: `Die kurze Frist gilt höchstens ${H.num(K(H).probe_max_monate)} Monate, gleich was vereinbart ist. Eine längere Erprobung ist möglich, aber dann mit der normalen Grundfrist. Manche Arbeitgeber kündigen kurz vor Ablauf der Probezeit mit einer längeren Frist und bieten eine Wiedereinstellung bei Bewährung an. Ob das im Einzelfall zulässig ist, sollten Sie prüfen lassen.` },
      { q: 'Muss ich in der Probezeit selbst auch zwei Wochen einhalten?', a: 'Ja, die Frist gilt für beide Seiten gleich. Sie dürfen auch früher gehen, wenn der Arbeitgeber zustimmt, etwa in einem Aufhebungsvertrag. Bedenken Sie dabei die Folgen für das Arbeitslosengeld: Wer selbst kündigt oder einen Aufhebungsvertrag schließt, riskiert eine Sperrzeit. Melden Sie sich in jedem Fall sofort bei der Agentur für Arbeit arbeitsuchend.' },
    ],
    body: (H) => `
<h2>So rechnet der Rechner die Kündigungsfrist in der Probezeit</h2>
<p>Zuerst ermittelt er das Ende der Probezeit: Beginn plus vereinbarte Monate, höchstens ${H.num(K(H).probe_max_monate)}, minus ein Tag. Geht die Kündigung bis zu diesem Tag zu, gilt ${H.src('bgb622')} Abs. 3: ${H.num(K(H).probe_wochen)} Wochen, gezählt nach ${H.src('bgb187')} und ${H.src('bgb188')}. Geht sie später zu, gilt die Grundfrist von ${H.num(K(H).grund_wochen)} Wochen zum 15. oder zum Monatsende; kündigt der Arbeitgeber nach mindestens zwei Jahren, verlängert sie sich auf einen oder mehrere Monate zum Monatsende.</p>
${H.table(['Kündigung erhalten', 'Regel', 'Letzter Tag'], [
  [H.date('2026-12-01'), 'Probezeit', H.date(r(H).ende)],
  [H.date('2027-03-01'), 'Probezeit vorbei', H.date(n(H).ende)],
], `Beginn am ${H.date('2026-09-01')}, Probezeit ${H.num(K(H).probe_max_monate)} Monate`, ['l', 'l', 'l'])}
<h2>Form und Zugang</h2>
<p>Eine Kündigung per E-Mail, SMS oder Messenger ist unwirksam: ${H.src('bgb623')} verlangt die Schriftform, die elektronische Form ist ausgeschlossen. Der Brief muss eigenhändig unterschrieben sein. Zugegangen ist er, sobald er in Ihren Briefkasten gelangt und unter normalen Umständen mit einer Leerung zu rechnen ist. Halten Sie das Datum fest, an dem Sie den Brief gefunden haben, und heben Sie den Umschlag auf.</p>
<h2>Was nach einer Kündigung in der Probezeit zu tun ist</h2>
<p>Melden Sie sich innerhalb von drei Tagen nach Erhalt arbeitsuchend (${H.src('sgb3_38')}); wer selbst kündigt, riskiert eine Sperrzeit (${H.src('sgb3_159')}). Halten Sie Ihren Resturlaub fest: Er wird anteilig berechnet und muss bis zum letzten Tag genommen oder ausgezahlt werden, wie die Seite ${H.a('bundesurlaubsgesetz', 'Urlaub bei Jobwechsel')} zeigt. Halten Sie die Kündigung für unwirksam, etwa weil sie nur per E-Mail kam, läuft trotzdem die Frist für die ${H.a('kuendigungsschutzklage', 'Kündigungsschutzklage')}.</p>`,
  },
  en: {
    slug: 'notice-period-probation', nav: 'Notice during probation', card: 'Your last working day after notice during probation: two weeks, for six months at most.',
    title: 'Notice period during probation Germany 2026: last day',
    description: 'Notice during probation in Germany: two weeks to any day, for six months at most. Enter the start and the day notice arrived, see your last working day.',
    h1: 'Notice period during probation: your last working day',
    intro: 'During probation (Probezeit) in Germany both sides can give short notice. Enter the start, the agreed probation and the day the notice arrived: the calculator shows your last working day.',
    resume: (H) => `During an agreed probation period, § 622(3) of the Civil Code allows either side to end the employment with ${H.num(K(H).probe_wochen)} weeks’ notice, to any day, not only to the 15th or the end of a month. This short notice applies for the first ${H.num(K(H).probe_max_monate)} months at most. If a longer probation is agreed, the basic notice of ${H.num(K(H).grund_wochen)} weeks to the 15th or the end of a calendar month applies after that. What counts is the day the notice is received, meaning it lands in your letterbox or is handed to you. Notice received on the last day of probation still runs with the short period. If you start on ${H.date('2026-09-01')} and receive notice on ${H.date('2026-12-01')}, your last day is ${H.date(r(H).ende)}. Probation must be agreed; without such an agreement the basic notice applies from day one. Your contract or a collective agreement may set different periods. Notice must be in writing with a handwritten signature.`,
    faqs: (H) => [
      { q: 'Does dismissal during probation need a reason?', a: 'Usually not. The Protection against Dismissal Act only applies once the employment has lasted more than six months, and normal probation ends by then. Notice during probation is still invalid if it breaks a ban, for instance during pregnancy, or if an existing works council was not consulted first.' },
      { q: 'How are the two weeks counted?', a: 'The day the notice arrives does not count. The period ends two weeks later on the same weekday. If notice arrives on a Tuesday, the employment ends on the Tuesday two weeks later. No end on the 15th or at month end is needed during probation. Record the date of receipt, for example with a photo of the letter.' },
      { q: 'Can probation be extended?', a: `The short notice applies for ${H.num(K(H).probe_max_monate)} months at most, whatever was agreed. A longer trial is possible, but with the normal basic notice. Some employers give notice shortly before probation ends with a longer period and offer re-hiring if you prove yourself. Whether that is allowed in your case is worth having checked.` },
      { q: 'Do I also have to give two weeks’ notice during probation?', a: 'Yes, the period is the same for both sides. You may leave earlier if the employer agrees, for example in a termination agreement. Think about unemployment benefit: resigning or signing a termination agreement can trigger a benefit suspension. In any case, register with the employment agency as looking for work straight away.' },
    ],
    body: (H) => `
<h2>How the calculator works out notice during probation</h2>
<p>First it finds the end of probation: start plus the agreed months, at most ${H.num(K(H).probe_max_monate)}, minus one day. If notice is received by that day, ${H.src('bgb622')}(3) applies: ${H.num(K(H).probe_wochen)} weeks, counted under ${H.src('bgb187')} and ${H.src('bgb188')}. If it is received later, the basic notice of ${H.num(K(H).grund_wochen)} weeks to the 15th or the end of a month applies; when the employer gives notice after at least two years, it grows to one or more months to the end of a month.</p>
${H.table(['Notice received', 'Rule', 'Last day'], [
  [H.date('2026-12-01'), 'probation', H.date(r(H).ende)],
  [H.date('2027-03-01'), 'after probation', H.date(n(H).ende)],
], `Start on ${H.date('2026-09-01')}, ${H.num(K(H).probe_max_monate)} months’ probation`, ['l', 'l', 'l'])}
<h2>Form and receipt</h2>
<p>Notice by email, text message or messenger is invalid: ${H.src('bgb623')} requires written form and rules out electronic form. The letter must bear a handwritten signature. It counts as received once it is in your letterbox at a time when it would normally be emptied. Note the date you found the letter and keep the envelope.</p>
<h2>What to do after notice during probation</h2>
<p>Register as looking for work within three days of receiving notice (${H.src('sgb3_38')}); resigning yourself can trigger a benefit suspension (${H.src('sgb3_159')}). Keep track of your leftover holiday: it is worked out pro rata and must be taken or paid out by the last day, as the page on ${H.a('bundesurlaubsgesetz', 'holiday when changing jobs')} shows. If you think the notice is invalid, for instance because it came only by email, the deadline for an ${H.a('kuendigungsschutzklage', 'unfair dismissal claim')} still runs.</p>`,
  },
});
