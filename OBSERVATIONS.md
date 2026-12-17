## Exercice 1 - Écrire un test de disponibilité
- Manipulation : node scripts/build.mjs, python3 -m http.server, node scripts/smoke.mjs
- Attendu : vérification réussie pour "local", état "ouvertes"
- Observé : à compléter.
- Explication : à compléter.
- Preuve : sortie de la commande

## Exercice 2 - Vérifier le candidat et préparer les artefacts
- Manipulation : push workflow pages.yml, consultation Actions
- Attendu : job prepare vert, artefacts candidat et secours-pages archivés
- Observé : à compléter.
- Explication : à compléter.
- Preuve : lien vers le run, artefacts disponibles

## Exercice 3 - Publier et restaurer une version automatiquement
- Manipulation : push sur main, consultation run CD ateliers
- Attendu : deux jobs verts (prepare, publish), site accessible avec "Inscriptions ouvertes", version.txt = SHA du commit
- Observé : URL Pages, SHA du candidat
- Explication : à compléter.
- Preuve : lien du run initial, URL Pages, version.txt

## Exercice 4 - Simuler une régression et confirmer le rollback
- Manipulation : branche test/titre-invalide (PR), modification "Inscriptions closes" sur main, push, run rouge, rollback, git revert, push, run vert
- Attendu : prepare échoue pour PR, publish ignoré ; sur main : candidat publié, contrôle métier échoue, secours restauré, run rouge conservé, revert corrige l'historique
- Observé : SHA du candidat défaillant, SHA du secours, SHA du correctif final
- Explication : différence rollback (déploiement) vs revert (historique Git)
- Preuve : liens runs incident et retour au vert, résultats contrôles avant/après publication, restauration vérifiée

## Exercice 5 - Comparer les stratégies de déploiement
- Blue-Green : deux environnements complets, bascule trafic
- Canary : 5% utilisateurs sur nouvelle version (réponse : Canary)
- Rolling : remplacement progressif des instances
- A/B : variantes pour comparer comportement
- Approbation manuelle : placée avant le job publish pour livraison continue ; sans approbation → déploiement continu automatique