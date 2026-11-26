/** Arbeitszeitgesetz : contrôle d'un planning (§§ 3, 4, 5 ArbZG), dimanche et fériés (§§ 9, 11). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const A = (H: Helpers) => H.P.arbzg;
const pa = (H: Helpers) => A(H).pause as number[][];
export default defineGuide({
  id: 'arbeitszeitgesetz', group: 'zeit', order: 13, tool: 'mini', mini: 'arbeitszeit',
  related: ['ueberstunden', 'betriebsrat', 'lohnfortzahlung', 'bundesurlaubsgesetz'],
  sources: ['ze_arbzg3', 'ze_arbzg4', 'ze_arbzg5', 'ze_arbzg9', 'ze_arbzg11'],
  de: {
    slug: 'arbeitszeitgesetz', nav: 'Arbeitszeitgesetz', card: 'Prüft Ihren Dienstplan: Höchstarbeitszeit, Pausen, Ruhezeit und Sonntagsarbeit.',
    title: 'Arbeitszeitgesetz 2026: Dienstplan, Pausen, Ruhezeit prüfen',
    description: 'Arbeitszeitgesetz-Check: Stunden pro Tag, Pausen, Arbeitstage und Ruhezeit eingeben und sofort sehen, ob Ihr Dienstplan die gesetzlichen Grenzen einhält.',
    h1: 'Arbeitszeitgesetz: hält Ihr Dienstplan die Grenzen ein?',
    intro: 'Das Arbeitszeitgesetz begrenzt die tägliche Arbeitszeit, schreibt Pausen und Ruhezeiten vor und schützt den Sonntag. Geben Sie Ihren typischen Arbeitstag ein: Der Rechner zeigt jeden Verstoß.',
    resume: (H) => `Nach § 3 Arbeitszeitgesetz darf die Arbeitszeit an einem Werktag ${H.num(A(H).tag_max)} Stunden nicht überschreiten. Sie darf auf bis zu ${H.num(A(H).tag_ausnahme)} Stunden verlängert werden, wenn innerhalb von ${H.num(A(H).ausgleich_monate)} Kalendermonaten oder ${H.num(A(H).ausgleich_wochen)} Wochen im Durchschnitt ${H.num(A(H).tag_max)} Stunden je Werktag nicht überschritten werden. Da das Gesetz sechs Werktage zählt, ergibt das im Schnitt höchstens ${H.num(A(H).tag_max * A(H).werktage)} Stunden pro Woche und in einzelnen Wochen bis zu ${H.num(A(H).tag_ausnahme * A(H).werktage)}. Wer mehr als ${H.num(pa(H)[0][0])} Stunden arbeitet, braucht mindestens ${H.num(pa(H)[0][1])} Minuten Pause, bei mehr als ${H.num(pa(H)[1][0])} Stunden ${H.num(pa(H)[1][1])} Minuten; Pausen dürfen in Abschnitte von mindestens ${H.num(A(H).pause_block_min)} Minuten geteilt werden. Länger als ${H.num(A(H).am_stueck_max)} Stunden hintereinander ohne Pause darf niemand arbeiten. Nach Feierabend müssen ${H.num(A(H).ruhe_std)} Stunden ununterbrochene Ruhe folgen. An Sonn- und Feiertagen ist Beschäftigung grundsätzlich verboten, mit Ausnahmen für bestimmte Branchen.`,
    faqs: (H) => [
      { q: 'Zählen Pausen zur Arbeitszeit?', a: 'Nein. Arbeitszeit ist die Zeit vom Beginn bis zum Ende der Arbeit ohne die Ruhepausen. Eine Pause ist nur eine Pause, wenn sie im Voraus feststeht und Sie in ihr frei sind. Müssen Sie in der Pause erreichbar bleiben oder am Platz auf Kunden warten, ist es keine Ruhepause im Sinne des Gesetzes. Tragen Sie im Rechner deshalb nur echte Pausen ein.' },
      { q: 'Darf ich freiwillig länger als zehn Stunden arbeiten?', a: `Nein. Die Grenzen des Arbeitszeitgesetzes schützen Ihre Gesundheit und stehen nicht zur Verfügung von Arbeitgeber und Arbeitnehmer. Auch wenn Sie selbst länger bleiben wollen, darf der Arbeitgeber Sie nicht mehr als ${H.num(A(H).tag_ausnahme)} Stunden am Werktag beschäftigen, außer in den Ausnahmefällen, die das Gesetz regelt. Verstöße können Sie der Arbeitsschutzbehörde Ihres Landes melden.` },
      { q: 'Wie viele Sonntage im Jahr müssen frei bleiben?', a: `Mindestens ${H.num(A(H).sonntage_frei)} Sonntage im Jahr müssen beschäftigungsfrei bleiben, auch in Branchen, in denen Sonntagsarbeit erlaubt ist. Für jeden gearbeiteten Sonntag steht Ihnen ein Ersatzruhetag innerhalb von ${H.num(A(H).ersatz_sonntag_wochen)} Wochen zu. Für einen Feiertag an einem Werktag muss der Ersatzruhetag innerhalb von ${H.num(A(H).ersatz_feiertag_wochen)} Wochen gewährt werden.` },
      { q: 'Kann die Ruhezeit von elf Stunden verkürzt werden?', a: `In einigen Bereichen ja, um bis zu ${H.num(A(H).ruhe_kuerzung_std)} Stunde: unter anderem in Krankenhäusern und Pflegeeinrichtungen, in Gaststätten und Hotels, im Verkehr, beim Rundfunk und in der Landwirtschaft. Jede Verkürzung muss innerhalb eines Kalendermonats oder von vier Wochen durch eine Ruhezeit von mindestens zwölf Stunden ausgeglichen werden.` },
    ],
    body: (H) => `
<h2>Höchstarbeitszeit nach dem Arbeitszeitgesetz</h2>
<p>${H.src('ze_arbzg3')} begrenzt die werktägliche Arbeitszeit. Werktage sind Montag bis Samstag. Arbeitet jemand regelmäßig ${H.num(A(H).tag_ausnahme)} Stunden an fünf Tagen, ist das zulässig, solange der Samstag frei bleibt und der Durchschnitt über ${H.num(A(H).ausgleich_monate)} Monate bei ${H.num(A(H).tag_max)} Stunden je Werktag liegt; die freien Samstage gleichen dann die langen Tage aus. Wer zusätzlich samstags lange arbeitet, überschreitet den Schnitt schnell.</p>
${H.table(['Arbeitszeit am Tag', 'Mindestpause', 'Zulässig?'], [
  [`bis ${H.num(pa(H)[0][0])} Stunden`, 'keine', 'ja'],
  [`über ${H.num(pa(H)[0][0])} bis ${H.num(pa(H)[1][0])} Stunden`, `${H.num(pa(H)[0][1])} Minuten`, `ja, über ${H.num(A(H).tag_max)} Stunden nur mit Ausgleich`],
  [`über ${H.num(pa(H)[1][0])} bis ${H.num(A(H).tag_ausnahme)} Stunden`, `${H.num(pa(H)[1][1])} Minuten`, 'nur mit Ausgleich'],
  [`über ${H.num(A(H).tag_ausnahme)} Stunden`, '–', 'nein'],
], 'Arbeitszeit und Pausen am Werktag', ['l', 'l', 'l'])}
<h2>Pausen und Ruhezeit</h2>
<p>Pausen müssen nach ${H.src('ze_arbzg4')} im Voraus feststehen. Die Ruhezeit nach ${H.src('ze_arbzg5')} liegt zwischen dem Ende der Arbeit und ihrem nächsten Beginn. Wer bis 22 Uhr arbeitet, darf am nächsten Tag frühestens um 9 Uhr wieder anfangen.</p>
<h2>Sonntage und Feiertage</h2>
<p>${H.src('ze_arbzg9')} verbietet die Beschäftigung an Sonn- und gesetzlichen Feiertagen von 0 bis 24 Uhr. Für Branchen, in denen Sonntagsarbeit erlaubt ist, schreibt ${H.src('ze_arbzg11')} freie Sonntage und Ersatzruhetage vor. Für Überstunden in dieser Zeit sind Zuschläge teilweise steuerfrei; das rechnet die Seite ${H.a('ueberstunden', 'Überstunden')}.</p>`,
  },
  en: {
    slug: 'working-hours-act', nav: 'Working hours', card: 'Checks your rota: maximum hours, breaks, rest period and Sunday work.',
    title: 'Working Hours Act Germany 2026: check rota, breaks, rest',
    description: 'German Working Hours Act check: enter hours per day, breaks, working days and rest period, and see at once whether your rota stays within the legal limits.',
    h1: 'Working Hours Act: does your rota stay within the limits?',
    intro: 'The German Working Hours Act (Arbeitszeitgesetz) limits daily hours, sets breaks and rest periods and protects Sundays. Enter your typical working day: the calculator flags every breach.',
    resume: (H) => `Under § 3 of the Working Hours Act, working time on a working day may not exceed ${H.num(A(H).tag_max)} hours. It may be extended to up to ${H.num(A(H).tag_ausnahme)} hours if, over ${H.num(A(H).ausgleich_monate)} calendar months or ${H.num(A(H).ausgleich_wochen)} weeks, the average stays at ${H.num(A(H).tag_max)} hours per working day. As the Act counts six working days, that means at most ${H.num(A(H).tag_max * A(H).werktage)} hours a week on average and up to ${H.num(A(H).tag_ausnahme * A(H).werktage)} in single weeks. Anyone working more than ${H.num(pa(H)[0][0])} hours needs a break of at least ${H.num(pa(H)[0][1])} minutes, and ${H.num(pa(H)[1][1])} minutes above ${H.num(pa(H)[1][0])} hours; breaks may be split into blocks of at least ${H.num(A(H).pause_block_min)} minutes. Nobody may work more than ${H.num(A(H).am_stueck_max)} hours in a row without a break. After work, ${H.num(A(H).ruhe_std)} hours of uninterrupted rest must follow. Work on Sundays and public holidays is banned in principle, with exceptions for certain sectors.`,
    faqs: (H) => [
      { q: 'Do breaks count as working time?', a: 'No. Working time runs from the start to the end of work without rest breaks. A break only counts if it is fixed in advance and you are free during it. If you must stay reachable or wait at your desk for customers, it is not a rest break under the Act. So only enter real breaks in the calculator.' },
      { q: 'May I choose to work more than ten hours a day?', a: `No. The limits of the Working Hours Act protect your health and cannot be waived by employer and employee. Even if you want to stay longer, your employer may not employ you for more than ${H.num(A(H).tag_ausnahme)} hours on a working day, except in the special cases the Act sets out. You can report breaches to your state’s occupational safety authority.` },
      { q: 'How many Sundays a year must stay free?', a: `At least ${H.num(A(H).sonntage_frei)} Sundays a year must be free of work, even in sectors where Sunday work is allowed. For each Sunday worked you are due a substitute rest day within ${H.num(A(H).ersatz_sonntag_wochen)} weeks. For a public holiday on a weekday, the substitute rest day must be given within ${H.num(A(H).ersatz_feiertag_wochen)} weeks.` },
      { q: 'Can the eleven-hour rest period be shortened?', a: `In some sectors, yes, by up to ${H.num(A(H).ruhe_kuerzung_std)} hour: among others in hospitals and care homes, restaurants and hotels, transport, broadcasting and agriculture. Each cut must be made up within a calendar month or four weeks by a rest period of at least twelve hours.` },
    ],
    body: (H) => `
<h2>Maximum hours under the Working Hours Act</h2>
<p>${H.src('ze_arbzg3')} limits working time per working day. Working days are Monday to Saturday. Working ${H.num(A(H).tag_ausnahme)} hours on five days is allowed as long as Saturday stays free and the average over ${H.num(A(H).ausgleich_monate)} months stays at ${H.num(A(H).tag_max)} hours per working day; the free Saturdays then balance the long days. Anyone who also works long Saturdays quickly breaks the average.</p>
${H.table(['Hours per day', 'Minimum break', 'Allowed?'], [
  [`up to ${H.num(pa(H)[0][0])} hours`, 'none', 'yes'],
  [`over ${H.num(pa(H)[0][0])} to ${H.num(pa(H)[1][0])} hours`, `${H.num(pa(H)[0][1])} minutes`, `yes, over ${H.num(A(H).tag_max)} hours only if averaged out`],
  [`over ${H.num(pa(H)[1][0])} to ${H.num(A(H).tag_ausnahme)} hours`, `${H.num(pa(H)[1][1])} minutes`, 'only if averaged out'],
  [`over ${H.num(A(H).tag_ausnahme)} hours`, '–', 'no'],
], 'Working time and breaks per working day', ['l', 'l', 'l'])}
<h2>Breaks and rest period</h2>
<p>Under ${H.src('ze_arbzg4')} breaks must be fixed in advance. The rest period under ${H.src('ze_arbzg5')} runs from the end of work to its next start. If you work until 10 pm, you may start again at 9 am the next day at the earliest.</p>
<h2>Sundays and public holidays</h2>
<p>${H.src('ze_arbzg9')} bans employment on Sundays and public holidays from midnight to midnight. For sectors where Sunday work is allowed, ${H.src('ze_arbzg11')} requires free Sundays and substitute rest days. Premiums for work at those times are partly tax-free; the page on ${H.a('ueberstunden', 'overtime pay')} works that out.</p>`,
  },
});
