/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber } from '../format';
export type L = 'de' | 'en';
export const T = <A>(l: L, de: A, en: A) => (l === 'en' ? en : de);
export const eur = (x: number, l: L, d = 0) => formatMoney(x, d, l);
export const pct = (x: number, l: L, d = 1) => formatPercent(x, d, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
const MOIS = { de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
/** « mars 2027 » / « March 2027 » à partir d'une date ISO. */
export const moisAnnee = (iso: string, l: L) => { const [y, m] = iso.split('-').map(Number); return `${MOIS[l][m - 1]} ${y}`; };
export const moisOptions = (l: L) => MOIS[l].map((m, i) => ({ value: String(i + 1), label: m }));
export const yesNoOpts = (l: L) => [{ value: '0', label: l === 'en' ? 'No' : 'Nein' }, { value: '1', label: l === 'en' ? 'Yes' : 'Ja' }];
import { jour, iso } from '../engine/dates';
import { P } from '../engine/params';
/** Valeurs du personnage d'exemple (params.exemple) : un seul exemple pour tout le site. */
export const EX = P.exemple.valeurs;
/** Champ date : valeur par défaut depuis une date ISO ; lecture en ISO dans `run`. */
export const J = jour;
export const D = (v: number) => iso(v);
/** Date lisible dans la langue (« 1. Dezember 2026 », « 1 December 2026 »), jour de semaine compris si `wt`. */
export const datum = (isoD: string, l: L, wt = false) => new Intl.DateTimeFormat(l === 'en' ? 'en-GB' : 'de-DE', { ...(wt ? { weekday: 'long' } : {}), day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(isoD + 'T00:00:00Z'));
/** Étape suivante sous le résultat (`out.go`) : chemins en dur (pas de routeur côté client), vérifiés contre les routes dans engine/kern.test.ts. */
export const WEITER: Record<string, [string, string]> = {
  kuendigungsschutzklage: ['/de/kuendigungsschutzklage/', '/en/unfair-dismissal-claim/'],
  kuendigungsschutzgesetz: ['/de/kuendigungsschutzgesetz/', '/en/protection-against-dismissal-act/'],
  'krankmeldung-arbeitgeber': ['/de/krankmeldung-arbeitgeber/', '/en/sick-note-employer/'],
  lohnfortzahlung: ['/de/lohnfortzahlung/', '/en/sick-pay/'],
  'arbeitszeugnis-formulierungen': ['/de/arbeitszeugnis-formulierungen/', '/en/reference-wording/'],
  zeugnisgenerator: ['/de/zeugnisgenerator/', '/en/reference-generator/'],
  arbeitszeugnis: ['/de/arbeitszeugnis/', '/en/job-reference/'],
};
export const weiter = (l: L, id: string, de: string, en: string): [string, string] => [`${T(l, de, en)} →`, WEITER[id][l === 'en' ? 1 : 0]];
