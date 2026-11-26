/** Arbeitszeugnis (§ 109 GewO, BAG 9 AZR 584/13) et Abmahnung (BAG 2 AZR 782/11) : contrôles en points, sans calcul monétaire. */
import { P } from './params';
type Formel = { note: number; de: string };
const Z = () => P.zeugnis as { leistung: Formel[]; verhalten: Formel[]; schluss: Array<{ stufe: number; de: string; en: string }>; formulierungen: Array<{ id: number; teil: string; note: number; de: string; sinn_de: string; sinn_en: string }>; pflicht: Array<{ id: string; pflicht: boolean; de: string; en: string }>; noten: { de: string[]; en: string[] }; bag_belegt_bis: number };
export const zeugnisDaten = Z;
/** Note globale = note de la formule de Leistung (échelle de satisfaction) ; signaux faibles si le comportement ou la formule finale décrochent. */
export function zeugnisNote(leistung: number, verhalten: number, schluss: number) {
  const signale: Array<'verhalten' | 'schluss'> = [];
  if (verhalten > leistung) signale.push('verhalten');
  if (leistung <= 2 && schluss >= 3) signale.push('schluss');
  return { note: leistung, verhalten, schluss, signale, bagBelegt: leistung <= Z().bag_belegt_bis };
}
/** Abmahnung : réponses 1 = oui, 2 = non. Points dans l'ordre : konkret, wahr, Pflicht benannt, Kündigung angedroht, verhältnismäßig. */
export const ABMAHNUNG_PUNKTE = ['konkret', 'wahr', 'pflicht', 'warnung', 'verhaeltnis'] as const;
export function abmahnungPruefen(a: Record<(typeof ABMAHNUNG_PUNKTE)[number], number>) {
  const schwach = ABMAHNUNG_PUNKTE.filter((k) => a[k] === 2);
  // Sans menace de conséquences, l'écrit n'a pas la fonction d'avertissement : simple Ermahnung.
  const ermahnung = a.warnung === 2;
  const angreifbar = schwach.some((k) => k !== 'warnung');
  return { schwach, ermahnung, angreifbar, halten: ABMAHNUNG_PUNKTE.length - schwach.length };
}
/** Qualifiziertes Zeugnis : réponses 1 = présent, 2 = absent ; liste des éléments obligatoires manquants. */
export function zeugnisLuecken(a: Record<string, number>) {
  const fehlt = Z().pflicht.filter((x) => a[x.id] === 2);
  return { fehlt, fehltPflicht: fehlt.filter((x) => x.pflicht), qualifiziert: a.leistung !== 2 && a.verhalten !== 2 };
}
/** Zwischenzeugnis : motif 1 Vorgesetzter wechselt, 2 neue Aufgaben/Versetzung, 3 Elternzeit/längere Pause, 4 Bewerbung, 5 ohne Anlass ; tarif 1 = TV-L/TVöD, 2 = non. */
export function zwischenzeugnisAnspruch(grund: number, tarif: number): 'ja' | 'wahrscheinlich' | 'nein' {
  if (grund === 5) return 'nein';
  return tarif === 1 ? 'ja' : 'wahrscheinlich';
}
const pron = (frau: boolean) => (frau ? { Sie: 'Sie', ihr: 'ihr', Ihr: 'Ihr', ihre: 'ihre', ihrN: 'ihr', ihren: 'ihren', anrede: 'Frau' } : { Sie: 'Er', ihr: 'ihm', Ihr: 'Sein', ihre: 'seine', ihrN: 'sein', ihren: 'seinen', anrede: 'Herr' });
/** Brouillon de qualifiziertes Zeugnis en allemand (langue du certificat). `grund` 1 auf eigenen Wunsch, 2 betriebsbedingt, 3 Befristung. */
export function zeugnisEntwurf(o: { frau: boolean; von: string; bis: string; leistung: number; verhalten: number; grund: number; datum: (iso: string) => string }) {
  const z = Z(), p = pron(o.frau);
  const l = z.leistung.find((f) => f.note === o.leistung)!.de, v = z.verhalten.find((f) => f.note === o.verhalten)!.de;
  const ende = ['', `verlässt unser Unternehmen auf eigenen Wunsch`, `scheidet aus betriebsbedingten Gründen aus`, `scheidet mit Ablauf des befristeten Vertrags aus`][o.grund];
  const schluss = o.leistung <= 2 ? `Wir ${o.grund === 1 ? `bedauern ${p.ihrN} Ausscheiden sehr, ` : ''}danken ${p.ihr} für die ${o.leistung === 1 ? 'stets sehr gute' : 'gute'} Zusammenarbeit und wünschen ${p.ihr} für ${p.ihre} berufliche und private Zukunft alles Gute und weiterhin viel Erfolg.` : `Wir wünschen ${p.ihr} für die Zukunft alles Gute.`;
  return [
    'Arbeitszeugnis',
    `${p.anrede} [Vorname Name], geboren am [Datum], war vom ${o.datum(o.von)} bis zum ${o.datum(o.bis)} in unserem Unternehmen als [Position] tätig.`,
    `Zu ${p.ihren} Aufgaben gehörten insbesondere: [Aufgabe 1], [Aufgabe 2], [Aufgabe 3].`,
    `${p.Sie} erledigte die ${p.ihr} übertragenen Aufgaben ${l}.`,
    `${p.Ihr} Verhalten ${v}.`,
    `${p.anrede} [Name] ${ende}. ${schluss}`,
    '[Ort], den [Datum]',
    '[Unterschrift, Name und Funktion]',
  ];
}
