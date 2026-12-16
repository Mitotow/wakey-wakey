# État des maquettes

À tenir à jour après chaque session Figma.

## Où on en est (2026-12-13)

Refonte V1 appliquée (retour utilisateur du 2026-12-13). Les scripts de [../scripts/](../scripts/) ont tous été exécutés : ne pas les relancer, ils créeraient des doublons. Ils restent comme exemples de construction.

## Page `Écrans V1` (id 0:1)

Disposition (refaite par l'utilisateur le 2026-12-13) : les écrans principaux sur la ligne y = 0, une colonne par numéro ; les variantes (05b, 08b…) sous leur écran parent, même x, y = 932.

| Écran                                     | Id     | x, y      | Contenu                                                                                                                                                                                                                                                                            |
| ----------------------------------------- | ------ | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01 · Connexion                            | 8:2    | 0, 0      | Apple, Google, e-mail ; soleil levant.                                                                                                                                                                                                                                             |
| 02 · Mes réveils                          | 15:398 | 473, 0    | **Écran principal.** Titre + « Prochain réveil dans… », bouton +, bandeau de rappel « C'est ton tour pour jeudi », 3 réveils façon Android dont un sans répétition (ligne des jours masquée, ajouté par l'utilisateur), barre d'onglets (Réveils actif).                           |
| 03 · Modifier un réveil                   | 15:493 | 946, 0    | Sélecteur d'heure en roue, « Sonne dans… », répéter (chips L→D, jours déjà pris grisés), groupe, snooze, supprimer (bouton à contour). Pas de ligne Son (retirée par l'utilisateur : c'est toujours le son du groupe).                                                             |
| 04 · Groupe – semaine                     | 16:156 | 1419, 0   | Roue crantée, avatars seuls, « Cette semaine » : chaque jour = qui choisit + « Son choisi » ou « En attente », jamais de détail (même pour un jour passé). Jeudi (ton tour) surligné. Onglets (Groupes actif).                                                                     |
| 05 · Paramètres du groupe                 | 16:321 | 1892, 0   | Feuille modale sur une copie de 04 : membres 5/10, code d'invitation (copier, partager), jours de réveil personnalisés, rotation automatique, **photo pour couper le réveil** (interrupteur, activé dans l'exemple), « Quitter le groupe » en contour rouge.                       |
| 05b · Quitter le groupe – confirmation    | 22:527 | 1892, 932 | Copie de 05 + popup « Quitter « Les lève-tôt » ? » : bouton rouge plein « Quitter le groupe », « Annuler ».                                                                                                                                                                        |
| 06 · Préparer le réveil                   | 16:431 | 2365, 0   | Son (obligatoire, rempli), Média (optionnel, vidéo 30 s et 20 Mo max), Texte (optionnel), « Valider le réveil », « Passer mon tour » + « Le réveil de mercredi (Hugo) sera rejoué jeudi. »                                                                                         |
| 07 · Découper le son                      | 17:434 | 2838, 0   | Cadre 30 s fixe, onde qui glisse dessous, plage 0:42 → 1:12, position dans le fichier, « Écouter le passage », « Utiliser ce passage ».                                                                                                                                            |
| 08 · Découper la vidéo                    | 17:544 | 3311, 0   | Aperçu (fichier 0:48 · 18 Mo), pellicule qui glisse sous un cadre 30 s, plage, « Garder le son de la vidéo » (activé par défaut), « Utiliser ce passage ».                                                                                                                         |
| 08b · Découper la vidéo – son déjà choisi | 20:497 | 3311, 932 | Copie de 08 + popup « Remplacer ton son ? » : le son de la vidéo annule et remplace le son choisi. « Utiliser le son de la vidéo » / « Garder « Klaxon de camion » ».                                                                                                              |
| 09 · Réveil                               | 17:604 | 3784, 0   | Écran ouvert depuis l'alarme : groupe, date, heure, média étiré sur la hauteur disponible, message, « Arrêter », « Snooze · 5 min » (bouton à contour). Plus de bloc « Léa t'a réveillé » (retiré par l'utilisateur).                                                              |
| 09b · Réveil – photo pour couper          | 28:670 | 3784, 932 | Si le groupe a activé « Photo pour couper le réveil », « Arrêter » sur 09 ouvre la caméra frontale : « Prends-toi en photo », cadre de visage en pointillés, « Le réveil sonne tant que la photo n'est pas prise. », bouton rond orange (appareil photo). Retour possible vers 09. |

Anciens écrans supprimés : 02 · Accueil (8:47), 03 · Groupe – semaine (8:151), 04 · Choisir le son (9:197), 05 · Découper le son (9:287), 06 · Mes horaires (9:395).

## Points à faire valider par l'utilisateur

- Limite de taille des vidéos (20 Mo proposés).

## Pistes suivantes

- Onglet Groupes : liste des groupes, créer un groupe, rejoindre avec un code.
- Profil : pseudo, avatar, supprimer le compte.
- Bibliothèque du groupe (choix d'un son déjà importé).
- Variante d'état vide de 06 (aucun son encore choisi : « Importer » / « Bibliothèque »).
- Écrans d'autorisations (AlarmKit iOS, alarmes exactes et batterie Android).
- Mode clair (mode `Clair` dans la collection Couleurs).
