import { route, type Locale } from './routes';
import { pageById, PAGES } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  de: { home: 'Rechte-Check', method: 'Methode und Quellen', about: 'Über uns', widget: 'Rechner einbinden', contact: 'Kontakt', editorial: 'Redaktionsgrundsätze', privacy: 'Datenschutz', terms: 'Impressum', cookies: 'Cookies' },
  en: { home: 'Rights check', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
// Menu par situation (trame 2026-11-25, §17.9) : 5 rubriques courtes (l'en-tête tient à 1 024 px), ≤ 7 liens chacune, une ligne `sub`.
const RUBRIQUES: Array<{ g: Group; de: [string, string]; en: [string, string] }> = [
  { g: 'kuendigung', de: ['Kündigung', 'Klagefrist, Schutz, Abmahnung'], en: ['Dismissal', 'Claim deadline, protection, warnings'] },
  { g: 'zeugnis', de: ['Zeugnis', 'Noten, Formulierungen, Entwurf'], en: ['Reference', 'Grades, wording, draft'] },
  { g: 'urlaub', de: ['Urlaub', 'Anspruch, Rest, Bildungsurlaub'], en: ['Holiday', 'Entitlement, leftover, training leave'] },
  { g: 'krank', de: ['Krank, Eltern', 'Lohnfortzahlung, Elternzeit'], en: ['Sick, parents', 'Sick pay, parental leave'] },
  { g: 'zeit', de: ['Arbeitszeit', 'Überstunden, Pausen, Betriebsrat'], en: ['Hours', 'Overtime, breaks, works council'] },
];
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> =>
  RUBRIQUES.map((c) => ({ label: c[lang][0], sub: c[lang][1], links: PAGES.filter((p) => p.group === c.g).map((p) => link(p.id, lang)) })).filter((c) => c.links.length);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'de' ? 'Die Website' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
/** Pas de choix d'État ou de pays : un seul pays (trame : `navChoix` facultatif). */
export const navChoix = undefined;
