# Synthèse — tour 02 (2026-11-27), version testée 0944e09

Portage du correctif D de la factory (réponse en gros, étape suivante, champs décisifs, exemple de page dans `<Exemple>`), sur 45c2796. Un seul tour, aucune correction après le tour (BRIEF-PORTAGE-D) : les difficultés ci-dessous sont des décisions pour le tour suivant.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Sabine (45 ans, Kündigungsschutzklage) | 8 | 8 | 7 |
| 2 Jonas (24 ans, Lohnfortzahlung) | 8 | 8 | 8 |
| 3 Helga (61 ans, Sonderurlaub) | 8 | 8 | 7 |
| Moyenne | 8,0 | 8,0 | 7,3 |

Validé : aucune note sous 6, chaque moyenne ≥ 7. Tour 01 : 8,0 / 6,7 / 7,0.

## Difficultés

- T1-1 / T2-2 Encadré « BEISPIEL » sous le résultat avec les chiffres de l'exemple : non retenu (dans la capture normale l'encadré est replié dès la saisie, vérifié sur 09-…-suite3 ; son texte ne se lit que dans la capture « -replis », qui ouvre tout). À reprendre au tour suivant : la phrase d'exemple de la Klage ne cite pas le cas « Urteil verloren ».
- T1-2 « Sie gewinnen: Sie zahlen insgesamt » pris pour une erreur : non retenu (aucune correction après le tour) ; à faire : « Sie gewinnen: Sie zahlen trotzdem Ihren eigenen Anwalt ».
- T1-3 Pas de calcul de SON Abfindung sur la page KSchG : non retenu (outil § 1a sur une autre page ; lien à ajouter au tour suivant).
- T1-4 Coût « ohne Anwalt, Vergleich / gewonnen » absent : non retenu (aucune correction après le tour) ; à faire : deux lignes à 0 € (§ 12a ArbGG, Vorbemerkung 8 KV GKG déjà sourcés).
- T1-5 Feiertage du Land non comptés, Land jamais demandé : non retenu (jours fériés des Länder non sourcés dans le site).
- T1-6 Pas de compte à rebours « noch 10 Tage » : non retenu (le résultat dépendrait du jour de visite, déjà décidé au tour 01).
- T1-7 / T2-7 / T3-5 Accueil : exemple sans résultat, « Nötig » orphelin : non retenu (aucune correction après le tour) ; défaut réel du correctif D : la ligne secondaire `head` (« Nötig ») reste affichée quand le verdict est tu (voir défauts de factory) ; « 3.500 € brutto, Nordrhein-Westfalen » de l'exemple général à retirer de cette mention.
- T1-8 Repli « Ende 2003 » et « 134 Monate » : non retenu (déjà décidé au tour 01 pour le repli ; « Jahre und Monate » à faire au tour suivant).
- T2-1 « bis 10. Januar » lu comme payé jusqu'en janvier : non retenu (aucune correction après le tour) ; à faire : remonter « solange Sie krankgeschrieben sind » sous la date.
- T2-3 Montant et droit au Krankengeld : non retenu (aucun chiffre du Krankengeld sans source lue, § 47 SGB V non lu).
- T2-4 Deux périodes de Krankengeld présentées séparément : non retenu (aucune correction après le tour) ; frise à étudier.
- T2-5 Oui / Non sans bouton enfoncé, « Beispiel: Nein » : non retenu (comportement voulu du correctif D de la factory, `choixPresse`).
- T2-6 / T3-3 FAQ du cas trop loin : non retenu (ordre des blocs de la trame).
- T2-8 Accueil sans accès direct par situation : non retenu (aucune correction après le tour).
- T3-1 « In dringenden Fällen zusätzlich … bis zu 3 Tage » lu comme 2 + 3 : non retenu (aucune correction après le tour) ; à corriger en priorité : le libellé « zusätzlich » vient de ce portage et va plus loin que § 29 Abs. 3 TVöD (« in sonstigen dringenden Fällen ») ; écrire « In anderen dringenden Fällen kann der Arbeitgeber bis zu 3 Tage gewähren (kein Anspruch) ».
- T3-2 Jour des obsèques absent du résultat : non retenu (réponse dans la FAQ ; à remonter au tour suivant si sourcée).
- T3-4 / T3-6 Accueil : minimum légal seulement, pas de TVöD, « Betriebsrat » pour une mairie : non retenu (« Personalrat » : loi sur la représentation du personnel non lue).
- T3-7 Jargon juridique dans le texte de fond : non retenu (texte replié, déjà décidé au tour 01).
- T3-8 « Betrieb » pour une administration : non retenu (même raison que T3-4).
