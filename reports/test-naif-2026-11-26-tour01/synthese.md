# Synthèse — tour 01 (2026-11-26), version testée 6982202

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Sabine (45 ans, Kündigungsschutzklage) | 8 | 7 | 7 |
| 2 Jonas (24 ans, Lohnfortzahlung) | 8 | 6 | 7 |
| 3 Helga (61 ans, Sonderurlaub) | 8 | 7 | 7 |
| Moyenne | 8,0 | 6,7 | 7,0 |

Non validé : Facilité 6,7 (seuil 7). Corrections dans le commit 45c2796, tour 02 lancé.

## Difficultés

- T1-1 Klage, coûts sans total, scénarios croisés : corrigé (lignes regroupées par scénario « Sie einigen sich (Vergleich) » puis « Das Gericht entscheidet (Urteil) », Streitwert en dernier avec « nur Rechengrundlage, kein Betrag, den Sie zahlen »).
- T1-2 « Vergleich » jamais expliqué : corrigé (chapeau « bei einer Einigung (Vergleich) und bei einem Urteil », libellés, « beim Vergleich kommt eine Einigungsgebühr dazu »).
- T1-3 Réserve des jours fériés régionaux cachée dans « Details » : corrigé (alerte sous la date : « Das ist der letzte Tag. Reichen Sie die Klage einige Tage früher ein… »). Description Google non retenu pour cette partie (les fériés nationaux sont bien comptés).
- T1-4 Date sans jour de la semaine : corrigé (« Montag, 7. Dezember 2026 »). Décompte « noch X Tage » : non retenu (le résultat dépendrait du jour de visite, la date suffit).
- T1-5 Texte long qui garde les chiffres de l'exemple, « Teuer ist die Klage selten » : corrigé sur la page Klage (« Im Beispiel mit 3.500 € … », « Die Kosten sind begrenzt »). Page Kündigungsschutzgesetz (Abfindung de l'exemple dans le repli) : non retenu (texte de fond replié, déjà présenté comme exemple).
- T1-6 Rien sur « sans avocat » ni la marche à suivre : corrigé (note du résultat : pas d'avocat obligatoire en première instance, Rechtsantragstelle ; fait déjà sourcé dans la FAQ de la page).
- T1-7 KSchG « Ja, er gilt » sans conséquence, jargon : corrigé (« Das heißt: Eine Kündigung können Sie vom Arbeitsgericht prüfen lassen, Frist 3 Wochen », « Ihr Betrieb zählt … 60 Beschäftigte », « Nötig: mehr als 10 Beschäftigte »). Montant de l'Abfindung dans ce résultat : non retenu (outil d'une autre page, § 1a).
- T1-8 KSchG, trois champs d'effectif et repli « Ende 2003 » : non retenu (la pondération du temps partiel décide près du seuil de 10 ; le libellé du repli vient de la trame).
- T2-1 Lohnfortzahlung, le gros résultat répond à « jusqu'à quand » alors qu'il n'est pas encore payé : corrigé (pendant la Wartezeit : « Ihr Arbeitgeber zahlt erst ab — Montag, 30. November 2026 », puis « und dann bis einschließlich … »).
- T2-2 Bloc orange trop long et juridique : corrigé (réécrit en phrases courtes).
- T2-3 Aucune suite pratique : corrigé pour la démarche (« Melden Sie sich dort », Krankenkasse). Montant du Krankengeld : non retenu (aucun chiffre du Krankengeld sans source lue).
- T2-4 « Beginn des Arbeitsverhältnisses » prérempli sans alerte : corrigé (« Im Job seit » + aide « Wichtig: In den ersten 4 Wochen im neuen Job zahlt der Arbeitgeber noch nicht »).
- T2-5 Libellés des lignes secondaires : corrigé (« Der Arbeitgeber zahlt höchstens noch 42 Kalendertage », « Danach zahlt die Krankenkasse Krankengeld ab », la ligne « wieder ab » passe dans Details).
- T2-6 Titre et description Google « Ende der 6 Wochen » : non retenu (titre tenu par le mot-clé de la page, check-motcle et check-snippets ; à revoir avec les volumes du Keyword Planner).
- T2-7 Accueil : « Lohn bei Krankheit — bis 6 Wochen » sans condition, maladie loin dans la page : non retenu (la ligne dit déjà « erst nach 4 Wochen im Job » quand l'entrée est récente ; l'ordre des rubriques suit le menu).
- T2-8 FAQ du premier mois trop loin, texte long sur l'exemple : non retenu (la réponse est désormais dans le résultat lui-même ; le texte dit « Im Beispiel »).
- T3-1 Sonderurlaub, phrase « Einen gesetzlichen Sonderurlaub … gibt es nicht » sous « 2 Arbeitstage » : corrigé (« Feste Tage stehen im Tarifvertrag oder im Arbeitsvertrag: Das Gesetz selbst nennt keine Zahl. »).
- T3-2 « Weitere Tage nach Ermessen — bis zu 3 » : corrigé (« In dringenden Fällen zusätzlich möglich, wenn der Arbeitgeber zustimmt (kein Anspruch) — bis zu 3 Tage », § 29 Abs. 3).
- T3-3 Boutons à sigles : corrigé (question « Wo arbeiten Sie? », boutons « Stadt, Gemeinde, Landkreis oder Bund (Tarifvertrag TVöD) », « Bundesland (Tarifvertrag TV-L) », « Anderer Arbeitgeber »).
- T3-4 Aucune étape suivante : corrigé (« So gehen Sie vor: Sagen Sie Ihrer Personalabteilung Bescheid und nennen Sie die Tage, die Sie brauchen »). Jour du décès ou de l'enterrement remonté sous le résultat : non retenu (réponse dans la FAQ de la page).
- T3-5 Accueil avec ses chiffres (20 jours, Betriebsrat, 7 mois) : corrigé pour l'avertissement (« Das ist das gesetzliche Minimum: Ein Tarifvertrag (zum Beispiel im öffentlichen Dienst) … », libellés « Gesetzlicher Mindesturlaub », « gesetzliche Frist mindestens »). « Personalrat » : non retenu (loi sur la représentation du personnel non lue).
- T3-6 Champ « Beschäftigte im Betrieb » et son aide : corrigé (« Eine ungefähre Zahl genügt; … »).
- T3-7 Mots juridiques dans les textes de fond : non retenu (textes repliés ; les résultats, eux, sont réécrits ci-dessus).
- T3-8 Exemple pré-rempli pris pour un résultat, « Menü », « EN » : non retenu (mention d'exemple, menu et bouton de langue sont ceux de la trame, hors de ce site).
