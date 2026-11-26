/** Urlaub verfällt : date d'expiration du congé légal (§ 7 Abs. 3 BUrlG ; BAG 20.12.2022, communiqué 47/22). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const U = (H: Helpers) => H.P.urlaub;
const v = (H: Helpers) => H.M.verfall(2026, true, 'nein');
const k = (H: Helpers) => H.M.verfall(2026, false, 'ganz');
export default defineGuide({
  id: 'urlaub-verfaellt', group: 'urlaub', order: 17, tool: 'mini', mini: 'verfall',
  related: ['resturlaub', 'bundesurlaubsgesetz', 'lohnfortzahlung', 'krankmeldung-arbeitgeber'],
  sources: ['ur_burlg7', 'ur_bagPm47'],
  de: {
    slug: 'urlaub-verfaellt', nav: 'Urlaub verfällt?', card: 'Ob und wann Ihr gesetzlicher Urlaub verfällt: Jahresende, 31. März, 15 Monate bei Krankheit.',
    title: 'Urlaub verfällt 2026? Stichtag mit Hinweis und Krankheit',
    description: 'Urlaub verfällt nicht automatisch: ohne Hinweis des Arbeitgebers bleibt er bestehen, bei langer Krankheit gelten 15 Monate. Ihr Stichtag in drei Klicks.',
    h1: 'Urlaub verfällt? Ihr Stichtag in drei Fragen',
    intro: 'Ob Ihr Urlaub verfällt, hängt nicht nur vom Datum ab, sondern davon, ob Ihr Arbeitgeber Sie gewarnt hat und ob Sie krank waren. Drei Antworten genügen für Ihren Stichtag.',
    resume: (H) => `Nach § 7 Abs. 3 Bundesurlaubsgesetz muss Urlaub im laufenden Kalenderjahr genommen werden; aus dringenden betrieblichen oder persönlichen Gründen darf er bis zum ${H.date(v(H).uebertrag)} übertragen werden. Das Bundesarbeitsgericht verlangt aber mehr, bevor gesetzlicher Urlaub tatsächlich verfällt: Der Arbeitgeber muss Sie rechtzeitig auffordern, Ihren Urlaub zu nehmen, und Ihnen klar sagen, dass er sonst verfällt. Erst wenn Sie ihn danach trotzdem nicht nehmen, erlischt er am Jahresende. Hat der Arbeitgeber das versäumt, bleibt der Urlaub bestehen und wandert ins nächste Jahr. Eine Ausnahme gilt bei langer Krankheit: Wer vom Beginn des Urlaubsjahres an durchgehend arbeitsunfähig war, verliert den Urlaub ${H.num(U(H).verfall_krank_monate)} Monate nach Ende des Urlaubsjahres, für ${H.num(2026)} also am ${H.date(k(H).am)}, auch ohne Hinweis. Wer erst gearbeitet hat und dann krank wurde, verliert ihn nur, wenn der Arbeitgeber vor der Krankheit seinen Hinweispflichten nachgekommen war.`,
    faqs: (H) => [
      { q: 'Wie muss der Hinweis des Arbeitgebers aussehen?', a: 'Er muss konkret und rechtzeitig sein: Wie viele Urlaubstage haben Sie in diesem Jahr noch, bis wann müssen Sie sie nehmen, und was passiert, wenn nicht. Ein allgemeiner Satz im Arbeitsvertrag oder ein Aushang am schwarzen Brett genügen dafür in der Regel nicht. Eine persönliche E-Mail oder ein Schreiben mit Ihrer Resttagezahl zu Beginn des Jahres ist der sichere Weg für beide Seiten.' },
      { q: 'Gilt das auch für den Mehrurlaub aus dem Arbeitsvertrag?', a: 'Die Regeln des Bundesarbeitsgerichts zur Hinweispflicht betreffen den gesetzlichen Mindesturlaub. Für Urlaubstage darüber hinaus können Arbeitsvertrag oder Tarifvertrag eigene Verfallsregeln aufstellen, wenn sie klar zwischen gesetzlichem und zusätzlichem Urlaub unterscheiden. Steht dazu nichts im Vertrag, wird der Mehrurlaub meist wie der gesetzliche behandelt. Lesen Sie Ihre Urlaubsklausel nach.' },
      { q: 'Was bringt mir alter Urlaub, wenn ich das Unternehmen verlasse?', a: `Nicht verfallener Urlaub wird beim Ausscheiden ausgezahlt. Wenn Ihr Arbeitgeber jahrelang nicht auf den Verfall hingewiesen hat, können sich Tage aus mehreren Jahren angesammelt haben. Den Betrag rechnet die Seite ${H.a('resturlaub', 'Resturlaub auszahlen')}. Fordern Sie die Abgeltung schriftlich an und listen Sie die Tage nach Jahren auf.` },
      { q: 'Wer muss beweisen, dass der Hinweis gegeben wurde?', a: 'Der Arbeitgeber. Er beruft sich auf den Verfall und muss deshalb darlegen und beweisen, dass er seine Aufforderungs- und Hinweispflichten erfüllt hat. Arbeitgeber dokumentieren den Hinweis deshalb meist schriftlich. Bewahren Sie selbst alle Schreiben zu Ihrem Urlaubskonto auf, auch Ausdrucke aus dem Zeiterfassungssystem.' },
    ],
    body: (H) => `
<h2>Wann Urlaub verfällt: die drei Fälle</h2>
<p>Erstens: Der Arbeitgeber hat Sie rechtzeitig auf Ihren Resturlaub und den drohenden Verfall hingewiesen, und Sie waren nicht krank. Dann verfällt der gesetzliche Urlaub am ${H.date(v(H).am)}, mit einer Übertragung aus dringenden Gründen am ${H.date(v(H).uebertrag)} (${H.src('ur_burlg7')}). Zweitens: Es gab keinen Hinweis. Dann verfällt er nicht und kommt zum Urlaub des nächsten Jahres hinzu. Drittens: lange Krankheit. Waren Sie vom ersten Tag des Urlaubsjahres an bis zum Ende des Übertragungszeitraums durchgehend arbeitsunfähig, endet der Urlaub ${H.num(U(H).verfall_krank_monate)} Monate nach Ende des Urlaubsjahres, ohne dass es auf einen Hinweis ankommt.</p>
<p>Die Unterscheidung beim dritten Fall stammt aus der ${H.src('ur_bagPm47', 'Entscheidung des Bundesarbeitsgerichts vom 20. Dezember 2022')}: Hat der Arbeitnehmer im Urlaubsjahr zunächst gearbeitet und ist erst danach erkrankt, verfällt der Urlaub nur, wenn der Arbeitgeber ihn vor Beginn der Krankheit rechtzeitig in die Lage versetzt hat, den Urlaub zu nehmen. Sonst bleibt er erhalten.</p>
${H.table(['Lage', 'Hinweis gegeben', 'Kein Hinweis'], [
  ['Nicht krank', H.date(v(H).am), 'verfällt nicht'],
  ['Ganzes Jahr krank', H.date(k(H).am), H.date(k(H).am)],
  ['Gearbeitet, dann lange krank', H.date(H.M.verfall(2026, true, 'spaeter').am), 'verfällt nicht'],
], `Gesetzlicher Urlaub aus ${H.num(2026)}`, ['l', 'l', 'l'])}
<h2>Was Sie tun können</h2>
<p>Beantragen Sie offenen Urlaub schriftlich und rechtzeitig vor Jahresende. Lehnt der Arbeitgeber aus betrieblichen Gründen ab, ist das ein dringender Grund für die Übertragung. Bewahren Sie die Antwort auf. Endet Ihr Arbeitsverhältnis, wird nicht verfallener Urlaub ausgezahlt, auch aus früheren Jahren.</p>`,
  },
  en: {
    slug: 'when-holiday-lapses', nav: 'Does holiday lapse?', card: 'Whether and when your statutory holiday lapses: year end, 31 March, 15 months for long illness.',
    title: 'Holiday lapse in Germany 2026: your cut-off date explained',
    description: 'German holiday does not lapse automatically: without the employer’s notice it stays, and long illness has a 15-month limit. Your cut-off date in three clicks.',
    h1: 'Does your holiday lapse? Your cut-off date in three questions',
    intro: 'Whether your German holiday lapses (Urlaub verfällt) depends not only on the date but on whether your employer warned you and whether you were ill. Three answers give your cut-off date.',
    resume: (H) => `Under section 7(3) of the Federal Holidays Act, holiday must be taken in the current calendar year; for urgent operational or personal reasons it may be carried over until ${H.date(v(H).uebertrag)}. The Federal Labour Court requires more before statutory holiday actually lapses: the employer must ask you in good time to take your holiday and tell you clearly that it will otherwise be lost. Only if you still do not take it does it end at year end. If the employer failed to do so, the holiday stays and moves into the next year. Long illness is the exception: if you were unable to work without a break from the start of the holiday year, the holiday is lost ${H.num(U(H).verfall_krank_monate)} months after the end of that year, for ${H.num(2026)} on ${H.date(k(H).am)}, even without any notice. If you worked first and fell ill later, it is lost only if the employer had met its duty to inform you before the illness began.`,
    faqs: (H) => [
      { q: 'What must the employer’s notice look like?', a: 'It must be specific and timely: how many days you still have this year, by when you must take them, and what happens if you do not. A general sentence in the contract or a notice on the staff board is usually not enough. A personal email or letter with your remaining days early in the year is the safe route for both sides.' },
      { q: 'Does this also apply to extra days in my contract?', a: 'The Federal Labour Court’s rules on the duty to inform concern the statutory minimum. For days above it, a contract or collective agreement can set its own lapse rules if it clearly separates statutory from additional holiday. If the contract says nothing, the extra days are usually treated like the statutory ones. Read your holiday clause.' },
      { q: 'What is old holiday worth if I leave the company?', a: `Holiday that has not lapsed is paid out when you leave. If your employer never warned you about lapsing, days from several years may have built up. The page on ${H.a('resturlaub', 'leftover holiday pay')} works out the amount. Claim the payment in writing and list the days by year.` },
      { q: 'Who has to prove the notice was given?', a: 'The employer. It is the employer who relies on the lapse, so it must show and prove that it met its duty to ask and inform. Employers therefore usually document the notice in writing. Keep every letter about your holiday account yourself, including printouts from the time-recording system.' },
    ],
    body: (H) => `
<h2>When holiday lapses in Germany: the three cases</h2>
<p>First: your employer told you in time about your remaining days and the risk of lapsing, and you were not ill. Statutory holiday then lapses on ${H.date(v(H).am)}, or on ${H.date(v(H).uebertrag)} if carried over for urgent reasons (${H.src('ur_burlg7')}). Second: there was no notice. It then does not lapse and is added to next year’s holiday. Third: long illness. If you were unable to work without a break from the first day of the holiday year to the end of the carry-over period, the holiday ends ${H.num(U(H).verfall_krank_monate)} months after the end of the holiday year, whether or not there was any notice.</p>
<p>The distinction in the third case comes from the ${H.src('ur_bagPm47', 'Federal Labour Court ruling of 20 December 2022')}: if the employee first worked during the holiday year and only then fell ill, the holiday lapses only if the employer had put them in a position to take it in good time before the illness began. Otherwise it is kept.</p>
${H.table(['Situation', 'Notice given', 'No notice'], [
  ['Not ill', H.date(v(H).am), 'does not lapse'],
  ['Ill all year', H.date(k(H).am), H.date(k(H).am)],
  ['Worked, then long-term ill', H.date(H.M.verfall(2026, true, 'spaeter').am), 'does not lapse'],
], `Statutory holiday from ${H.num(2026)}`, ['l', 'l', 'l'])}
<h2>What you can do</h2>
<p>Request open holiday in writing and well before year end. If the employer refuses for operational reasons, that is an urgent reason for carrying it over. Keep the reply. When your job ends, holiday that has not lapsed is paid out, including from earlier years.</p>`,
  },
});
