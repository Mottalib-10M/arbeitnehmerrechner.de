/** Date et heure de Paris au moment du build. Les pages statiques citent la saison à cette date ;
 *  les composants la reçoivent en propriété et la corrigent après hydratation (RECETTE §17.5). */
const now = new Date();
const part = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', ...o }).format(now);
/** Même jour dans le HTML du build et à l'hydratation (`__BUILD_DAY__`, astro.config) : calculé ici dans le navigateur,
 *  il différait du HTML dès le lendemain du build (erreur d'hydratation React, check-layout 2026-11-26). */
export const BUILD_TODAY = typeof __BUILD_DAY__ !== 'undefined' ? __BUILD_DAY__ : part({ year: 'numeric', month: '2-digit', day: '2-digit' });
let jour = BUILD_TODAY;
/** Jour du calcul des outils : celui du build jusqu'à l'hydratation, puis celui du lecteur (`jourDuLecteur`). */
export const heute = () => jour;
/** À appeler après le premier rendu ; vrai si le jour du lecteur n'est plus celui du build (l'outil se redessine). */
export function jourDuLecteur() { jour = parisNow().date; return jour !== BUILD_TODAY; }
export const BUILD_HOUR = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', hour12: false }).format(now)) % 24;
/** Lecture de l'heure de Paris dans le navigateur (après le premier rendu seulement). */
export function parisNow() {
  const d = new Date();
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
  const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', hour12: false }).format(d).split(':').map(Number);
  return { date, hour: h % 24, minute: m };
}
