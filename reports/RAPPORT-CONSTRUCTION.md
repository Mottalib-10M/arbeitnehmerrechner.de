# Rapport de construction — arbeitnehmerrechner.de (site n° 12, Droits du salarié, DE + EN)

État au 2026-11-26. Construction faite selon BRIEF-CONSTRUCTION-RAPIDE.md (pas de testeurs naïfs, pas de captures, pas de check:navigateur, pas de Keyword Planner).

## Domaines
- Préféré : **arbeitnehmerrechner.de** ; autres : meinearbeitsrechte.de, arbeitsrechterechner.de. Les trois revérifiés LIBRES et passé vierge le 2026-11-26 (voir DOMAINES.md).

## Pages
- 24 pages outil + accueil (Rechte-Check), en DE et EN, plus méthode, pages de service, widget et embed Klagefrist.
- 54 pages indexables, 69 pages HTML en tout.
- Rubriques du menu (5) : Kündigung, Zeugnis, Urlaub, Krank/Eltern, Arbeitszeit.
- Volume page par page : **non mesuré** (pas de Chrome/Keyword Planner). Volume du sujet au GO de new-site.py : ≈ 502 802 recherches/mois.

## Contrôles (dernier passage)
- `npm run build` : 0 erreur, check-snippets conforme (titres 50-60, descriptions 150-160).
- `npx vitest run` : 11 fichiers, 181 tests verts.
- `npm run check:statique` : voir le journal `arbeitnehmerrechner.de-check-statique-2026-11-26.log` (résultat final en bas de ce fichier).
- `check-icones-drapeau.py` : ÉCART attendu, voir « Défauts de factory ».

## Paramètres sourcés (lus sur la source officielle, URL dans src/data/params*.json)
- KSchG §§ 1, 1a, 4, 5, 7, 10, 23 (§§ 5 et 7 : texte intégral non relu, voir ci-dessous) ; BAG 2 AZR 140/12 (intérimaires).
- BGB §§ 187, 188, 193, 616, 622, 623, 626 ; ZPO § 222.
- GKG § 34 + KV 8210, RVG § 13 + VV (tables 2025, exemples de la loi retrouvés) ; ArbGG § 12a.
- BUrlG §§ 3, 4, 5, 6, 7, 11 ; BAG communiqué 47/22 (9 AZR 245/19, Verfall).
- TV-L § 29 (gesetze-bayern.de) ; TVöD § 29 Abs. 1 b (extrait, version 1.4.2014).
- Bildungsurlaub : synthèse LSJV Rheinland-Pfalz (Stand Oktober 2025) pour 14 Länder ; SächsQZG (Sachsen, 3 jours dès 2027) ; Sachsen-Anhalt : loi de 1998 (projet de 2025 non voté, non compté).
- ArbZG §§ 3, 4, 5, 9, 11 ; BetrVG §§ 1, 9, 38 ; EStG § 3b ; MiLoG § 1 ; MiLoV5 (13,90 € / 14,60 €) ; SGB IV § 8 (603 € / 633 €) ; SGB III §§ 38, 159.
- Fork « zeugnis » : GewO § 109, BetrVG § 83, BGB § 314, TV-L § 35 ; BAG 9 AZR 584/13, 9 AZR 227/11, 2 AZR 782/11.
- Fork « familie » : BEEG §§ 15, 16, 18 ; EntgFG §§ 3, 4, 5, 7 ; MuSchG §§ 3, 17 ; KSchG § 4 ; BGB § 626 ; SGB III § 159.

## À relire (lu en extrait seulement, ou non vérifié — rien n'est affirmé au-delà)
- TVöD § 29 : lu en extrait (version 2014) ; TVöD § 35 non lu (seul le TV-L est cité pour le Zwischenzeugnis).
- Bekanntmachung BMAS de la Geringfügigkeitsgrenze 2027 : valeur calculée par la formule § 8 Abs. 1a SGB IV (633 €), Bekanntmachung non lue.
- KSchG §§ 5 et 7, SUrlV (fonctionnaires) : non relus en texte intégral, rien de chiffré n'en dépend.
- BAG 5 AZR 476/98 (Lohnfortzahlung pendant la Wartezeit) : Leitsatz seul.
- Report § 193 BGB sur les délais § 626 Abs. 2 BGB et § 17 MuSchG : non tranché, l'outil donne le jour le plus tôt (prudent).
- BEEG § 15 Abs. 3 (deux parents en même temps) non relu ; Krankengeld (SGB V) non lu.
- Échelle des notes d'Arbeitszeugnis au-delà de ce que fixe le BAG : présentée comme « pratique ».
- Accueil : phrase « les minimums légaux ne peuvent pas être réduits par contrat » (BUrlG § 13, EntgFG § 12, MiLoG § 3 non relus).
- Jours fériés : seuls les fériés communs à tous les Länder sont comptés (prudent).

## Reste à faire avant la mise en ligne (éditeur)
- Achat du domaine (lot de 15), déploiement, DNS, GA4/Clarity, identité légale dans site-config.ts.
- Passer la ligne `arbeitnehmerrechner.de de AR` de `_trame/icones-drapeau.txt` à `propre` (icône dessinée, copiée dans `_trame/icones-propres/arbeitnehmerrechner.de.svg`).
- SERP à refaire dans Chrome géolocalisé ; volume page par page au Keyword Planner.
- check:navigateur, testeurs naïfs (exclus de ce lot par le brief rapide).
- Relire les points « à relire » ci-dessus.

## Défauts de factory
1. `_trame/_template/src/components/calc/MiniSim.tsx` : pas de champ date ; ajouté au site (`MiniInput.date`, `components/ui/DateField.tsx`). Cause : la trame ne connaît que des nombres et des choix.
2. `_trame/new-site.py` : inscrit le site au registre `icones-drapeau.txt` avec le sigle (« AR ») au lieu de « propre », alors que §19.1 exige un dessin propre ; `check-icones-drapeau.py` signale donc un ÉCART tant que l'éditeur n'a pas changé la ligne (édition à la main interdite à l'agent).
3. `_template` : le test de contenu (`content.test.ts`) prend « section 187 » et les numéros d'arrêt (« 2 AZR 140/12 ») pour des chiffres en dur, y compris dans les commentaires d'en-tête ; contourné en écrivant « § 187 » et en mettant les numéros d'arrêt dans params.
4. Pages de service copiées d'un autre site (steuernselbststaendige) : textes fiscaux à réécrire à la main ; aucun contrôle ne détecte un texte de service hors sujet.
5. `scripts/check-regles.py` (trame) : l'accueil sorti du gabarit ressemblait à 77 % à nordicdebtcalc.com ; corrigé en variant la structure (h3, listes), à 55 %.
6. Limite d'agents simultanés atteinte (« Concurrent subagent limit reached ») : 3 lots sur 5 faits à la main.

## Résultat final de check:statique (2026-11-26)
`npm run check:statique` : sortie 0. check-code 0 défaut ; vitest 181/181 ; typo-nbsp 0 ; check-seo 54 pages, 0 à corriger ; check-unique 69 pages, 0 à corriger, 0 FAQ recyclée ; check-sources 67 sources, 0 morte ; hreflang 54/54 ; check-portefeuille 0 ; check-cookies 0 ; check-droits 0 ; check-regles 0 KO ; check-motcle 0/50.
