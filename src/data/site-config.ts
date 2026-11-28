/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://arbeitnehmerrechner.de";
export const SITE_NAMES: Record<string, string> = {"de": "Arbeitnehmerrechner", "en": "Arbeitnehmerrechner"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "rechner";
export const LANG_TAGS: Record<string, string> = {"de": "de-DE", "en": "en-DE"};
export const OG_LOCALES: Record<string, string> = {"de": "de_DE", "en": "en_GB"};
export const LOCALE_TAG = 'de-DE';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-26';
export const LAST_UPDATED = '2026-11-26';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"de": "Herausgeber unabhängiger Rechner zu Arbeitnehmerrechten in Deutschland: Klagefrist, Urlaub, Bildungsurlaub nach Bundesland, Lohnfortzahlung, Elternzeit und Arbeitszeugnis", "en": "Publisher of independent calculators for employee rights in Germany: claim deadline, holiday, educational leave by federal state, sick pay, parental leave and job references"};
export const AUTHOR_DESC: Record<string, string> = {"de": "Radif Partners liest für jeden Rechner den Gesetzestext selbst: Kündigungsschutzgesetz, BGB, Bundesurlaubsgesetz, Arbeitszeitgesetz, Entgeltfortzahlungsgesetz, BEEG und Mutterschutzgesetz auf gesetze-im-internet.de, die Bildungsurlaubsgesetze der Länder und die Gebührentabellen von GKG und RVG. Aus diesen Regeln rechnet der Browser Ihre Fristen auf den Tag genau, Ihre Urlaubstage und das Kostenrisiko einer Klage. Wir prüfen keinen Einzelfall, geben keine Rechtsberatung und vermitteln keine Kanzlei.", "en": "Radif Partners reads the statute behind every calculator itself: the Protection against Dismissal Act, the Civil Code, the Federal Holidays Act, the Working Hours Act, the Continued Remuneration Act, the Parental Allowance Act and the Maternity Protection Act on gesetze-im-internet.de, the educational-leave laws of the federal states and the GKG and RVG fee tables. From those rules your browser works out your deadlines to the day, your holiday entitlement and the cost risk of a claim. We do not review individual cases, give no legal advice and refer you to no law firm."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"de": ["Kündigungsschutzklage und Klagefrist nach § 4 KSchG", "Geltungsbereich des Kündigungsschutzgesetzes", "Urlaubsanspruch nach dem Bundesurlaubsgesetz, Teilurlaub und Urlaubsabgeltung", "Bildungsurlaub in den Bundesländern", "Entgeltfortzahlung im Krankheitsfall", "Elternzeit und Kündigungsschutz", "Arbeitszeugnis nach § 109 GewO", "Arbeitszeitgesetz", "Betriebsrat nach dem BetrVG"], "en": ["Unfair-dismissal claims and the three-week deadline (s. 4 KSchG)", "Scope of the German Protection against Dismissal Act", "Holiday entitlement under the Federal Holidays Act", "Educational leave in the German federal states", "Sick pay from the employer in Germany", "Parental leave and protection against dismissal", "German job references (s. 109 GewO)", "German Working Hours Act", "Works councils under the Works Constitution Act"]};
export const CONTACT_EMAIL = "kontakt@arbeitnehmerrechner.de";
export const THEME_COLOR = '#8C2F1B';
export const LOGO_SYMBOL = 'AR';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-ST9PNSFZFZ';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkwwhid26l';
export const INDEXNOW_KEY = '9866b0ac46fba95a61c565acc1fe674a';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Frankreich / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "USt-IdNr.",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
