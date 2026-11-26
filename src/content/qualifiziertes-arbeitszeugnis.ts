/** Page du thème Zeugnis/Abmahnung : sources et lectures dans data/params/zeugnis.json. */
import { defineGuide, type Helpers } from '../lib/guide-types';
const liste = (H: Helpers) => `<ul>${H.M.zeugnisDaten().pflicht.map((p) => `<li>${p[H.lang]}${p.pflicht ? '' : (H.lang === 'de' ? ' (üblich, nicht vom Gesetz verlangt)' : ' (usual, not required by statute)')}</li>`).join('')}</ul>`;
export default defineGuide({
  id: 'qualifiziertes-arbeitszeugnis', group: 'zeugnis', order: 6, tool: 'mini', mini: 'zeugnischeck',
  related: ['arbeitszeugnis', 'arbeitszeugnis-formulierungen', 'zeugnisgenerator'],
  sources: ['zg_gewo109', 'zg_bag_227_11'],
  de: {
    slug: 'qualifiziertes-arbeitszeugnis', nav: 'Qualifiziertes Zeugnis', card: 'Prüfen, ob Ihr Zeugnis alle Pflichtangaben enthält und was fehlt.',
    title: 'Qualifiziertes Arbeitszeugnis 2026: Pflichtangaben prüfen',
    description: 'Qualifiziertes Arbeitszeugnis prüfen: sechs Fragen zeigen, ob Dauer, Tätigkeit, Leistung, Verhalten und Unterschrift drinstehen und was Sie nachfordern.',
    h1: 'Qualifiziertes Arbeitszeugnis: Ist alles drin, was hineingehört?',
    intro: 'Ein qualifiziertes Arbeitszeugnis bewertet nicht nur, was Sie getan haben, sondern auch wie. Gehen Sie Ihr Zeugnis Punkt für Punkt durch: Der Rechner zeigt, welche Pflichtangaben fehlen.',
    resume: () => '§ 109 GewO kennt zwei Arten von Zeugnissen. Das einfache Zeugnis enthält mindestens Angaben zu Art und Dauer der Tätigkeit. Das qualifizierte Zeugnis erstreckt sich darüber hinaus auf Leistung und Verhalten im Arbeitsverhältnis, und zwar auf Ihr Verlangen: Der Arbeitgeber muss es nicht von sich aus ausstellen, Sie müssen es fordern. Für Bewerbungen ist das qualifizierte Zeugnis der Normalfall, ein einfaches Zeugnis fällt Personalern als Lücke auf. Das Zeugnis ist schriftlich zu erteilen; elektronisch nur, wenn Sie einwilligen. Es muss klar und verständlich formuliert sein. Fehlt eine Pflichtangabe, ist das Zeugnis unvollständig, und Sie können ein berichtigtes verlangen. Was über das Gesetz hinausgeht, etwa eine Schlussformel mit Dank, gehört nicht zum Pflichtinhalt. Ausstellungsdatum und Briefkopf sind üblich und erleichtern die Prüfung, stehen aber nicht ausdrücklich im Gesetz.',
    faqs: () => [
      { q: 'Muss ich das qualifizierte Zeugnis ausdrücklich verlangen?', a: 'Ja. Nach § 109 Abs. 1 GewO enthält das Zeugnis mindestens Art und Dauer der Tätigkeit; Angaben zu Leistung und Verhalten kommen hinzu, wenn Sie es verlangen. Schreiben Sie deshalb in Ihre Anfrage ausdrücklich „qualifiziertes Arbeitszeugnis“. In der Praxis stellen die meisten Arbeitgeber ohnehin ein qualifiziertes aus, rechtlich sicher sind Sie aber nur mit der klaren Bitte.' },
      { q: 'Wann ist ein einfaches Zeugnis besser als ein qualifiziertes?', a: 'Wenn die Bewertung schlecht ausfallen würde und Sie lieber keine Note zeigen. Bei sehr kurzen Arbeitsverhältnissen kann ein einfaches Zeugnis ehrlicher wirken. Für die meisten Bewerbungen bleibt aber das qualifizierte Zeugnis der Standard, weil ein einfaches Zeugnis die Frage aufwirft, warum die Bewertung fehlt. Sie entscheiden, welches Sie verlangen.' },
      { q: 'Was tue ich, wenn im Zeugnis die Tätigkeitsbeschreibung zu knapp ist?', a: 'Die Art der Tätigkeit ist Pflichtinhalt. Ein Satz wie „war als Sachbearbeiterin tätig“ sagt einem neuen Arbeitgeber wenig. Listen Sie Ihre wichtigsten Aufgaben, Verantwortung und Projekte auf und bitten Sie schriftlich um Ergänzung. Je genauer Ihr Vorschlag ist, desto leichter fällt es dem Arbeitgeber, ihn zu übernehmen.' },
      { q: 'Muss das Zeugnis unterschrieben sein?', a: 'Ja, wenn es in Papierform erteilt wird: Das Gesetz verlangt ein schriftliches Zeugnis, und dazu gehört die eigenhändige Unterschrift einer Person, die für den Arbeitgeber zeichnen darf. Elektronisch geht es nach § 109 Abs. 3 GewO nur mit Ihrer Einwilligung. Ein ungezeichnetes Ausdruck-Zeugnis können Sie zurückgeben und ein unterschriebenes verlangen.' },
    ],
    body: (H) => `
<h2>Checkliste für das qualifizierte Arbeitszeugnis</h2>
<p>Der Rechner fragt diese Punkte ab:</p>
${liste(H)}
<p>Die ersten fünf ergeben sich aus ${H.src('zg_gewo109')}: Art und Dauer der Tätigkeit sind der Mindestinhalt, Leistung und Verhalten machen das Zeugnis qualifiziert, und die Schriftform folgt aus dem Wort „schriftlich“ in Absatz 1 und der Ausnahme für die elektronische Form in Absatz 3. Der letzte Punkt ist Praxis. Fehlt eine Beurteilung von Leistung oder Verhalten, ist Ihr Zeugnis nur ein einfaches, auch wenn es lang ist.</p>
<h2>Leistung und Verhalten: zwei getrennte Bewertungen</h2>
<p>Die Leistung beschreibt, wie Sie gearbeitet haben: Fachwissen, Arbeitsweise, Ergebnisse und die zusammenfassende Note. Das Verhalten beschreibt, wie Sie mit Vorgesetzten, Kollegen und gegebenenfalls Kunden umgegangen sind. Beides gehört hinein; ein Zeugnis, das nur die Leistung lobt und zum Verhalten schweigt, lässt Leser vermuten, dass es dort Probleme gab. Welche Note in den Sätzen steckt, entschlüsselt die Seite ${H.a('arbeitszeugnis', 'Arbeitszeugnis')}, einzelne Wendungen erklären die ${H.a('arbeitszeugnis-formulierungen', 'Formulierungen')}.</p>
<h2>Was nicht hineingehört</h2>
<p>Das Gesetz verlangt Angaben zu Art und Dauer, Leistung und Verhalten, nicht mehr. Erwähnt das Zeugnis Privates, etwa Krankheiten, oder Dinge außerhalb der Arbeit, fragen Sie nach dem Grund und bitten um Streichung. Auch persönliche Empfindungen wie Dank oder Bedauern sind kein Pflichtinhalt, wie das Bundesarbeitsgericht entschieden hat (${H.src('zg_bag_227_11')}). Steht etwas im Zeugnis, das dort nicht hingehört, verlangen Sie ebenso eine Berichtigung wie bei einer fehlenden Angabe. Sollen Sie den Text selbst vorschlagen, hilft der ${H.a('zeugnisgenerator', 'Zeugnisgenerator')} beim ersten Entwurf.</p>`,
  },
  en: {
    slug: 'qualified-reference', nav: 'Qualified reference', card: 'Check whether your reference has every mandatory item and what is missing.',
    title: 'Qualified reference Germany 2026: check the must-haves',
    description: 'Check a qualified German reference (qualifiziertes Arbeitszeugnis): six questions show whether length, duties, performance, conduct and signature are there.',
    h1: 'Qualified reference in Germany: is everything in it that must be?',
    intro: 'A qualified reference (qualifiziertes Arbeitszeugnis) rates not only what you did but how well. Go through yours point by point: the calculator shows which mandatory items are missing.',
    resume: () => '§ 109 of the Trade Regulation Act (GewO) knows two kinds of reference. A simple reference states at least the type and length of the work. A qualified reference also covers performance and conduct, and does so at your request: the employer does not have to issue one unprompted, you have to ask for it. For job applications the qualified reference is the norm, and a simple one strikes recruiters as a gap. The reference must be given in writing; electronically only if you consent. It must be clear and understandable. If a mandatory item is missing, the reference is incomplete and you can demand a corrected one. Anything beyond the statute, such as a closing line with thanks, is not mandatory content. The date of issue and a letterhead are customary and make it easier to verify, but the statute does not expressly require them.',
    faqs: () => [
      { q: 'Do I have to ask expressly for a qualified reference?', a: 'Yes. Under § 109(1) GewO the reference contains at least the type and length of the work; performance and conduct are added if you ask. So write “qualifiziertes Arbeitszeugnis” in your request. In practice most employers issue a qualified one anyway, but only a clear request makes you legally safe.' },
      { q: 'When is a simple reference better than a qualified one?', a: 'When the assessment would be poor and you would rather not show a grade. For very short jobs, a simple reference can also look more honest. For most applications, though, the qualified reference stays the standard, because a simple one raises the question of why the assessment is missing. You decide which one to ask for.' },
      { q: 'What can I do if the job description in my reference is too thin?', a: 'The type of work is mandatory content. A line such as “worked as a clerk” tells a new employer very little. List your main duties, responsibilities and projects and ask in writing for them to be added. The more precise your proposal, the easier it is for the employer to accept it.' },
      { q: 'Does the reference have to be signed?', a: 'Yes, if it is issued on paper: the statute requires a written reference, which means a handwritten signature by someone authorised to sign for the employer. Electronic form is only allowed with your consent under § 109(3) GewO. You can hand back an unsigned printout and ask for a signed one.' },
    ],
    body: (H) => `
<h2>Checklist for a qualified reference</h2>
<p>The calculator asks about these items:</p>
${liste(H)}
<p>The first five follow from ${H.src('zg_gewo109')}: type and length of the work are the minimum, performance and conduct make the reference qualified, and the written form follows from the word “schriftlich” in subsection 1 and the exception for electronic form in subsection 3. The last item is customary practice. If there is no assessment of performance or conduct, your reference is only a simple one, however long it is.</p>
<h2>Performance and conduct: two separate assessments</h2>
<p>Performance describes how you worked: expertise, work style, results and the summarising grade. Conduct describes how you dealt with managers, colleagues and, where relevant, customers. Both belong in it; a reference that praises performance but says nothing about conduct makes readers suspect problems there. The grade hidden in the sentences is decoded on the ${H.a('arbeitszeugnis', 'job reference')} page, and single phrases are explained under ${H.a('arbeitszeugnis-formulierungen', 'reference wording')}.</p>
<h2>What does not belong in it</h2>
<p>The statute requires the type and length of the work, performance and conduct, and nothing more. If the reference mentions private matters such as illness, or things outside work, ask why and request their removal. Personal feelings such as thanks or regret are not mandatory content either, as the Federal Labour Court has ruled (${H.src('zg_bag_227_11')}). If something is in the reference that should not be, ask for a correction just as you would for a missing item. If you are asked to propose the text yourself, the ${H.a('zeugnisgenerator', 'reference generator')} helps with a first draft.</p>`,
  },
});
