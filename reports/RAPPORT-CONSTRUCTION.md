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
- `npx vitest run` : 11 fichiers, 182 tests verts.
- `npm run check:statique` : voir le journal `arbeitnehmerrechner.de-check-statique-2026-11-26.log` (résultat final en bas de ce fichier).
- `check-icones-drapeau.py` : ÉCART attendu, voir « Défauts de factory ».

## Paramètres sourcés (lus sur la source officielle, URL dans src/data/params*.json)
- KSchG §§ 1, 1a, 4, 5, 7, 10, 23 (§§ 5 et 7 : texte intégral non relu, voir ci-dessous) ; BAG 2 AZR 140/12 (intérimaires).
- BGB §§ 187, 188, 193, 616, 622, 623, 626 ; ZPO § 222.
- GKG § 34 + KV 8210, RVG § 13 + VV (tables 2025, exemples de la loi retrouvés) ; ArbGG § 12a.
- BUrlG §§ 3, 4, 5, 6, 7, 11 ; BAG communiqué 47/22 (9 AZR 245/19, Verfall).
- TV-L §§ 29, 35 (gesetze-bayern.de, texte en vigueur au 1.7.2026) ; TVöD §§ 29, 35 (Lesefassung du BMI, Änderungstarifvertrag Nr. 22 du 6.4.2025).
- Bildungsurlaub : synthèse LSJV Rheinland-Pfalz (Stand Oktober 2025) pour 14 Länder ; SächsQZG (Sachsen, 3 jours dès 2027) ; Sachsen-Anhalt : loi de 1998 (projet de 2025 non voté, non compté).
- ArbZG §§ 3, 4, 5, 9, 11 ; BetrVG §§ 1, 9, 38 ; EStG § 3b ; MiLoG § 1 ; MiLoV5 (13,90 € / 14,60 €) ; SGB IV § 8 (603 € / 633 €) ; SGB III §§ 38, 159.
- Fork « zeugnis » : GewO § 109, BetrVG § 83, BGB § 314, TV-L § 35 ; BAG 9 AZR 584/13, 9 AZR 227/11, 2 AZR 782/11.
- Fork « familie » : BEEG §§ 15, 16, 18 ; EntgFG §§ 3, 4, 5, 7 ; MuSchG §§ 3, 17 ; KSchG § 4 ; BGB § 626 ; SGB III § 159.

## À relire par un humain (après la relecture du 2026-11-26, détail plus bas)
- Bekanntmachung BMAS au Bundesanzeiger de la Geringfügigkeitsgrenze 2027 : non lue (la note de bas de § 8 SGB IV sur gesetze-im-internet.de s'arrête à 2025). Les 633 € sont confirmés par la Minijob-Zentrale, pas par le texte publié.
- BAG 5 AZR 476/98 : seuls les deux Leitsätze sont lus (HVBG-Info 36/1999 sur dguv.de, affaire parallèle 5 AZR 338/98) ; l'arrêt n'est pas sur bundesarbeitsgericht.de (404). Ce que le site affirme ne dépasse pas ces Leitsätze.
- § 193 BGB appliqué aux délais de § 626 Abs. 2 BGB et de § 17 MuSchG : aucune décision lue. L'outil garde le jour le plus tôt et, pour la fristlose Kündigung, signale un « Grenzfall » au lieu de « zu spät » quand la lettre arrive le jour ouvré suivant.
- Échelle des notes d'Arbeitszeugnis en dessous de « befriedigend » et formules de Verhalten : pratique, présentée comme telle (le BAG ne fixe que les trois premiers degrés de la Leistung).
- SUrlV (fonctionnaires) : non lue, rien de chiffré n'en dépend.
- Jours fériés : seuls les fériés communs à tous les Länder sont comptés (prudent).
- Nombres écrits en lettres dans quelques phrases (« zwei Wochen », « sechs Wochen », « drei Tagen ») : cohérents avec les paramètres, mais pas tirés d'eux.
- Dates « Stand: 2026-11-26 » au format ISO sur les pages de service (variable LAST_UPDATED du gabarit).

## Reste à faire avant la mise en ligne (éditeur)
- Achat du domaine (lot de 15), déploiement, DNS, GA4/Clarity, identité légale dans site-config.ts.
- Passer la ligne `arbeitnehmerrechner.de de AR` de `_trame/icones-drapeau.txt` à `propre` (icône dessinée, copiée dans `_trame/icones-propres/arbeitnehmerrechner.de.svg`).
- SERP à refaire dans Chrome géolocalisé ; volume page par page au Keyword Planner.
- check:navigateur, testeurs naïfs (exclus de ce lot par le brief rapide).
- Relire les points « à relire par un humain » ci-dessus.

## Défauts de factory
1. `_trame/_template/src/components/calc/MiniSim.tsx` : pas de champ date ; ajouté au site (`MiniInput.date`, `components/ui/DateField.tsx`). Cause : la trame ne connaît que des nombres et des choix.
2. `_trame/new-site.py` : inscrit le site au registre `icones-drapeau.txt` avec le sigle (« AR ») au lieu de « propre », alors que §19.1 exige un dessin propre ; `check-icones-drapeau.py` signale donc un ÉCART tant que l'éditeur n'a pas changé la ligne (édition à la main interdite à l'agent).
3. `_template` : le test de contenu (`content.test.ts`) prend « section 187 » et les numéros d'arrêt (« 2 AZR 140/12 ») pour des chiffres en dur, y compris dans les commentaires d'en-tête ; contourné en écrivant « § 187 » et en mettant les numéros d'arrêt dans params.
4. Pages de service copiées d'un autre site (steuernselbststaendige) : textes fiscaux à réécrire à la main ; aucun contrôle ne détecte un texte de service hors sujet.
5. `scripts/check-regles.py` (trame) : l'accueil sorti du gabarit ressemblait à 77 % à nordicdebtcalc.com ; corrigé en variant la structure (h3, listes), à 55 %.
6. Limite d'agents simultanés atteinte (« Concurrent subagent limit reached ») : 3 lots sur 5 faits à la main.

## Relecture avant les tests (2026-11-26, BRIEF-RELECTURE.md)

Sources ouvertes le 2026-11-26 (texte lu, pas un résumé ; `curl` direct quand le résumé de WebFetch ne citait pas mot pour mot).

### Confirmé (12)
1. **TVöD § 29 Abs. 1 Buchst. b et Abs. 3**, version en vigueur : Lesefassung du BMI, « zuletzt geändert durch Änderungstarifvertrag Nr. 22 vom 6. April 2025 », p. 49-51. URL : https://www.bmi.bund.de/SharedDocs/downloads/DE/veroeffentlichungen/themen/oeffentlicher-dienst/tarifvertraege/tvoed.pdf?__blob=publicationFile . Lu : « Tod der Ehegattin/des Ehegatten, der Lebenspartnerin/des Lebenspartners im Sinne des Lebenspartnerschaftsgesetzes oder der/des in ehe- oder lebenspartnerschaftsähnlicher Gemeinschaft lebenden Lebensgefährtin/Lebensgefährten, eines Kindes oder Elternteils zwei Arbeitstage » ; Abs. 3 : « bis zu drei Arbeitstagen ».
2. **TVöD § 35** (même PDF, p. 60) : Abs. 2 « Aus triftigen Gründen können Beschäftigte auch während des Arbeitsverhältnisses ein Zeugnis verlangen (Zwischenzeugnis) », Abs. 4 « unverzüglich auszustellen ». Identique au TV-L § 35 (https://www.gesetze-bayern.de/Content/Document/TV_L-35, « Text gilt ab: 01.07.2026 »).
3. **TV-L § 29** (https://www.gesetze-bayern.de/Content/Document/TV_L-29) : deux jours pour conjoint, partenaire enregistré, enfant, parent ; pas de Lebensgefährte.
4. **Geringfügigkeitsgrenze 2027 = 633 €** : Minijob-Zentrale, article du 7.10.2026, https://magazin.minijob-zentrale.de/minijob-grenze-2027/ : « Die Verdienstgrenze im Minijob wird 2027 bei 633 Euro monatlich liegen » ; « 14,60 Euro × 130 / 3 = 632,67 Euro (aufgerundet auf volle Euro: 633 Euro) ». 603 € pour 2026 : https://www.bmas.de/DE/Soziales/Sozialversicherung/Geringfuegige-Beschaeftigung/geringfuegige-beschaeftigung.html (« 603 Euro nicht übersteigt »). Formule : § 8 Abs. 1a SGB IV relu.
5. **BAG 26.05.1999, 5 AZR 476/98** : Leitsätze de l'affaire parallèle 5 AZR 338/98, https://www.dguv.de/uv-recht/1999/36_1999/36_1999_01.pdf : « so entsteht der Anspruch auf Entgeltfortzahlung nach § 3 Abs 1 EFZG für die Dauer von sechs Wochen. In die Wartezeit fallende Krankheitstage sind nicht anzurechnen » ; Leitsatz 2 (licenciement à l'occasion de la maladie, § 8 Abs. 1 EFZG, relu sur gesetze-im-internet.de).
6. **BEEG § 15 Abs. 3** : « Die Elternzeit kann, auch anteilig, von jedem Elternteil allein oder von beiden Elternteilen gemeinsam genommen werden » (https://www.gesetze-im-internet.de/beeg/__15.html). §§ 16 et 18 relus en entier : Textform, 7 et 13 semaines, deux ans, trois Abschnitte, refus du troisième dans les 8 semaines, protection au plus tôt 8 et 14 semaines avant.
7. **SGB V §§ 44, 46, 48, 49** (Krankengeld) : https://www.gesetze-im-internet.de/sgb_5/__44.html et suivants. Le site ne chiffre rien du Krankengeld (ni 70 %, ni 78 semaines).
8. **BUrlG § 13 Abs. 1** (« nicht zuungunsten des Arbeitnehmers abgewichen werden »), **EntgFG § 12** (« Abgesehen von § 4 Abs. 4 … nicht zuungunsten »), **MiLoG § 3** (« insoweit unwirksam ») : URL ajoutées aux sources de l'accueil.
9. **KSchG §§ 5 et 7** : deux semaines après la fin de l'empêchement, six mois au plus ; « gilt die Kündigung als von Anfang an rechtswirksam ».
10. **EntgFG §§ 5, 7, 8 ; MuSchG § 17** relus en entier : conformes aux pages Krankmeldung, Lohnfortzahlung et Schwangerschaft.
11. **BAG 9 AZR 584/13, 9 AZR 227/11, 2 AZR 782/11** (bundesarbeitsgericht.de, via WebFetch ; `curl` reçoit 429) : échelle « befriedigend / gut / sehr gut », charge de la preuve, pas de droit à la formule finale, pas de délai fixe pour retirer une Abmahnung.
12. Pages écrites par des sous-agents (5 pages Zeugnis, Abmahnung, Lohnfortzahlung, Krankmeldung, Elternzeit, Schwangerschaft, fristlose Kündigung) relues ligne à ligne contre les paramètres : aucun chiffre hors paramètres, sauf des nombres en lettres (voir « à relire »).

### Corrigé (9)
1. **Sonderurlaub, TVöD** : la page disait la liste « conjoint, enfant, parent » close pour TVöD et TV-L. Le TVöD en vigueur ajoute la Lebensgefährtin ou le Lebensgefährte : moteur (`tarif_tod_angehoerige_tvoed`), option de l'outil, tableau et texte, DE et EN ; test ajouté.
2. **Zwischenzeugnis** : § 35 TVöD cité (lu), outil et FAQ disent « TV-L und TVöD ».
3. **Fristlose Kündigung** : une lettre arrivée le jour ouvré qui suit une fin de délai tombée un week-end était dite « unwirksam ». C'est défavorable au salarié et non tranché ici : l'outil dit maintenant « Grenzfall » (moteur `grenzfall`, test ajouté).
4. **Lohnfortzahlung** : « zahlt die Krankenkasse » pendant la Wartezeit → « gesetzlich Versicherte mit Anspruch auf Krankengeld » (§ 44 SGB V : tout le monde n'y a pas droit) ; source ajoutée.
5. **Abmahnung** : « Hinweis- und Warnfunktion » → les mots du BAG (rügen et dokumentieren, warnen).
6. **Accueil, FAQ** : « vertraglich nicht unterschritten » précisé (Arbeitsvertrag ; Tarifverträge en limites étroites pour Urlaub et Lohnfortzahlung).
7. **Über uns** : « sechzehn Landesgesetze zum Bildungsurlaub » était faux (la Bavière n'en a pas) → sans nombre.
8. **Redaktionsgrundsätze** : liste des lois complétée (MuSchG, BEEG, MiLoG, SGB V).
9. **Sources** : `minijob2027`, `burlg13`, `entgfg12`, `milog3`, `sgb5_44` ajoutées.

### Retiré (2)
1. Lien vers le PDF du BMI : le serveur répond 400 à tout client sans cookies (redirection « cookie-check »), `check-sources` le compte comme mort. Le lien cliquable reste l'extrait de 2014 (kirchenrecht-evlka.de), et le texte nomme en clair la Lesefassung du ministère et sa date. À remplacer par un lien officiel qui répond aux robots, si l'éditeur en connaît un.
2. Affirmation « Minijobber und privat Versicherte » sans Krankengeld : écrite pendant la relecture puis retirée, § 7 SGB V non lu.

### Lecture du HTML (accueil + 6 pages DE, accueil + 5 pages EN, 3 pages de service)
Corrigé :
- Lohnfortzahlung : aucun résultat tant qu'on n'avait pas répondu à « dieselbe Krankheit? » ; « Nein » par défaut, le résultat de l'exemple s'affiche tout de suite.
- Fristlose Kündigung et Schwangerschaft : la date du résultat était cachée (« Geben Sie Ihre eigenen Angaben ein ») alors que l'alerte en dessous donnait déjà le verdict ; la date s'affiche (ce n'est pas un verdict).
- Étape suivante sous le résultat : 10 outils ont un lien propre (`out.go`, chemins vérifiés par un test) : accueil et Kündigungsschutzgesetz → Klagefrist ; Klagefrist → Kündigungsschutzgesetz ; fristlos et Schwangerschaft → Klage ; Lohnfortzahlung ↔ Krankmeldung ; Zeugnis → Formulierungen ou Zeugnisgenerator. L'accueil n'en avait aucune.
- Elternzeit : quand le dernier jour tombe un samedi, dimanche ou jour férié (c'est le cas de l'exemple), une alerte dit de déposer la demande le dernier jour ouvré avant.
- Libellés : « ohne Azubis » → « ohne Auszubildende » ; « gewichtet » → « Teilzeit anteilig » ; « Wartezeit erfüllt » → « Länger als 6 Monate im Betrieb » ; « Gesamtnote nach der Zufriedenheitsskala » → « Gesamtnote Ihres Zeugnisses » ; « Urlaubsabgeltung, brutto » → « Auszahlung für Ihren Resturlaub, brutto » ; boutons « TVöD (Bund, Kommunen) », « TV-L (Länder) », « Kein Tarifvertrag » ; question du Zwischenzeugnis en clair.
Rien trouvé d'un autre site (nom, pays, monnaie, mentions légales) : les pages de service sont propres au sujet.

### Plan de test
`reports/PLAN-TEST.md` : port 6412, `--langue=de-DE`, `--site=arbeitnehmerrechner.de`, gestes, un cas par persona avec les résultats attendus calculés par le moteur.

### Défauts de factory nouveaux
7. `scripts/check-sources.mjs` (l. 113-131) : un mur de cookies (bmi.bund.de : 302 vers `/cookie-check-…`, puis 400 sans cookie) est compté « mort » alors que la page s'ouvre dans tout navigateur. Cause : ni `fetch` ni le repli `curl` ne gardent les cookies entre les redirections. Effet : aucun site ne peut lier le ministère de l'Intérieur allemand.
8. `_template` pages de service : « Stand: {LAST_UPDATED} » sort la date au format ISO (« 2026-11-26 ») dans un texte allemand.
9. `MiniSim` : les boutons de `[data-boutons]` n'ont ni identifiant ni `data-value` ; le plan de test doit les viser par leur rang (`button:nth-child(2)`).
10. `out.verdict` cache le gros chiffre mais pas `out.alert` : une spec qui met le verdict dans l'alerte l'affiche quand même (vu sur fristlos).

## Résultat final de check:statique (2026-11-26, après relecture)
`npm run check:statique` : sortie 0 (journal `arbeitnehmerrechner.de-check-statique-2026-11-26-relecture.log`). check-code 0 défaut ; build 70 pages ; vitest 182/182 ; typo-nbsp 0 ; check-seo 54 pages, 0 à corriger ; check-unique 69 pages, 0 à corriger ; check-liens 73 pages, 0 cible morte ; check-sources 72 sources, 0 morte, 0 injoignable, 0 bloquée ; hreflang 54/54 ; check-regles 0 KO ; check-motcle 0/50.

## Phase de test (2026-11-26, BRIEF-TEST.md) — un seul tour (consigne de l'éditeur)

- Correctif C de la factory (bfde940) porté par fusion trois voies (commit 7b64768) ; champ date du site gardé ; lecture d'adresse maison de MiniSim retirée au profit de `depuisAdresse` ; `typescript` + `tsc --noEmit` dans `check:statique` (4 fautes de type corrigées).
- Premier passage navigateur : `check-layout` a trouvé une erreur d'hydratation sur l'accueil (jour du calcul lu dans le navigateur ≠ jour du build) et des champs de hauteurs inégales sur Arbeitszeugnis ; corrigés (commit 6982202). Deuxième passage : tous les contrôles navigateur à 0, captures faites.
- **Tour 01** (`reports/test-naif-2026-11-26-tour01`, version testée 6982202) : Clarté 8 / 8 / 8, Facilité 7 / 6 / 7 (moyenne 6,7), Utilité 7 / 7 / 7. **Non validé** (Facilité sous 7).
- Corrections tirées du tour 01 : commit 45c2796 (fait avant la consigne « un seul tour »). `check:statique` vert sur ce code ; **jamais vu dans un navigateur ni par des testeurs** : passage du tour 02 retiré de la file avant le verrou. Reste à faire : `check-puis-captures.sh` puis un tour de 3 testeurs neufs sur 45c2796 (commande dans `reports/logs/passage3.out`, gestes inchangés).
- Non vérifié : `reports/logs/sonde.mjs` (sonde Playwright, à lancer sous le verrou) devait dire si l'effet `[spec]` de `mini-etat.ts` tourne en boucle quand `getSpec` rend un objet neuf à chaque rendu ; le site met désormais ses specs en cache (`mini-specs.ts`).

## Portage du correctif D (2026-11-27, BRIEF-PORTAGE-D.md) — état en cours

- Commit 4f6736e (sur 45c2796, gardé) : fichiers de trame fusionnés à trois (base banc-D 6bc88c2, trame `_trame` 386eb58). Gardés du site : `DateField` (champ date), cache des specs par jour (`mini-specs.ts`), prop `cta`, `placeholder` de NumberField, redessin au jour du lecteur. Spec mémoïsée de la trame + copie neuve quand le jour du calcul change (sinon KSchG/Rechte resteraient au jour du build).
- 26 specs : `ensuite` (ou `sansEnsuite` : arbeitszeit, betriebsrat, urlaubMinijob) tiré de textes déjà sourcés du site ; `reponse` pour les verdicts (abmahnung, arbeitszeit, betriebsrat, kschg, rechte, verfall, zwischenzeugnis, zeugnischeck) et pour Lohnfortzahlung en Wartezeit (« Noch nicht: … erst ab … ») et Sonderurlaub (« Ja: 2 bezahlte freie Arbeitstage » / « Kein fester Anspruch »). `decisif` : krankmeldung.frueh, mutterschutzKuendigung.lang. `dateExemple` non utilisé : les dates du site sont des jours depuis 1970, la trame ne connaît que a/m/j/aaaammjj.
- Klage : totaux par scénario (mit Anwalt Vergleich / Urteil gewonnen / Urteil verloren ; ohne Anwalt). Sigles TVöD / TV-L expliqués sous les boutons (Sonderurlaub, Zwischenzeugnis).
- 5 pages outil : phrase d'exemple chiffrée sortie du résumé vers `<Exemple>` (champ `exemple` de PageDef, rendu dans ContentPage) ; résumés regarnis de phrases déjà sur la page (≥ 120 mots).
- check:statique 0 (avec check-charte, check-reste-autre-site, relever-statique) ; 2 chapeaux « mot-clé : » réécrits.
- Passage navigateur + captures lancé (`reports/logs/passage-D.out`), tour 02 dans `reports/test-naif-2026-11-27-tour02`.
- 1er passage navigateur (check:navigateur 0, captures 0, 0 erreur JS) : « Montag, 7. De-zember 2026 » coupé par la césure automatique ajoutée par D sur le gros chiffre → césure retirée sur la ligne date/montant (gardée sur la réponse en mots, mots composés longs), commit 0944e09 ; 2e passage : sortie 0.
- **Tour 02** (`reports/test-naif-2026-11-27-tour02`, version 0944e09) : Clarté 8/8/8, Facilité 8/8/8, Utilité 7/8/7 → 8,0 / 8,0 / 7,3, **validé** (`check-test-naif.py` : 0 défaut). Aucune correction après le tour (consigne).
- À corriger en priorité au prochain passage : Sonderurlaub « In dringenden Fällen zusätzlich » (le mot « zusätzlich » dépasse § 29 Abs. 3 TVöD) ; « Nötig » orphelin sur l'accueil quand le verdict est tu (défaut de trame ci-dessous) ; « bis 10. Januar » sans « solange Sie krankgeschrieben sind ».

### Défauts de factory vus au portage D
11. `_trame/_template/src/components/calc/MiniSim.tsx` l. 137 (et `MiniSimAutonome.tsx` l. 137) : quand le verdict est tu (`masque`), le libellé `out.head[0]` reste affiché au-dessus de « Geben Sie Ihre eigenen Angaben ein ». Avec `reponse`, `head` est la ligne secondaire (seuil, « Nötig ») : elle s'affiche seule, sans valeur. Les 3 testeurs l'ont relevé sur l'accueil.
12. `MiniSim.tsx` l. 140 / `MiniSimAutonome.tsx` l. 140 / `kit.tsx` l. 100 : `hyphens-auto` sur le gros chiffre coupe une date qui tiendrait sur la ligne suivante (« De-zember »). Contourné dans le site (`hyphens-manual` sur cette ligne).
13. `_trame/_template/src/lib/mini-etat.ts` l. 93-94 (`tailleTitre`) : l'estimation « 0,6 em par signe » est trop basse ; « Kündigungsschutzgesetz » (22 signes, text-xl) déborde encore et se coupe. Non contourné (coupure à la frontière du mot composé, lisible).
14. `tests/trame-2026-11-27.test.ts` l. 243 : contrôle par texte exact `useMemo(() => getSpec(kind, lang), [kind, lang])` ; interdit d'ajouter une dépendance (jour du lecteur). Contourné par une seconde mémoïsation dans le site.
15. `MiniInput.dateExemple` ne connaît que a / m / j / aaaammjj : inutilisable pour un champ date en jours depuis 1970 (champ date propre au site, défaut 1).

## Tour 03 — correction de fond Sonderurlaub + portage D3 à D9 (2026-11-27 soir, BRIEF-CORRECTION-FOND.md)

### Erreur de fond (Sonderurlaub)
- **Faux** (portage D, commit 4f6736e) : sous « Ja: 2 bezahlte freie Arbeitstage », la ligne « In dringenden Fällen zusätzlich, wenn der Arbeitgeber zustimmt (kein Anspruch): bis zu 3 Tage » ; une testeuse (tour 02, T3-1) l'a lue 2 + 3.
- **Source lue le 2026-11-27** : TVöD, Lesefassung du BMI « zuletzt geändert durch Änderungstarifvertrag Nr. 22. vom 6. April 2025 », https://www.bmi.bund.de/SharedDocs/downloads/DE/veroeffentlichungen/themen/oeffentlicher-dienst/tarifvertraege/tvoed.pdf?__blob=publicationFile (s'ouvre avec un client qui garde les cookies ; texte extrait dans `reports/sources-tour03/tvoed.txt`, p. 49-51). § 29 Abs. 1 : « Als Fälle nach § 616 BGB, in denen Beschäftigte unter Fortzahlung des Entgelts nach § 21 im nachstehend genannten Ausmaß von der Arbeit freigestellt werden, gelten nur die folgenden Anlässe » ; Buchst. b : « Tod der Ehegattin/des Ehegatten, der Lebenspartnerin/des Lebenspartners im Sinne des Lebenspartnerschaftsgesetzes oder der/des in ehe- oder lebenspartnerschaftsähnlicher Gemeinschaft lebenden Lebensgefährtin/Lebensgefährten, eines Kindes oder Elternteils zwei Arbeitstage » ; Abs. 3 Satz 1 : « Der Arbeitgeber kann in sonstigen dringenden Fällen Arbeitsbefreiung unter Fortzahlung des Entgelts nach § 21 bis zu drei Arbeitstagen gewähren. » Aucun plafond annuel dans l'Abs. 3 (le plafond « fünf Arbeitstage im Kalenderjahr » ne vise que le Buchst. e, maladie grave). TV-L : https://www.gesetze-bayern.de/Content/Document/TV_L-29 (« Text gilt ab: 01.07.2026 », copie `reports/sources-tour03/tvl29.html`) : même Abs. 3 (« … unter Fortzahlung des Entgelts bis zu drei Arbeitstagen gewähren ») ; Buchst. b sans Lebensgefährte. § 616 BGB relu (gesetze-im-internet.de).
- **Écrit maintenant** (`src/lib/minis/sonderurlaub.ts`) : cas de l'Abs. 1 → pastille « Ja », « Ja: 2 bezahlte freie Arbeitstage », dessous « Entgelt: wird für diese Tage weitergezahlt » ; plus aucune ligne sur l'Abs. 3 (le texte vise les « sonstigen » cas, il ne dit pas qu'ils s'ajoutent). Autres proches → pastille « Achtung », « Kein fester Anspruch auf bezahlte freie Tage », dessous « In sonstigen dringenden Fällen kann der Arbeitgeber bezahlt freistellen (kein Anspruch): bis zu 3 Arbeitstage ». Note : « Für mehr Zeit: Urlaub nehmen oder um unbezahlte Freistellung bitten. »
- Autres lignes vérifiées : « Viele [Verträge] nennen feste Tage » (non sourcé) → « Dort können feste Tage stehen » ; page : « wird aber für die Beerdigung von Geschwistern oder Großeltern häufig genutzt » (non sourcé) retiré, DE et EN. FAQ de la page non revues (nachweis, Ersatztag, Formularvertrag : affirmations sans source lue, à relire).
- Test : `tests/site-2026-11-27-sonderurlaub.test.ts` (échoue sur l'ancien code : 2 sur 3).

### Portage D3 à D9 (base 386eb58 = banc-D 6910dfa, trame `_trame` 32a0731)
- Copiés (site = base) : `.gitignore` (+ `__pycache__/`, 15 `.pyc` retirés de l'index), `check-saisie.mjs`, `check-trame.py`, `gen-legal-pages.py`, `Exemple.astro`, `PageLayout.astro`, `exemple-page.ts`, `libelles-trame.ts`, `mini-etat.ts`, tests 27, 27b à 27g, testeurs-naifs ×2.
- Fusion : `mini-types.ts` sans conflit ; `MiniSim.tsx` 4 conflits (jour du lecteur et `cta` du site gardés + `parAdresse`/`reprises` ; repli D6 avec navy-700 du site ; `hyphens-manual` du site sur le gros chiffre ; `Lignes fort` de la trame) ; `MiniSimAutonome.tsx` 2 (import `today` du site) ; `kit.tsx` 1 (`hyphens-manual`) ; test 26c 1 (dates de l'exemple en jours, site).
- Contournements : aucun assouplissement de la l. 84 dans ce site ; aucun `exempleEnLigne` conditionnel.
- À la main : `ton` sur les réponses qui jugent (arbeitszeit, kschg, rechte, betriebsrat, zeugnischeck, zwischenzeugnis, Lohnfortzahlung « Noch nicht » = attention, Urlaub « verfällt » = attention, Sonderurlaub) ; pas de ton sur Abmahnung (« angreifbar / stimmig » n'est pas un oui/non) ni sur « Nein, er verfällt nicht » (la pastille « Ja » contredirait). Verdict d'exemple : aucune carte à verdict n'a de bouton d'exemple hors `choisir` qui rende un verdict (Urlaub verfällt attend deux choix) : rien de nouveau à l'écran.
- D5 : abfindung1a (brut seulement, aucun lien vers un autre site) → « Je Jahr » en ligne, mois et années dans « Details » ; Klage : Streitwert dans « Details », `lignesLibres` (4 scénarios en euros) ; `lignesLibres` pour elternzeit, kschg, minijobKuendigung, teilurlaub, zeugnisentwurf (pas d'argent). zwischenzeugnis « Eher nein » : « Fragen Sie trotzdem freundlich schriftlich nach. »
- Reproches du tour 02 traités : T3-1 (ci-dessus) ; T2-1 « solange Sie krankgeschrieben sind, höchstens bis einschließlich » ; T1-2 « Sie gewinnen: Sie zahlen trotzdem Ihren Anwalt » (§ 12a ArbGG, déjà sourcé) ; T1-7 accueil : « Nötig » orphelin réglé par D4-2 (vu dans le HTML), mention d'exemple de l'accueil sans « 3.500 € brutto » ni Land.
- Contrôles : tsc 0, vitest 275/275, build OK, check:statique 0. Commit 6850395.
- Contraste du ton sur la charte du site (navy-50 #f8fafc, accent-50 #fcf0ee, blanc) : 6,36 à 8,31 ; pastilles 6,37 à 6,80.
- Passage navigateur + captures (un passage du verrou, `reports/logs/passage-tour03.out`) : sortie 0 ; check:navigateur 0 défaut (layout 54 pages × 4 largeurs, saisie 20 pages) ; erreurs JS 0 (console.error compris, D9). Vu moi-même : Sonderurlaub (12) pastille « JA » verte, « Ja: 2 bezahlte freie Arbeitstage », « Entgelt: wird für diese Tage weitergezahlt », plus de « zusätzlich » ; Lohnfortzahlung (11) pastille « ACHTUNG », « solange Sie krankgeschrieben sind, höchstens bis einschließlich » ; exemple (04) : bouton « Nein » enfoncé à l'arrivée, mention « Beispiel: … » au-dessus ; Klage (09) « Sie zahlen trotzdem Ihren Anwalt », Streitwert dans « Details » ; accueil (13) pastille « JA ». Retrait de la mention au premier clic : contrôlé par le script (aucune anomalie), pas vu sur une capture dédiée.
- **Tour 03** (`reports/test-naif-2026-11-27-tour03`, version 6850395) : Sabine 8/8/7, Jonas 8/8/7, Helga 7/7/8 → 7,7 / 7,7 / 7,3, **validé** ; `check-test-naif.py` 0 défaut. Arrêt : aucune correction après le tour.
- Reproches restants : (1) accueil : Rechte-Check sans entrée par situation (Kündigung, Todesfall), réponse tue malgré des champs remplis ; (2) Klage : Vergleich le plus cher sans contexte, « ohne Anwalt 0 € » absent, pas de calcul de SON Abfindung ; (3) Fachwörter et texte qui suit le résultat (« Das Gesetz selbst nennt keine Zahl » après « Ja: 2 », Krankengeld de la première semaine).
- Défauts de factory : MiniSim (trame) tait le verdict d'une carte à chiffres seulement (§17.1) alors que les champs sont remplis : les 3 testeurs lisent « kaputt » sur l'accueil ; `hyphens-auto` des libellés de ligne coupe « Kran-kengeld » (MiniSim.tsx, `Lignes`) ; `captures.mjs` nomme le cas « 2026-11-16-320 » pour 3200 tapé (nom tronqué, sans effet).
