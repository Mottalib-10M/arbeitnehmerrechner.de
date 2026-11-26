/** Sonderurlaub bei Todesfall : § 616 BGB (aucun nombre de jours), § 29 TVöD et TV-L (2 jours pour conjoint, enfant, parent). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const S = (H: Helpers) => H.P.sonderurlaub;
export default defineGuide({
  id: 'sonderurlaub-todesfall', group: 'urlaub', order: 11, tool: 'mini', mini: 'sonderurlaub',
  related: ['bildungsurlaub', 'resturlaub', 'lohnfortzahlung', 'bundesurlaubsgesetz'],
  sources: ['ur_bgb616', 'ur_tvoed29', 'ur_tvl29'],
  de: {
    slug: 'sonderurlaub-todesfall', nav: 'Sonderurlaub bei Todesfall', card: 'Bezahlte freie Tage beim Tod eines Angehörigen: Gesetz, TVöD und TV-L.',
    title: 'Sonderurlaub bei Todesfall 2026: Tage nach TVöD, TV-L, BGB',
    description: 'Sonderurlaub bei Todesfall: wie viele bezahlte freie Tage beim Tod von Ehepartner, Kind, Eltern oder Geschwistern? Nach Gesetz, TVöD und TV-L, sofort.',
    h1: 'Sonderurlaub bei Todesfall: wie viele Tage frei?',
    intro: 'Sonderurlaub bei Todesfall: Stirbt ein naher Angehöriger, stehen Ihnen je nach Regelung bezahlte freie Tage zu. Wählen Sie, was für Ihr Arbeitsverhältnis gilt und wer gestorben ist: Der Rechner nennt die Tage.',
    resume: (H) => `Feste Tage stehen im Tarifvertrag oder im Arbeitsvertrag: Das Gesetz selbst nennt keine Zahl. Das Bürgerliche Gesetzbuch sichert in § 616 nur den Lohn, wenn Sie für eine verhältnismäßig nicht erhebliche Zeit ohne Ihr Verschulden aus einem persönlichen Grund an der Arbeit gehindert sind. Ein Trauerfall in der engsten Familie und die Beerdigung sind ein solcher Grund, wie viele Tage es sind, sagt das Gesetz aber nicht. Konkrete Zahlen stehen in Tarifverträgen und Arbeitsverträgen. Im öffentlichen Dienst gewähren TVöD und TV-L in § 29 jeweils ${H.num(S(H).tarif_tod_tage)} Arbeitstage bezahlte Arbeitsbefreiung beim Tod des Ehegatten oder eingetragenen Lebenspartners, eines Kindes oder eines Elternteils. Für Geschwister, Großeltern oder Schwiegereltern gibt es dort keinen festen Anspruch, der Arbeitgeber kann aber in sonstigen dringenden Fällen bis zu ${H.num(S(H).tarif_ermessen_max_tage)} Arbeitstage mit Entgelt gewähren. Brauchen Sie mehr Zeit, nehmen Sie Erholungsurlaub oder bitten um unbezahlte Freistellung.`,
    faqs: (H) => [
      { q: 'Muss ich den Tod eines Angehörigen nachweisen?', a: 'Der Arbeitgeber darf einen Nachweis verlangen, etwa die Sterbeurkunde oder die Traueranzeige. Viele Arbeitgeber verzichten darauf. Sagen Sie so früh wie möglich Bescheid, dass und wie lange Sie fehlen, am besten schriftlich, und reichen Sie den Nachweis nach, wenn er verlangt wird. Das schützt Sie vor dem Vorwurf, unentschuldigt gefehlt zu haben.' },
      { q: 'Kann mein Arbeitsvertrag § 616 BGB ausschließen?', a: 'Viele Arbeitsverträge schließen die Lohnfortzahlung nach § 616 ganz aus oder ersetzen sie durch eine Liste mit festen Tagen. Ob ein vollständiger Ausschluss in einem Formularvertrag wirksam ist, ist umstritten. Lesen Sie Ihren Vertrag: Steht dort eine Liste, gilt in der Regel diese. Steht nichts, bleibt es bei der gesetzlichen Regel ohne feste Zahl.' },
      { q: 'Zählen die freien Tage vom Todestag oder vom Tag der Beerdigung an?', a: `Der TVöD und der TV-L nennen ${H.num(S(H).tarif_tod_tage)} Arbeitstage aus Anlass des Todesfalls, ohne einen bestimmten Tag vorzuschreiben. In der Praxis werden sie für die Tage rund um die Beerdigung und die Erledigungen genommen. Sprechen Sie die Lage der Tage mit Ihrem Arbeitgeber ab. Fällt der Anlass auf einen freien Tag, entsteht kein Ersatztag.` },
      { q: 'Gibt es Sonderurlaub auch für Beamte?', a: 'Ja, aber nach eigenen Vorschriften: Bundesbeamte nach der Sonderurlaubsverordnung des Bundes, Landesbeamte nach den Urlaubsverordnungen ihres Landes. Die Zahl der Tage kann vom TVöD abweichen. Der Rechner deckt nur Arbeitnehmer ab: Arbeitsverträge ohne Tarif, den TVöD für Bund und Kommunen und den TV-L für die Länder.' },
    ],
    body: (H) => `
<h2>Sonderurlaub bei Todesfall im öffentlichen Dienst</h2>
<p>Nach § 29 Abs. 1 Buchst. b ${H.src('ur_tvoed29', 'TVöD')} und ${H.src('ur_tvl29', 'TV-L')} werden Beschäftigte beim Tod der Ehegattin oder des Ehegatten, der eingetragenen Lebenspartnerin oder des Lebenspartners, eines Kindes oder eines Elternteils für ${H.num(S(H).tarif_tod_tage)} Arbeitstage unter Fortzahlung des Entgelts freigestellt. Der TVöD nennt in seiner aktuellen Fassung (Lesefassung des Bundesinnenministeriums, Stand ${H.date(S(H).tvoed_stand)}) zusätzlich die Lebensgefährtin oder den Lebensgefährten, mit dem Sie in ehe- oder lebenspartnerschaftsähnlicher Gemeinschaft leben; der TV-L nennt sie nicht. Die Aufzählung ist abschließend. Bei anderen Angehörigen hilft § 29 Abs. 3: In sonstigen dringenden Fällen kann der Arbeitgeber bis zu ${H.num(S(H).tarif_ermessen_max_tage)} Arbeitstage mit Entgelt gewähren. Das ist eine Ermessensentscheidung, kein Anspruch, wird aber für die Beerdigung von Geschwistern oder Großeltern häufig genutzt.</p>
${H.table(['Verstorben', 'Gesetz (§ 616 BGB)', 'TVöD / TV-L'], [
  ['Ehepartner, Lebenspartner', 'keine feste Zahl', `${H.num(S(H).tarif_tod_tage)} Tage`],
  ['Lebensgefährte (unverheiratet, gemeinsamer Haushalt)', 'keine feste Zahl', `TVöD: ${H.num(S(H).tarif_tod_tage)} Tage; TV-L: bis ${H.num(S(H).tarif_ermessen_max_tage)} Tage nach Ermessen`],
  ['Kind', 'keine feste Zahl', `${H.num(S(H).tarif_tod_tage)} Tage`],
  ['Mutter oder Vater', 'keine feste Zahl', `${H.num(S(H).tarif_tod_tage)} Tage`],
  ['Geschwister, Großeltern, Schwiegereltern', 'keine feste Zahl', `bis ${H.num(S(H).tarif_ermessen_max_tage)} Tage nach Ermessen`],
], 'Bezahlte Freistellung beim Tod eines Angehörigen', ['l', 'l', 'l'])}
<h2>Ohne Tarifvertrag: die Regel des § 616 BGB</h2>
<p>${H.src('ur_bgb616')} verpflichtet den Arbeitgeber, den Lohn weiterzuzahlen, wenn Sie für eine verhältnismäßig nicht erhebliche Zeit durch einen in Ihrer Person liegenden Grund ohne Ihr Verschulden an der Arbeit gehindert sind. Das Gesetz nennt keine Tageszahl. Entscheidend sind die Umstände: wie nah der Angehörige stand, ob Sie die Beerdigung organisieren und wie weit Sie reisen müssen. Leistungen, die Sie für diese Zeit von einer Kranken- oder Unfallversicherung erhalten, werden angerechnet.</p>
<h2>Wenn die freien Tage nicht reichen</h2>
<p>Für längere Abwesenheit nehmen Sie Erholungsurlaub, den der Arbeitgeber nach Ihren Wünschen festlegen muss, wenn keine dringenden betrieblichen Gründe entgegenstehen. Wer nach einem Todesfall psychisch nicht arbeiten kann, kann sich krankschreiben lassen; dann gelten die Regeln der ${H.a('lohnfortzahlung', 'Lohnfortzahlung im Krankheitsfall')}.</p>`,
  },
  en: {
    slug: 'bereavement-leave', nav: 'Bereavement leave', card: 'Paid days off when a relative dies: statute, TVöD and TV-L.',
    title: 'Bereavement leave Germany 2026: days under TVöD, TV-L, BGB',
    description: 'Bereavement leave in Germany: how many paid days off when a spouse, child, parent or sibling dies? Under the Civil Code, TVöD and TV-L, answered at once.',
    h1: 'Bereavement leave in Germany: how many days off?',
    intro: 'Bereavement leave in Germany (Sonderurlaub bei Todesfall): when a close relative dies, you may get paid days off depending on the rules that apply to you. Choose your rules and who has died: the calculator shows the days.',
    resume: (H) => `Fixed days come from a collective agreement or your contract: the statute itself gives no number. § 616 of the Civil Code only keeps your pay when you are prevented from working for a relatively short time, through no fault of yours, by a personal reason. A death in your immediate family and the funeral are such a reason, but the statute does not say how many days that means. Concrete numbers are in collective agreements and employment contracts. In the public sector, § 29 of both the TVöD and the TV-L grants ${H.num(S(H).tarif_tod_tage)} working days of paid leave on the death of a spouse or registered civil partner, a child or a parent. Siblings, grandparents and parents-in-law carry no fixed right there, but in other urgent cases the employer may grant up to ${H.num(S(H).tarif_ermessen_max_tage)} working days with pay. If you need more time, take holiday or ask for unpaid leave.`,
    faqs: (H) => [
      { q: 'Do I have to prove that a relative has died?', a: 'The employer may ask for proof, such as the death certificate or the funeral notice. Many employers do not. Tell your employer as early as possible that you will be absent and for how long, ideally in writing, and provide the proof if asked. That protects you from being accused of unauthorised absence.' },
      { q: 'Can my contract exclude § 616 of the Civil Code?', a: 'Many contracts exclude continued pay under § 616 altogether or replace it with a list of fixed days. Whether a complete exclusion in a standard-form contract is valid is disputed. Read your contract: if it contains a list, that list usually applies. If it says nothing, the statutory rule without a fixed number remains.' },
      { q: 'Do the days count from the death or from the funeral?', a: `The TVöD and TV-L grant ${H.num(S(H).tarif_tod_tage)} working days on the occasion of the death without naming a particular day. In practice they are taken around the funeral and the paperwork. Agree the timing with your employer. If the occasion falls on a day off, you do not get a replacement day.` },
      { q: 'Do civil servants get bereavement leave?', a: 'Yes, under their own rules: federal civil servants under the federal special-leave ordinance, state civil servants under their state’s leave ordinances. The number of days may differ from the TVöD. The calculator covers employees only: contracts without a collective agreement, the TVöD for federal and local government and the TV-L for the states.' },
    ],
    body: (H) => `
<h2>Bereavement leave in the German public sector</h2>
<p>Under § 29(1)(b) of the ${H.src('ur_tvoed29', 'TVöD')} and the ${H.src('ur_tvl29', 'TV-L')}, employees are released for ${H.num(S(H).tarif_tod_tage)} working days with pay on the death of a spouse or registered civil partner, a child or a parent. The current TVöD (reading version of the Federal Ministry of the Interior, as of ${H.date(S(H).tvoed_stand)}) also names the partner you live with in a marriage-like relationship; the TV-L does not. The list is exhaustive. For other relatives § 29(3) helps: in other urgent cases the employer may grant up to ${H.num(S(H).tarif_ermessen_max_tage)} working days with pay. That is a discretionary decision, not a right, but it is often used for the funeral of a sibling or grandparent.</p>
${H.table(['Who has died', 'Statute (§ 616 BGB)', 'TVöD / TV-L'], [
  ['Spouse, civil partner', 'no fixed number', `${H.num(S(H).tarif_tod_tage)} days`],
  ['Unmarried partner you live with', 'no fixed number', `TVöD: ${H.num(S(H).tarif_tod_tage)} days; TV-L: up to ${H.num(S(H).tarif_ermessen_max_tage)} days at discretion`],
  ['Child', 'no fixed number', `${H.num(S(H).tarif_tod_tage)} days`],
  ['Mother or father', 'no fixed number', `${H.num(S(H).tarif_tod_tage)} days`],
  ['Sibling, grandparent, parent-in-law', 'no fixed number', `up to ${H.num(S(H).tarif_ermessen_max_tage)} days at discretion`],
], 'Paid leave when a relative dies', ['l', 'l', 'l'])}
<h2>Without a collective agreement: the rule in § 616 BGB</h2>
<p>${H.src('ur_bgb616')} obliges the employer to keep paying you if you are prevented from working for a relatively short time by a reason relating to you personally and through no fault of yours. It names no number of days. What matters is the circumstances: how close the relative was, whether you are organising the funeral and how far you must travel. Benefits you receive for that time from health or accident insurance are set off.</p>
<h2>When the days off are not enough</h2>
<p>For a longer absence, take holiday, which the employer must schedule as you wish unless urgent operational reasons stand in the way. If you are unable to work for psychological reasons after a death, a doctor can sign you off sick; the rules on ${H.a('lohnfortzahlung', 'sick pay from the employer')} then apply.</p>`,
  },
});
