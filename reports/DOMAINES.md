# Domaines — Arbeitnehmerrechte DE — vérifiés le 2026-11-26

Commande : `bash ~/Documents/GitHub/_trame/check-domaines.sh google.com …` (témoin google.com = « pris »).
Aucun dossier de ces noms dans `a-publier/Mottalib-10M/`, aucun `_cfg` existant, aucun dans `domaines-ovh.txt`.
`.de` : ouvert aux non-résidents (DENIC exige seulement un contact administratif joignable), vendu par OVH. Rien acheté.

| Domaine | Longueur | Pourquoi | Disponible | Passé vierge | Achetable |
|---|---|---|---|---|---|
| **arbeitnehmerrechner.de** | 19 | « Arbeitnehmer » = la personne servie, « Rechner » = ce que fait chaque page ; s'entend une fois | LIBRE | oui | oui (.de, OVH) |
| meinearbeitsrechte.de | 18 | dit la promesse (« mes droits au travail ») au plus près de la requête « Arbeitnehmerrechte » | LIBRE | oui | oui |
| arbeitsrechterechner.de | 20 | « Rechner für Arbeitsrechte », exact mais « rechte-rechner » se prononce mal | LIBRE | oui | oui |

Refusés ou pris : arbeitnehmerrechte.de, arbeitsrechtrechner.de, arbeitsrechtcheck.de, jobrechte.de (pris) ;
kuendigungsschutzrechner.de et rechteimjob.de libres mais écartés (trop étroit / trop vague) ; arbeitnehmerrechte-rechner.de écarté (tiret).

**Ma préférée : arbeitnehmerrechner.de**, parce qu'elle dit à la fois pour qui et quoi (un calcul par droit), sans tiret ni chiffre,
dans la famille de noms qui marche au portefeuille (« …rechnen.de », « …rechner.de ») sans en copier aucun.

## Revérification au moment de la construction (2026-11-26, soir)
`bash _trame/check-domaines.sh google.com arbeitnehmerrechner.de meinearbeitsrechte.de arbeitsrechterechner.de` :
google.com pris (témoin) ; les trois LIBRES et « passé vierge ». Rien acheté.
