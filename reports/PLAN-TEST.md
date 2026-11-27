# Plan de test — arbeitnehmerrechner.de (site n° 12, droits du salarié, DE + EN)

État au 2026-11-27 soir, tour 03 : correctifs D3 à D9 portés, Sonderurlaub corrigé (§ 29 Abs. 3 TVöD). Gestes des choix : boutons `[data-choix=…]`.

## Réglages

- Port : **auto** (port libre choisi sous le verrou par `check-puis-captures.sh`).
- Langue du test : `--langue=de-DE` (fuseau Europe/Berlin). Second passage facultatif en anglais : `--langue=en-GB`, chemins `/en/…`.
- Site : `--site=arbeitnehmerrechner.de`.
- Lancement (sous le verrou, contrôles navigateur d'abord) :

```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh \
  ~/Documents/GitHub/a-publier/Mottalib-10M/arbeitnehmerrechner.de auto \
  ~/Documents/GitHub/a-publier/Mottalib-10M/arbeitnehmerrechner.de/reports/test-naif-2026-11-XX/captures \
  --langue=de-DE --site=arbeitnehmerrechner.de \
  / /de/kuendigungsschutzklage/ /de/lohnfortzahlung/ /de/sonderurlaub-todesfall/ /de/arbeitszeugnis/ /de/resturlaub/ /de/elternzeit-beantragen/ \
  --neuf '<cas 1>' '<cas 1 bis>' --neuf '<cas 2>' --neuf '<cas 3>' '<cas 3 bis>'
```

## Gestes de capture

- Champ nombre ou date : `taper=#<id>=<valeur>`. Une date se tape au format ISO `AAAA-MM-JJ` (champ `type="date"`).
- Identifiant d'un champ : `outil-<mini>-<champ>` sur une page outil, `home-rechte-<champ>` sur l'accueil.
- Liste déroulante (plus de 5 options) : `choisir=#<id>=<valeur>`.
- Choix en boutons (5 options au plus, Oui / Non compris) : `[data-boutons] button[data-choix=<valeur>]` ; viser l'outil du haut :
  `cliquer=#outil [data-choix="2"]`. Le bouton choisi porte `aria-pressed="true"` ; depuis D8, le bouton d'exemple est
  enfoncé à l'arrivée (`data-par-exemple`), un champ `choisir` n'a aucun bouton enfoncé.
- Replis sous le résultat (« Details », « Quellen ») : capturés tout seuls dans l'image « -replis » ; `ouvrir=#outil details` pour un repli précis.
- Ne pas mettre de `|` dans un sélecteur (c'est le séparateur des gestes).

## Cas par persona (valeurs à taper après `--neuf`)

Résultats attendus calculés par le moteur du site le 2026-11-26 (à comparer à la capture ; un écart = défaut).

### 1. Cœur de cible, 45 ans — Sabine, employée de bureau, Hesse

Portrait : 45 ans, employée dans une entreprise de 60 personnes depuis le 1er septembre 2015, 3 200 € brut par mois, à l'aise avec son téléphone, ne connaît rien au droit du travail, ne lit pas les longs paragraphes. Elle a trouvé sa lettre de licenciement dans la boîte le lundi 16 novembre 2026. Sa question : « jusqu'à quand puis-je contester, et combien ça me coûte ? »

```
--neuf '/de/kuendigungsschutzklage/|taper=#outil-klagefrist-zugang=2026-11-16|taper=#outil-klagefrist-brutto=3200'
       '/de/kuendigungsschutzgesetz/|taper=#outil-kschg-vollzeit=60|taper=#outil-kschg-eintritt=2015-09-01'
```

Attendu, page 1 : « Klage muss beim Arbeitsgericht sein bis » **Montag, 7. Dezember 2026** ; totaux par scénario : mit Anwalt, Vergleich 2.739,38 € ; Urteil gewonnen « Sie zahlen trotzdem Ihren Anwalt » 1.963,50 € ; Urteil verloren 2.529,50 € ; ohne Anwalt, Urteil verloren 566,00 € ; Streitwert 9.600 € dans « Details » ; « Nächster Schritt » : Klage einreichen, Rechtsantragstelle, lien « Gilt das Kündigungsschutzgesetz für mich? Jetzt prüfen → » ; bloc « Beispiel » de la page replié.
Attendu, page 2 : réponse en gros **Ja, er gilt für Sie** ; dessous « Nötig: mehr als 10 Beschäftigte und mehr als 6 Monate im Betrieb » ; Ihr Betrieb zählt 60 Beschäftigte ; Monate im Betrieb 134 ; étape suivante : Klage innerhalb von 3 Wochen, lien vers la Klagefrist.

### 2. Jeune pressé, 24 ans — Jonas, premier emploi

Portrait : 24 ans, a commencé un nouveau poste le 2 novembre 2026, tombe malade le 23 novembre 2026 (troisième semaine). Très à l'aise avec les apps, ferme la page s'il ne comprend pas en quelques secondes. Sa question : « mon patron me paie-t-il pendant que je suis malade ? »

```
--neuf '/de/lohnfortzahlung/|taper=#outil-lohnfortzahlung-beginn=2026-11-23|taper=#outil-lohnfortzahlung-eintritt=2026-11-02'
```

(Le choix « Wegen derselben Krankheit … schon krankgeschrieben? » reste sur **Nein**, valeur par défaut.)

Attendu : réponse en gros **Noch nicht: Ihr Arbeitgeber zahlt erst ab Montag, 30. November 2026** ; dessous « Dann zahlt er, solange Sie krankgeschrieben sind, höchstens bis einschließlich: Sonntag, 10. Januar 2027 » ; alerte « Vor diesem Tag zahlt Ihr Arbeitgeber nichts … » ; höchstens noch 42 Kalendertage ; Krankengeld ab 11. Januar 2027 ; étape suivante « Melden Sie sich sofort bei Ihrem Arbeitgeber krank und fragen Sie Ihre Krankenkasse … » + lien « Bis wann muss die Krankschreibung da sein? → » ; bloc « Beispiel » replié.

### 3. Senior méfiant, 61 ans — Helga, employée de mairie (lit l'allemand couramment)

Portrait : 61 ans, employée administrative d'une ville (convention TVöD) depuis le 1er avril 1998, 180 collègues, 5 jours par semaine. Téléphone pour WhatsApp et la météo, lit lentement, se méfie de l'e-mail, ne comprend pas les sigles. Sa mère vient de mourir. Sa question : « ai-je droit à des jours payés pour l'enterrement ? » Second essai (réponse qui dépend de l'ancienneté) : ses droits sur l'accueil.

```
--neuf '/de/sonderurlaub-todesfall/|cliquer=#outil [data-choix="2"]|choisir=#outil-sonderurlaub-wer=4'
       '/de/|taper=#home-rechte-beschaeftigte=180|taper=#home-rechte-eintritt=1998-04-01'
```

(`data-choix=2` = « Stadt, Gemeinde, Landkreis oder Bund (Tarifvertrag TVöD) », sigles expliqués sous les boutons ; option 4 de la liste = « Mutter oder Vater ».)

Attendu, page 1 : pastille « JA », réponse en gros **Ja: 2 bezahlte freie Arbeitstage** ; dessous « Entgelt: wird für diese Tage weitergezahlt » (plus de « zusätzlich … bis zu 3 Tage ») ; étape suivante « Sagen Sie Ihrer Personalabteilung Bescheid … ».
Attendu, accueil : réponse en gros **Ja, das Kündigungsschutzgesetz gilt für Sie** ; Mindesturlaub 20 Arbeitstage ; Lohn bei Krankheit bis 6 Wochen ; gesetzliche Frist mindestens 7 Monate zum Monatsende ; Betriebsrat möglich ja ; étape suivante (Klage innerhalb von 3 Wochen) + lien « Letzten Tag für die Klage berechnen → ».

## À dire aux testeurs (consigne)

- Avant le site, la personne a vu un résultat Google : le titre de la page et deux lignes de description.
- Captures de son cas : celles qui suivent le `--neuf` de son numéro ; dire les valeurs tapées (ci-dessus).
- Les pages du sitemap sont capturées avec l'exemple du site (personne employée depuis le 1er mars 2022, 25 salariés, 3 500 € brut) : ce n'est pas leur cas.
- Sur les pages dont le résultat est un oui/non (accueil, Kündigungsschutzgesetz, Zwischenzeugnis, Abmahnung, Betriebsrat, Arbeitszeitgesetz, Urlaub verfällt), le verdict est remplacé par « Geben Sie Ihre eigenen Angaben ein … » tant que rien n'est tapé : c'est voulu.

## À relire sur les captures avant de lancer les testeurs

- L'en-tête tient-il sur une ligne à 390 px (nom du site + « en » + menu) ?
- Le champ date s'affiche-t-il au format allemand (TT.MM.JJJJ) ?
- Page Sonderurlaub : les trois boutons (« Kein Tarifvertrag », « TVöD (Bund, Kommunen) », « TV-L (Länder) ») tiennent-ils sans déborder ? La liste « Wer ist gestorben? » a 7 options, dont une longue (« Lebensgefährtin oder Lebensgefährte (unverheiratet, gemeinsamer Haushalt) »).
- Page Elternzeit : avec l'exemple, le dernier jour tombe un dimanche et une alerte le dit ; vérifier qu'elle se lit sous la date.
- Page Arbeitszeugnis : les listes portent des phrases longues entre guillemets ; vérifier qu'elles ne sont pas coupées.
