/** Betriebsrat : seuil (§ 1 BetrVG), nombre de membres (§ 9), membres libérés (§ 38 Abs. 1). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const B = (H: Helpers) => H.P.br;
export default defineGuide({
  id: 'betriebsrat', group: 'zeit', order: 24, tool: 'mini', mini: 'betriebsrat',
  related: ['arbeitszeitgesetz', 'ueberstunden', 'kuendigungsschutzgesetz', 'abmahnung'],
  sources: ['betrvg1', 'ze_betrvg9', 'ze_betrvg38'],
  de: {
    slug: 'betriebsrat', nav: 'Betriebsrat', card: 'Wie viele Mitglieder Ihr Betriebsrat hat und wie viele davon ganz freigestellt werden.',
    title: 'Betriebsrat 2026: Größe und Freistellungen nach Belegschaft',
    description: 'Betriebsrat im Betrieb: ab wann er gewählt werden kann, wie viele Mitglieder er bei Ihrer Belegschaft hat und wie viele ganz freigestellt sind, nach dem BetrVG.',
    h1: 'Betriebsrat: wie groß, wie viele freigestellt?',
    intro: 'Die Größe des Betriebsrats und die Zahl der freigestellten Mitglieder hängen allein an der Zahl der Beschäftigten. Geben Sie sie ein: Der Rechner nennt beides.',
    resume: (H) => `Ein Betriebsrat kann in jedem Betrieb gewählt werden, der in der Regel mindestens ${H.num(H.P.basis.br_min_waehler)} ständige wahlberechtigte Arbeitnehmer hat, von denen ${H.num(H.P.basis.br_min_waehlbar)} wählbar sind. Eine Pflicht, einen Betriebsrat zu haben, gibt es nicht: Die Belegschaft entscheidet, ob sie wählt. Wie groß er wird, legt § 9 Betriebsverfassungsgesetz in Stufen fest. In kleinen Betrieben besteht er aus einer Person, ab ${H.num(B(H).mitglieder[1][0])} Wahlberechtigten aus ${H.num(B(H).mitglieder[1][1])} Mitgliedern, ab ${H.num(B(H).mitglieder[2][0])} aus ${H.num(B(H).mitglieder[2][1])}, und so weiter bis zu ${H.num(B(H).mitglieder.at(-1)[1])} Mitgliedern ab ${H.num(B(H).mitglieder.at(-1)[0])} Arbeitnehmern; darüber kommen je angefangene ${H.num(B(H).mitglieder_block)} weitere ${H.num(B(H).mitglieder_plus)} hinzu. Ab ${H.num(B(H).frei[0][0])} Arbeitnehmern wird mindestens ein Mitglied ganz von der Arbeit freigestellt, mit weiteren Freistellungen bei wachsender Belegschaft. Freistellungen können auch als Teilfreistellungen erfolgen, und ein Tarifvertrag oder eine Betriebsvereinbarung kann andere Regeln treffen. Der Rechner zeigt die gesetzlichen Mindestwerte.`,
    faqs: (H) => [
      { q: 'Wer zählt bei der Größe des Betriebsrats mit?', a: 'In den beiden untersten Stufen zählen nur die wahlberechtigten Arbeitnehmer, darüber alle Arbeitnehmer des Betriebs. Maßgeblich ist die Zahl, die in der Regel beschäftigt ist, nicht ein zufälliger Stichtag mit Aushilfen oder Lücken. Eine anteilige Gewichtung von Teilzeitkräften wie beim Kündigungsschutzgesetz sieht § 9 nicht vor; im Zweifel klärt der Wahlvorstand, wer mitzählt.' },
      { q: 'Was bedeutet freigestellt?', a: `Ein ganz freigestelltes Mitglied ist von seiner bisherigen Arbeit befreit und widmet seine Arbeitszeit dem Betriebsrat. Die Zahlen in § 38 sind Mindestzahlen für Betriebe ab ${H.num(B(H).frei[0][0])} Arbeitnehmern. Statt ganzer Freistellungen sind auch Teilfreistellungen möglich, die zusammen den Umfang der vollen Freistellungen nicht überschreiten dürfen. Ein Tarifvertrag oder eine Betriebsvereinbarung kann anderes regeln.` },
      { q: 'Kann der Arbeitgeber die Wahl eines Betriebsrats verhindern?', a: 'Nein. Ob ein Betriebsrat gewählt wird, entscheidet allein die Belegschaft, wenn die Mindestzahl erreicht ist. Wer eine Wahl anstoßen will, sollte sich früh beraten lassen, etwa bei einer Gewerkschaft, weil das Wahlverfahren genaue Formvorschriften hat. Prüfen Sie vorher mit dem Rechner, ob die Mindestzahl erreicht ist und wie groß das Gremium wird.' },
      { q: `Hat ein Betrieb mit weniger als ${H.num(H.P.basis.br_min_waehler)} Beschäftigten Mitbestimmung?`, a: 'Nein, nicht über einen Betriebsrat. Die Rechte aus dem Arbeitsvertrag und den Gesetzen gelten trotzdem: Urlaub, Lohnfortzahlung, Arbeitszeitgrenzen und Kündigungsfristen. Welche davon in Ihrem Fall gelten, zeigt der Rechte-Check auf der Startseite, abhängig von der Größe des Betriebs und davon, wie lange Sie schon dort arbeiten.' },
    ],
    body: (H) => `
<h2>Betriebsrat: Größe nach § 9 BetrVG</h2>
<p>Die Stufen von ${H.src('ze_betrvg9')} beginnen bei ${H.num(B(H).mitglieder[0][0])} wahlberechtigten Arbeitnehmern. Alle Stufen ergeben eine ungerade Zahl von Mitgliedern.</p>
${H.table(['Arbeitnehmer', 'Mitglieder', 'Ganz freigestellt'], (B(H).beispiele as number[]).map((n) => [H.num(n), H.num(H.M.brMitglieder(n)), H.num(H.M.brFreistellungen(n))]), 'Beispiele nach §§ 9 und 38 BetrVG', ['r', 'r', 'r'])}
<h2>Freistellungen nach § 38 BetrVG</h2>
<p>${H.src('ze_betrvg38')} legt Mindestzahlen fest: ein Mitglied ab ${H.num(B(H).frei[0][0])} Arbeitnehmern, zwei ab ${H.num(B(H).frei[1][0])}, drei ab ${H.num(B(H).frei[2][0])} und so weiter bis zwölf; über ${H.num(B(H).frei_ab)} Arbeitnehmer kommt je angefangene ${H.num(B(H).frei_block)} ein weiteres hinzu. Mehrere Teilfreistellungen dürfen zusammen den Umfang der vollen Freistellungen nicht überschreiten.</p>
<h2>Ab wann ein Betriebsrat möglich ist</h2>
<p>Nach ${H.src('betrvg1')} braucht es mindestens ${H.num(H.P.basis.br_min_waehler)} ständige wahlberechtigte Arbeitnehmer, davon ${H.num(H.P.basis.br_min_waehlbar)} wählbar. Gibt es einen Betriebsrat, wirkt er bei vielen Fragen mit, die auf dieser Website vorkommen, von der Arbeitszeit bis zur Kündigung. Wie die Grenzen der Arbeitszeit aussehen, zeigt die Seite ${H.a('arbeitszeitgesetz', 'Arbeitszeitgesetz')}.</p>`,
  },
  en: {
    slug: 'works-council', nav: 'Works council', card: 'How many members your works council has and how many are released from work full-time.',
    title: 'Works council Germany 2026: size and full-time releases',
    description: 'Works council (Betriebsrat) in Germany: when it can be elected, how many members it has for your workforce and how many are released full-time. Per BetrVG.',
    h1: 'Works council: how big, how many released?',
    intro: 'The size of a German works council (Betriebsrat) and the number of members released from work depend only on headcount. Enter it: the calculator shows both.',
    resume: (H) => `A works council can be elected in any establishment that normally has at least ${H.num(H.P.basis.br_min_waehler)} permanent employees entitled to vote, ${H.num(H.P.basis.br_min_waehlbar)} of whom are eligible to stand. There is no obligation to have one: the workforce decides whether to hold an election. Its size is set in steps by § 9 of the Works Constitution Act. In small establishments it is a single person, from ${H.num(B(H).mitglieder[1][0])} voters it has ${H.num(B(H).mitglieder[1][1])} members, from ${H.num(B(H).mitglieder[2][0])} it has ${H.num(B(H).mitglieder[2][1])}, and so on up to ${H.num(B(H).mitglieder.at(-1)[1])} members from ${H.num(B(H).mitglieder.at(-1)[0])} employees; beyond that, ${H.num(B(H).mitglieder_plus)} more are added for each further started block of ${H.num(B(H).mitglieder_block)}. From ${H.num(B(H).frei[0][0])} employees at least one member is released from work full-time, with more releases as the workforce grows. Releases can also be partial, and a collective or works agreement may set other rules.`,
    faqs: (H) => [
      { q: 'Who counts towards the size of the works council?', a: 'In the two lowest steps only employees entitled to vote count; above that, all employees of the establishment. What matters is the number normally employed, not a random day with temps or gaps. § 9 does not provide for weighting part-timers as the Protection against Dismissal Act does; if in doubt, the election committee decides who counts.' },
      { q: 'What does released from work mean?', a: `A member released full-time is freed from their previous job and spends their working time on works council business. The figures in § 38 are minimums for establishments from ${H.num(B(H).frei[0][0])} employees. Partial releases are possible instead of full ones, as long as together they do not exceed the full releases. A collective or works agreement may provide otherwise.` },
      { q: 'Can the employer prevent a works council election?', a: 'No. Once the minimum number is reached, only the workforce decides whether a works council is elected. If you want to start an election, get advice early, for example from a trade union, because the election procedure has detailed formal rules. Check first with the calculator whether the minimum is reached and how big the council will be.' },
      { q: `Is there co-determination with fewer than ${H.num(H.P.basis.br_min_waehler)} employees?`, a: 'Not through a works council. Your rights under your contract and the law still apply: holiday, sick pay, working-time limits and notice periods. The rights check on the home page shows which of them apply to you, based on the size of the business and how long you have worked there.' },
    ],
    body: (H) => `
<h2>Works council size under § 9 BetrVG</h2>
<p>The steps of ${H.src('ze_betrvg9')} start at ${H.num(B(H).mitglieder[0][0])} employees entitled to vote. Every step gives an odd number of members.</p>
${H.table(['Employees', 'Members', 'Released full-time'], (B(H).beispiele as number[]).map((n) => [H.num(n), H.num(H.M.brMitglieder(n)), H.num(H.M.brFreistellungen(n))]), 'Examples under §§ 9 and 38 BetrVG', ['r', 'r', 'r'])}
<h2>Releases under § 38 BetrVG</h2>
<p>${H.src('ze_betrvg38')} sets minimum numbers: one member from ${H.num(B(H).frei[0][0])} employees, two from ${H.num(B(H).frei[1][0])}, three from ${H.num(B(H).frei[2][0])} and so on up to twelve; above ${H.num(B(H).frei_ab)} employees one more is added for each further started block of ${H.num(B(H).frei_block)}. Several partial releases together may not exceed the extent of the full releases.</p>
<h2>When a works council is possible</h2>
<p>Under ${H.src('betrvg1')} there must be at least ${H.num(H.P.basis.br_min_waehler)} permanent employees entitled to vote, ${H.num(H.P.basis.br_min_waehlbar)} of them eligible to stand. Where there is a works council, it has a say in many of the questions on this website, from working hours to dismissal. The page on the ${H.a('arbeitszeitgesetz', 'Working Hours Act')} shows the limits on working time.</p>`,
  },
});
