# Produit : ce qu'il faut savoir pour maquetter

Résumé du document de conception (hors dépôt) limité à l'interface, **mis à jour avec les décisions de revue du 2026-12-13** (section « Décisions de revue »). Ces décisions priment sur le document de conception tant qu'il n'a pas été mis à jour. Un document plus récent fourni par l'utilisateur prime sur les deux.

## Concept

Un groupe d'amis (2 à 10) se réveille ensemble. Chaque jour de réveil du groupe, un membre, le **chooser**, prépare le réveil : un son, et en option un média et un texte. Tous les membres reçoivent ce réveil, chacun à **sa propre heure**. Ton fun et social : on se chambre entre potes.

Exemple de référence : groupe « Les lève-tôt ». Lundi, Thomas importe un klaxon et écrit « Debout les nazes ». Léa se lève à 6h30, Hugo à 7h45 : chacun entend le son de Thomas à son heure.

## Décisions de revue (2026-12-13)

1. **Sobriété visuelle** : une seule couleur d'accent (orange `accent/sunrise`) réservée à l'action principale et à l'état actif. Pas de dégradé sur les cartes, avatars neutres, pas de couleur par statut.
2. **L'écran principal est « Mes réveils »**, avec la barre d'onglets (Réveils, Groupes, Profil). Configuration des réveils **façon app Horloge Android** : une liste de réveils (heure, jours de répétition, groupe, interrupteur), un bouton + pour en ajouter, et un écran d'édition (sélecteur d'heure, puis répétition par jour, groupe, snooze). Un **bandeau de rappel** s'affiche en haut quand c'est ton tour de préparer un réveil.
   - Règle validée : un seul réveil par jour et par groupe. Chaque réveil de « Mes réveils » indique quel groupe intervient. Les jours déjà pris par un autre réveil du même groupe sont grisés dans l'édition.
   - Désactiver un réveil (ou retirer un jour) = ne pas être réveillé ce jour-là. C'est ce qui remplace l'ancienne « désinscription d'un jour ».
3. **Écran du groupe** : avatars des membres seulement (plus de noms), une roue crantée ouvre les **paramètres du groupe** en feuille modale : liste des membres, code et lien d'invitation, **jours de réveil personnalisés** du groupe (les autres jours, pas de réveil de groupe), rotation automatique des choosers, quitter le groupe. Le bouton « Inviter » disparaît de l'écran.
4. **Pas de spoil** : le planning n'affiche que qui choisit et un seul statut, « Son choisi » ou « En attente » (voir aussi le point 8). Il n'y a plus de statut « Verrouillé » ni « Désinscrit ».
5. **Le chooser peut passer son tour**, depuis « Préparer le réveil ». Le réveil du joueur précédent est alors rejoué : si Thomas passe le jeudi, le réveil préparé par Hugo pour mercredi sonne à nouveau jeudi. Personne d'autre n'a à choisir.
6. **Préparer le réveil** : 3 entrées. **Son** obligatoire (import depuis le téléphone, ou bibliothèque du groupe). **Média** optionnel (image, GIF ou vidéo). **Texte** optionnel (140 caractères max).
7. **Découpe** : à l'import d'un son (30 s max) et d'une vidéo. Le cadre de sélection est fixe au centre et on fait glisser l'onde ou la pellicule dessous, avec plage horaire et position dans le fichier affichées, et pré-écoute. **Vidéo : 30 s max**, avec une limite de taille pour garder un téléchargement léger (20 Mo proposés, à confirmer).

### Retouches du 2026-12-13 (après modifications à la main de l'utilisateur dans Figma)

8. **Planning du groupe** : chaque jour n'affiche que qui choisit et le statut (« Son choisi » / « En attente »). Jamais de détail, même une fois le réveil passé. Le contenu ne se découvre qu'au réveil.
9. **Réveil sans répétition** possible (sonne une fois) : la ligne des jours est alors masquée dans la liste.
10. **Édition d'un réveil** : pas de choix de son, c'est toujours le son préparé dans le groupe.
11. **Son de la vidéo gardé par défaut.** Si un son est déjà choisi dans « Préparer le réveil », une popup prévient que le son de la vidéo annule et remplace ce son, avec deux choix : utiliser le son de la vidéo, ou garder le son choisi (la vidéo est alors muette).
12. **Écran de réveil** : pas de bloc « X t'a réveillé ». Le média occupe toute la hauteur disponible, avec le message en dessous.
13. **Boutons** : les actions secondaires (« Supprimer ce réveil », « Snooze ») ont un contour (variante Secondaire). « Quitter le groupe » est en rouge (contour rouge) et ouvre une popup de confirmation avec un bouton rouge plein.
14. **Photo pour couper le réveil** (demande du 2026-12-13) : paramètre de groupe, activable ou non dans les paramètres du groupe. Activé, chaque membre doit se prendre en photo (caméra frontale, visage dans le cadre) pour arrêter son réveil ; « Arrêter » ouvre alors la caméra. Le snooze reste sur l'écran de réveil. À trancher : la photo est-elle partagée au groupe ou seulement vérifiée ?

## Vocabulaire de l'interface

- **Groupe**, **membre**, **admin** (paramètres du groupe, invitations, choosers).
- **Chooser** du jour (dans l'UI : « Léa choisit », « C'est ton tour »).
- **Réveil (personnel)** : heure + jours de répétition + groupe, réglé par chaque membre.
- **Réveil du groupe** : le contenu préparé par le chooser pour un jour.
- **Heure limite** : le chooser valide la veille avant 21h. Sans choix : son par défaut et message générique.
- **Bibliothèque du groupe** : sons importés, réutilisables.

## Parcours V1

1. Compte : Apple, Google ou e-mail (code OTP), puis pseudo et avatar.
2. Créer un groupe, inviter (code de 8 caractères valable 7 jours, ou lien, depuis les paramètres du groupe). Rejoindre avec un code.
3. Régler ses réveils (écran principal).
4. Admin : jours de réveil du groupe, choosers (manuel ou rotation).
5. Chooser : préparer le réveil (son, média, texte) avant 21h la veille. Rappel push à 20h et bandeau dans l'app.
6. Au réveil : le son sonne même app fermée, téléphone verrouillé ou en silencieux. L'écran de l'app montre le média en grand et le message.
7. Quitter un groupe, supprimer son compte (obligatoire pour l'App Store).

## Contraintes techniques visibles à l'écran

- Sur **iOS**, l'alarme est dessinée par le système (AlarmKit) : pas de média ni de mise en page libre. L'écran riche s'affiche quand on ouvre l'app depuis l'alarme. Sur **Android**, l'écran de réveil est une activité plein écran de l'app.
- Son de réveil limité à 30 s (contrainte iOS).
- Autorisations à prévoir : AlarmKit (iOS 26+), alarmes exactes et plein écran (Android), guide vers les réglages batterie (Samsung, Xiaomi…).

## Après la V1

- Messages vocaux enregistrés dans l'app (un son de plus pour le chooser).
- Fil du matin (qui a coupé son réveil, réactions), notification de snooze, autres « missions » pour couper le réveil (la photo est passée en V1, point 14), streaks et stats. Signaler ou exclure un membre.
- Hors périmètre : montre, widget, web app, chat complet.
