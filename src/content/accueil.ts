/** Accueil (page pilier) — texte provisoire, réécrit plus bas dans la construction. */
import type { PageText } from '../lib/guide-types';
import type { SourceKey } from '../lib/engine/params';
const vide = (lang: 'de' | 'en'): PageText => ({ slug: '', nav: lang === 'de' ? 'Rechte-Check' : 'Rights check', card: '', title: 'x', description: 'x', h1: 'Arbeitnehmerrechner', intro: '', resume: () => '', faqs: () => [], body: () => '' });
export const HOME: { de: PageText; en: PageText; sources: SourceKey[] } = { de: vide('de'), en: vide('en'), sources: ['kschg1', 'kschg23', 'burlg3', 'entgfg3', 'betrvg1'] };
