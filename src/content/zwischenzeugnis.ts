/** Page du thème Zeugnis/Abmahnung : sources et lectures dans data/params/zeugnis.json. */
import { defineGuide } from '../lib/guide-types';
export default defineGuide({
  id: 'zwischenzeugnis', group: 'zeugnis', order: 7, tool: 'mini', mini: 'zwischenzeugnis',
  related: ['arbeitszeugnis', 'qualifiziertes-arbeitszeugnis', 'zeugnisgenerator'],
  sources: ['zg_tvl35', 'zg_gewo109'],
  de: {
    slug: 'zwischenzeugnis', nav: 'Zwischenzeugnis', card: 'Anlass wählen und sehen, ob Sie ein Zwischenzeugnis verlangen können.',
    title: 'Zwischenzeugnis 2026: Wann habe ich einen Anspruch darauf?',
    description: 'Zwischenzeugnis verlangen: Anlass wählen, etwa neuer Chef, Versetzung oder Elternzeit, und sehen, ob ein Anspruch besteht, im öffentlichen Dienst nach TV-L.',
    h1: 'Zwischenzeugnis: Können Sie es verlangen?',
    intro: 'Ein Zwischenzeugnis bekommen Sie, während Sie noch im Betrieb arbeiten. Wählen Sie Ihren Anlass und ob ein Tarifvertrag des öffentlichen Dienstes gilt: Der Rechner sagt, wie sicher Ihr Anspruch ist.',
    resume: () => 'Das Gesetz regelt in § 109 GewO nur das Zeugnis bei Beendigung des Arbeitsverhältnisses. Ein Zwischenzeugnis während des laufenden Arbeitsverhältnisses kommt dort nicht vor. Ausdrücklich geregelt ist es in Tarifverträgen, etwa in § 35 Abs. 2 TV-L für die Beschäftigten der Länder und wortgleich in § 35 Abs. 2 TVöD für Bund und Kommunen: Aus triftigen Gründen können Beschäftigte auch während des Arbeitsverhältnisses ein Zeugnis verlangen, und nach Absatz 4 ist es unverzüglich auszustellen. Als triftig gelten Anlässe, bei denen ein Zeugnis bei vernünftiger Betrachtung gebraucht wird: ein Wechsel der Vorgesetzten, neue Aufgaben oder eine Versetzung, eine längere Unterbrechung wie die Elternzeit, eine Bewerbung, wenn die Stelle unsicher wird. Ohne Tarifvertrag fehlt eine geschriebene Regel. Bei einem solchen Anlass ist ein Anspruch dann wahrscheinlich, weil der Arbeitgeber auf die berechtigten Interessen seiner Beschäftigten Rücksicht nehmen muss, aber nicht sicher. Ohne jeden Anlass gibt es meist keinen Anspruch. Fragen dürfen Sie immer, und viele Arbeitgeber stellen das Zeugnis auf freundliche Bitte aus.',
    faqs: () => [
      { q: 'Verrät eine Bitte um ein Zwischenzeugnis, dass ich mich bewerbe?', a: 'Sie kann es, deshalb wählen viele einen anderen, echten Anlass, etwa den Wechsel der Vorgesetzten. Einen Grund müssen Sie nennen, wenn Sie sich auf einen Anspruch berufen; eine bloße Bitte geht auch ohne. Lügen sollten Sie nicht. Ist der Anlass eine Versetzung oder neue Aufgabe, nennen Sie diese, das ist für beide Seiten unverfänglich.' },
      { q: 'Ist das vorläufige Zeugnis dasselbe wie ein Zwischenzeugnis?', a: 'Nein. TV-L und TVöD trennen beide: Das Zwischenzeugnis gibt es aus triftigen Gründen während des Arbeitsverhältnisses und bewertet auch Leistung und Verhalten. Das vorläufige Zeugnis gibt es, wenn das Ende bevorsteht, und nennt nur Art und Dauer der Tätigkeit. Wer gekündigt ist und sich bewerben will, fragt deshalb besser nach einem Zwischenzeugnis mit Bewertung.' },
      { q: 'Wie schnell muss ein Zwischenzeugnis kommen?', a: 'Im Geltungsbereich von TV-L und TVöD unverzüglich, also ohne schuldhaftes Zögern, so jeweils § 35 Abs. 4. Außerhalb davon gibt es keine feste Frist. Setzen Sie in Ihrer schriftlichen Bitte eine angemessene Frist und erinnern Sie freundlich, wenn sie verstreicht. Ein Zwischenzeugnis ist kein großer Aufwand, wenn eine Beurteilung ohnehin vorliegt.' },
      { q: 'Gilt im Zwischenzeugnis die Gegenwartsform?', a: 'Üblich ist ja, weil das Arbeitsverhältnis weiterläuft: „Sie erledigt die ihr übertragenen Aufgaben …“. Inhaltlich gelten dieselben Maßstäbe wie beim Endzeugnis: Art und Dauer der Tätigkeit, Leistung, Verhalten, wahr und wohlwollend. Eine Schlussformel mit Bedauern entfällt, oft steht stattdessen der Anlass des Zeugnisses und der Wunsch nach weiterer Zusammenarbeit.' },
    ],
    body: (H) => `
<h2>Zwischenzeugnis: die Grundlage je nach Arbeitgeber</h2>
<p><strong>Öffentlicher Dienst der Länder:</strong> ${H.src('zg_tvl35', '§ 35 TV-L')} unterscheidet drei Zeugnisse. Das Endzeugnis bei Beendigung, das Zwischenzeugnis aus triftigen Gründen während des Arbeitsverhältnisses und ein vorläufiges Zeugnis über Art und Dauer der Tätigkeit, wenn das Ende bevorsteht. Alle drei sind unverzüglich auszustellen. <strong>Bund und Kommunen:</strong> § 35 TVöD regelt dasselbe in den Absätzen 1 bis 4 (Lesefassung des Bundesinnenministeriums, Stand ${H.date(H.P.tvoed35_stand)}). Andere Tarifverträge kennen vergleichbare Klauseln; maßgeblich ist der Wortlaut des Tarifvertrags, der für Sie gilt.</p>
<p><strong>Ohne Tarifvertrag:</strong> ${H.src('zg_gewo109')} gibt nur einen Anspruch auf das Endzeugnis. Ob Sie ein Zwischenzeugnis verlangen können, hängt deshalb von Ihrem Anlass ab. Je deutlicher Sie das Zeugnis jetzt brauchen, desto besser stehen Ihre Chancen. Der Rechner sagt in diesem Fall „wahrscheinlich“ und nie „ja“, weil keine geschriebene Regel den Anspruch festlegt. Prüfen Sie auch Ihren Arbeitsvertrag und Betriebsvereinbarungen: Manchmal steht die Regel dort.</p>
<h2>Die fünf Anlässe im Rechner</h2>
<ul>
<li><strong>Neue Vorgesetzte:</strong> Wer Sie bisher beurteilt hat, geht. Ohne Zeugnis ginge sein Wissen über Ihre Arbeit verloren.</li>
<li><strong>Neue Aufgaben oder Versetzung:</strong> Die bisherige Tätigkeit endet, auch wenn das Arbeitsverhältnis bleibt.</li>
<li><strong>Elternzeit oder lange Pause:</strong> Nach der Rückkehr erinnert sich niemand mehr genau an Ihre Leistung.</li>
<li><strong>Bewerbung, Stelle wackelt:</strong> Umstrukturierung, Betriebsübergang oder drohende Kündigung.</li>
<li><strong>Kein besonderer Anlass:</strong> Dann gibt es meist keinen Anspruch, nur die Bitte.</li>
</ul>
<h2>Nach dem Zwischenzeugnis</h2>
<p>Lesen Sie es wie ein Endzeugnis: Welche Note steckt darin, zeigt die Seite ${H.a('arbeitszeugnis', 'Arbeitszeugnis')}; ob alle Angaben stehen, prüfen Sie beim ${H.a('qualifiziertes-arbeitszeugnis', 'qualifizierten Zeugnis')}. Gibt Ihr Arbeitgeber Ihnen auf, einen Entwurf zu liefern, beginnen Sie mit dem ${H.a('zeugnisgenerator', 'Zeugnisgenerator')} und schreiben die Sätze in die Gegenwart um.</p>`,
  },
  en: {
    slug: 'interim-reference', nav: 'Interim reference', card: 'Pick your reason and see whether you can demand an interim reference.',
    title: 'Interim reference Germany 2026: when can you demand one?',
    description: 'Demand an interim reference (Zwischenzeugnis) in Germany: pick your reason, such as a new manager, transfer or parental leave, and see whether you have a right.',
    h1: 'Interim reference in Germany: can you demand one?',
    intro: 'An interim reference (Zwischenzeugnis) is issued while you still work for the employer. Choose your reason and whether a public-sector collective agreement applies: the calculator says how firm your right is.',
    resume: () => 'The statute, § 109 of the Trade Regulation Act, only governs the reference given when employment ends. An interim reference during the job does not appear there. It is expressly regulated in collective agreements, for example section 35(2) TV-L for employees of the federal states and, in the same words, section 35(2) TVöD for federal and local government: for good reasons, employees may ask for a reference during the employment, and under subsection 4 it must be issued without undue delay. Good reasons are occasions on which a reasonable person would need a reference: a change of manager, new duties or a transfer, a long break such as parental leave, or an application when the job becomes uncertain. Without a collective agreement there is no written rule. With such a reason, a right is then likely, because the employer must take its staff’s legitimate interests into account, but it is not certain. With no reason at all, there is usually no right. You may always ask, and many employers issue one on a polite request.',
    faqs: () => [
      { q: 'Does asking for an interim reference give away that I am job hunting?', a: 'It can, which is why many people give another genuine reason, such as a change of manager. You have to name a reason if you rely on a right; a simple request works without one. Do not lie. If the occasion is a transfer or new role, say so, since that raises no eyebrows on either side.' },
      { q: 'Is a provisional reference the same as an interim one?', a: 'No. The TV-L and the TVöD keep them apart: the interim reference is given for good reasons during the employment and also rates performance and conduct. The provisional reference is given when the end is near and states only the type and length of the work. If you have been given notice and want to apply elsewhere, ask for an interim reference with an assessment.' },
      { q: 'How quickly must an interim reference be issued?', a: 'Where the TV-L or the TVöD applies, without undue delay, under section 35(4) of each. Outside it, there is no fixed period. Set a reasonable deadline in your written request and send a friendly reminder if it passes. An interim reference is not much work when an appraisal already exists.' },
      { q: 'Is an interim reference written in the present tense?', a: 'Usually yes, since the employment continues: “Sie erledigt die ihr übertragenen Aufgaben …” (she carries out the tasks assigned). The content follows the same standards as a final reference: type and length of work, performance, conduct, true and kind. There is no closing line of regret; instead it often states the reason for the reference and looks forward to further cooperation.' },
    ],
    body: (H) => `
<h2>Interim reference: the legal basis depends on your employer</h2>
<p><strong>Public service of the federal states:</strong> ${H.src('zg_tvl35', 'section 35 TV-L')} distinguishes three references: the final reference when the job ends, the interim reference for good reasons during the employment, and a provisional reference on the type and length of the work when the end is near. All three must be issued without undue delay. <strong>Federal and local government:</strong> section 35 TVöD says the same in subsections 1 to 4 (reading version of the Federal Ministry of the Interior, as of ${H.date(H.P.tvoed35_stand)}). Other collective agreements have similar clauses; what counts is the wording of the agreement that applies to you.</p>
<p><strong>Without a collective agreement:</strong> ${H.src('zg_gewo109')} only grants the final reference. Whether you can demand an interim one therefore depends on your reason. The more clearly you need the reference now, the better your chances. In this case the calculator says “probably” and never “yes”, because no written rule lays the right down. Also check your contract and any works agreements: sometimes the rule is there.</p>
<h2>The five reasons in the calculator</h2>
<ul>
<li><strong>New manager:</strong> the person who has assessed you is leaving, and their knowledge of your work would be lost.</li>
<li><strong>New role or transfer:</strong> your previous job ends even though the employment continues.</li>
<li><strong>Parental leave or a long break:</strong> by the time you return, nobody remembers your performance precisely.</li>
<li><strong>Applying elsewhere, job at risk:</strong> restructuring, a transfer of the business or a looming dismissal.</li>
<li><strong>No particular reason:</strong> usually no right, only the request.</li>
</ul>
<h2>After the interim reference</h2>
<p>Read it as you would a final reference: the grade it gives is decoded on the ${H.a('arbeitszeugnis', 'job reference')} page, and completeness is checked under ${H.a('qualifiziertes-arbeitszeugnis', 'qualified reference')}. If your employer asks you to supply a draft, start with the ${H.a('zeugnisgenerator', 'reference generator')} and put the sentences into the present tense.</p>`,
  },
});
