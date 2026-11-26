/** Page du thème Zeugnis/Abmahnung : sources et lectures dans data/params/zeugnis.json. */
import { defineGuide, type Helpers } from '../lib/guide-types';
const teile = (H: Helpers) => {
  const de = H.lang === 'de', f = H.M.zeugnisDaten().formulierungen;
  const n = (t: string) => H.num(f.filter((x) => x.teil === t).length);
  return de ? `Die Bibliothek enthält ${n('leistung')} Sätze zur Leistung, ${n('arbeitsweise')} zur Arbeitsweise, ${n('fachwissen')} zum Fachwissen, ${n('verhalten')} zum Verhalten und ${n('schluss')} Schlusssätze.` : `The library holds ${n('leistung')} sentences on performance, ${n('arbeitsweise')} on work style, ${n('fachwissen')} on expertise, ${n('verhalten')} on conduct and ${n('schluss')} closing lines.`;
};
export default defineGuide({
  id: 'arbeitszeugnis-formulierungen', group: 'zeugnis', order: 5, tool: 'mini', mini: 'formulierung',
  related: ['arbeitszeugnis', 'zeugnisgenerator', 'qualifiziertes-arbeitszeugnis'],
  sources: ['zg_gewo109', 'zg_bag_584_13'],
  de: {
    slug: 'arbeitszeugnis-formulierungen', nav: 'Zeugnis-Formulierungen', card: 'Einen Satz aus Ihrem Zeugnis wählen und lesen, was Personaler darin sehen.',
    title: 'Arbeitszeugnis Formulierungen 2026: Bedeutung jedes Satzes',
    description: 'Arbeitszeugnis Formulierungen nachschlagen: Satz wählen, Bedeutung und Notenstufe sehen, zu Leistung, Arbeitsweise, Fachwissen, Verhalten und Schluss.',
    h1: 'Arbeitszeugnis Formulierungen: Was bedeutet dieser Satz?',
    intro: 'Manche Formulierungen im Arbeitszeugnis klingen freundlich und sind es nicht. Wählen Sie den Satz aus Ihrem Zeugnis: Sie sehen, wie er üblicherweise gelesen wird und was Sie dagegen tun können.',
    resume: () => 'Die Zeugnissprache hat sich in der Praxis entwickelt, weil ein Zeugnis nach § 109 GewO klar formuliert und wahr sein muss und nach dem Bundesarbeitsgericht im Rahmen der Wahrheit wohlwollend. Negatives wird deshalb selten offen gesagt, sondern über fehlende Verstärkungen ausgedrückt. Entscheidend sind kleine Wörter: „stets“, „voll“ und „vollste“ heben eine Aussage, „im Großen und Ganzen“, „insgesamt“ oder „bemüht“ senken sie. Auch was fehlt, zählt. Wer nur „ordnungsgemäß“ arbeitete, wurde für seinen Einsatz nicht gelobt. Und die Reihenfolge wird gelesen: Werden die Kollegen vor den Vorgesetzten genannt, vermuten viele Leser Spannungen nach oben. Verboten sind Geheimcodes: Das Gesetz untersagt Merkmale und Formulierungen, die etwas anderes aussagen sollen als ihr Wortlaut. Einen Satz mit verstecktem Sinn können Sie streichen lassen. Nur drei Stufen der Leistungsskala hat das Bundesarbeitsgericht selbst eingeordnet; alle übrigen Deutungen auf dieser Seite sind Zeugnispraxis.',
    faqs: () => [
      { q: 'Warum ist „ordnungsgemäß“ im Zeugnis kein Lob?', a: 'Weil der Satz nur sagt, dass die Pflicht erfüllt wurde, nicht wie gut. Ein Zeugnis, das sorgfältige, selbstständige oder besonders effiziente Arbeit beschreibt, wird mit Adjektiven und Verstärkungen geschrieben. Fehlen sie, liest ein Personaler eine eher durchschnittliche oder schwächere Leistung. Bitten Sie in diesem Fall um eine Beschreibung, die zu Ihrer tatsächlichen Arbeitsweise passt.' },
      { q: 'Spielt die Reihenfolge von Vorgesetzten und Kollegen eine Rolle?', a: 'In der Praxis ja. Üblich ist die Reihenfolge Vorgesetzte, Kollegen, Kunden. Werden die Vorgesetzten zuletzt oder gar nicht genannt, deuten das viele Leser als Hinweis auf Konflikte mit der Führung. Ein Gesetz dazu gibt es nicht, aber der Satz soll nach § 109 GewO klar sein. Verlangen Sie die übliche Reihenfolge, wenn es keine Spannungen gab.' },
      { q: 'Kann ich eine doppeldeutige Formulierung streichen lassen?', a: 'Ja. § 109 Abs. 2 GewO verbietet Formulierungen, die den Zweck haben, eine andere als die aus dem Wortlaut ersichtliche Aussage zu treffen. Fordern Sie schriftlich eine Berichtigung und schlagen Sie einen neutralen Satz vor. Ob ein Satz wirklich einen versteckten Sinn hat, ist im Streitfall eine Frage der Auslegung durch das Gericht.' },
      { q: 'Sind die Deutungen dieser Seite verbindlich?', a: 'Nur teilweise. Das Bundesarbeitsgericht hat die Stufen von sehr gut bis befriedigend in der Leistungsbeurteilung ausdrücklich eingeordnet. Die übrigen Bedeutungen sind verbreitete Zeugnispraxis: So lesen viele Personalabteilungen, aber kein Gesetz und kein Urteil schreibt es fest. Nutzen Sie sie als Hinweis darauf, wo Sie nachfragen sollten.' },
    ],
    body: (H) => `
<h2>Arbeitszeugnis Formulierungen nach Zeugnisteilen</h2>
<p>Ein qualifiziertes Zeugnis folgt fast immer derselben Ordnung: Tätigkeit, Fachwissen, Arbeitsweise, Leistung mit der Gesamtnote, Verhalten, Schluss. ${teile(H)} Wählen Sie im Rechner den Satz, der Ihrem am nächsten kommt; kleine Abweichungen im Wortlaut ändern die Deutung meist nicht, fehlende oder zusätzliche Verstärkungen schon.</p>
<h3>Leistung</h3>
<p>Hier sitzt die Note. Das Bundesarbeitsgericht hat die drei oberen Stufen festgelegt (${H.src('zg_bag_584_13')}): „stets zu unserer vollsten Zufriedenheit“, „stets zu unserer vollen Zufriedenheit“, „zu unserer vollen Zufriedenheit“. Auch „stets zu unserer Zufriedenheit“ hat es dem Durchschnitt zugeordnet. Eine Stufe über der vollsten gibt es nach dem Urteil nicht.</p>
<h3>Arbeitsweise und Fachwissen</h3>
<p>Diese Sätze tragen keine eigene Note, sie stützen die Leistungsnote. Stark sind sie mit Zeitwörtern und Steigerungen: stets, jederzeit, äußerst, umfassend. Schwach wirken sie, wenn sie nur das Notwendige oder das Erwartbare beschreiben. Wer eine gute Gesamtnote hat, aber beim Fachwissen nur „das notwendige“ bescheinigt bekommt, erhält ein Zeugnis mit Bruch.</p>
<h3>Verhalten und Schluss</h3>
<p>Beim Verhalten zählen Verstärkung und Reihenfolge der genannten Personen. Beim Schluss gilt: Dank und Bedauern sind ein starkes Signal, aber Sie können sie nicht verlangen. Ein Hinweis, dass Sie auf eigenen Wunsch gehen, ist neutral und hilft bei Bewerbungen. Die Gesamtnote aus mehreren Sätzen rechnet die Seite ${H.a('arbeitszeugnis', 'Arbeitszeugnis')} aus.</p>
<h2>Geheimcodes: was das Gesetz verbietet</h2>
<p>${H.src('zg_gewo109')} verlangt ein klar und verständlich formuliertes Zeugnis ohne Merkmale oder Formulierungen mit verdecktem Sinn. Listen angeblicher Codes kursieren viele; manche Sätze werden tatsächlich misstrauisch gelesen, etwa ein Lob der Geselligkeit an Stelle der Arbeit. Verlangen Sie bei jedem Satz, der Ihnen zweideutig vorkommt, eine neutrale Fassung. Wenn Sie selbst einen Entwurf liefern sollen, beginnen Sie mit dem ${H.a('zeugnisgenerator', 'Zeugnisgenerator')}.</p>`,
  },
  en: {
    slug: 'reference-wording', nav: 'Reference wording', card: 'Pick a sentence from your reference and read what recruiters see in it.',
    title: 'Reference wording Germany 2026: what each phrase means',
    description: 'Look up German reference wording (Zeugnissprache): choose a sentence and see its meaning and grade step, for performance, work style, expertise and conduct.',
    h1: 'German reference wording: what does this sentence mean?',
    intro: 'Some German reference wording sounds friendly and is not. Choose the sentence from your Arbeitszeugnis to see how it is usually read and what you can do about it.',
    resume: () => 'The coded language of German references grew out of practice, because § 109 of the Trade Regulation Act requires clear wording and the truth, and the Federal Labour Court adds that a reference must be kind within the limits of the truth. Negatives are therefore rarely stated openly but expressed through missing intensifiers. Small words carry the weight: “stets” (always), “voll” (full) and “vollste” (fullest) lift a statement, while “im Großen und Ganzen” (on the whole), “insgesamt” (overall) or “bemüht” (tried) lower it. What is left out counts too. If you only worked “ordnungsgemäß” (properly), nobody praised your commitment. Even the order is read: naming colleagues before managers makes many readers suspect friction upwards. Secret codes are banned: the law forbids marks and wording meant to say something other than the plain words, and you can have such a sentence removed. The Federal Labour Court itself has classified only three steps of the performance scale; every other reading on this page is common practice.',
    faqs: () => [
      { q: 'Why is “ordnungsgemäß” not praise in a reference?', a: 'Because the sentence only says that the duty was done, not how well. A reference that describes careful, independent or especially efficient work uses adjectives and intensifiers. Without them, a recruiter reads average or weaker performance. In that case, ask for a description that matches the way you actually worked.' },
      { q: 'Does the order of managers and colleagues matter?', a: 'In practice, yes. The usual order is managers, colleagues, customers. If managers come last or are missing, many readers take it as a hint of conflict with management. No statute governs the order, but § 109 GewO requires clear wording. Ask for the usual order if there was no tension.' },
      { q: 'Can I have an ambiguous phrase struck out?', a: 'Yes. § 109(2) GewO bans wording whose purpose is to convey something other than what the words plainly say. Ask in writing for a correction and propose a neutral sentence. Whether a phrase really carries a hidden meaning is, in a dispute, a question of interpretation for the court.' },
      { q: 'Are the readings on this page binding?', a: 'Only partly. The Federal Labour Court has expressly classified the performance steps from very good to satisfactory. The other meanings are widespread practice: many HR departments read them this way, but no statute or judgment fixes them. Use them as pointers to where you should ask questions.' },
    ],
    body: (H) => `
<h2>German reference wording, part by part</h2>
<p>A qualified German reference almost always follows the same order: duties, expertise, work style, performance with the overall grade, conduct, closing. ${teile(H)} Pick the sentence in the calculator that comes closest to yours; small differences in wording rarely change the reading, but missing or extra intensifiers do.</p>
<h3>Performance</h3>
<p>This is where the grade sits. The Federal Labour Court has fixed the top three steps (${H.src('zg_bag_584_13')}): “stets zu unserer vollsten Zufriedenheit”, “stets zu unserer vollen Zufriedenheit” and “zu unserer vollen Zufriedenheit”. It also placed “stets zu unserer Zufriedenheit” at average. According to the judgment, there is no step above “vollsten”.</p>
<h3>Work style and expertise</h3>
<p>These sentences carry no grade of their own; they support the performance grade. They are strong with time words and superlatives such as stets, jederzeit (at all times), äußerst (extremely) and umfassend (comprehensive). They look weak when they describe only what was necessary or expected. A good overall grade paired with “das notwendige Fachwissen” (the necessary expertise) makes a reference with a crack in it.</p>
<h3>Conduct and closing</h3>
<p>For conduct, the intensifiers and the order of the people named matter. For the closing, thanks and regret send a strong signal, but you cannot demand them. A note that you leave at your own request is neutral and helps with applications. The overall grade from several sentences is worked out on the ${H.a('arbeitszeugnis', 'job reference')} page.</p>
<h2>Secret codes: what the law forbids</h2>
<p>${H.src('zg_gewo109')} requires clear, understandable wording without marks or phrases with a concealed meaning. Many lists of supposed codes circulate; some sentences really are read with suspicion, such as praising someone’s sociability instead of their work. Ask for a neutral version of any sentence that seems ambiguous to you. If you are asked to supply a draft yourself, start with the ${H.a('zeugnisgenerator', 'reference generator')}.</p>`,
  },
});
