import type { Locale } from './routes';
const de = {
  updatedOn: 'Aktualisiert am', editorialPolicy: 'Redaktionsgrundsätze', contactLabel: 'Kontakt', reviewedBy: 'Geprüft von',
  skipToContent: 'Zum Inhalt', mainNav: 'Hauptnavigation', breadcrumbLabel: 'Brotkrumen', breadcrumbHome: 'Start', menuOpen: 'Menü öffnen',
  faqTitle: 'Häufige Fragen', relatedCalculators: 'Passende Seiten und Rechner', sourcesTitle: 'Quellen', writtenBy: 'Geschrieben von',
  asOf: 'Werte für', lastUpdated: 'Werte geprüft am', footerValidated: 'Quellen: Gesetzestexte auf gesetze-im-internet.de, Bildungsurlaubsgesetze der Länder, Tarifverträge des öffentlichen Dienstes, auf jeder Seite zitiert', footerBrowser: 'Ohne Konto · keine E-Mail, keine Telefonnummer · Ergebnis sofort · kostenlos',
  footerDisclaimer: 'Unabhängige Website von Radif Partners. Keine Kanzlei, keine Gewerkschaft, keine Behörde: wir beraten nicht im Einzelfall, vermitteln keine Anwälte und erhalten keine Provision. Die Rechner wenden den Gesetzestext mit den Werten 2026 und 2027 an; Tarifvertrag, Arbeitsvertrag und Gericht können anders entscheiden. Die Ergebnisse sind keine Rechtsberatung.', footerPopular: '', notFound: 'Diese Seite gibt es nicht.',
  readMore: 'Weiterlesen',
};
const en: typeof de = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Figures for', lastUpdated: 'figures checked on', footerValidated: 'Sources: statutes on gesetze-im-internet.de, the federal states’ educational-leave acts and public-sector collective agreements, cited on every page', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a law firm, not a trade union, not an authority: we give no individual advice, refer you to no lawyer and take no commission. The calculators apply the statutes with the 2026 and 2027 figures; a collective agreement, your contract or a court may decide otherwise. Results are not legal advice.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : de; }
