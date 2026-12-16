# Système de design local (fichier WakeyWakey-IHM)

Tout est local au fichier, sur la page `Fondations & composants` (id `3:38`). Ids relevés le 2026-12-13. Les scripts retrouvent les composants **par leur nom** (voir [../scripts/_prelude.js](../scripts/_prelude.js)) : garde les noms stables.

## Règle de couleur (revue du 2026-12-13 : « trop de couleur »)

- **Un seul accent** : `accent/sunrise`, réservé à l'action principale (bouton primaire, bouton +), à l'état actif (onglet, interrupteur, chip) et à un seul repère par écran (ex. « c'est ton tour »).
- Tout le reste est en neutres : `bg/*`, `border/subtle`, `text/*`. Statuts, avatars et icônes sont neutres.
- Pas de dégradé sur les cartes. Seule exception : le soleil de l'écran de connexion.
- `accent/sun`, `accent/lilac`, `status/success`, `status/warning` et les `*-soft` sont **en réserve** : ne pas les utiliser sans demande. `status/danger` pour les erreurs et les actions destructives (boutons Danger).

## Variables

Collection **Couleurs**, mode unique `Sombre` (modeId `3:0`).

| Variable                        | Id               | Valeur  | Usage                                               |
| ------------------------------- | ---------------- | ------- | --------------------------------------------------- |
| bg/base                         | VariableID:3:4   | #0E0B1F | Fond d'écran                                        |
| bg/surface                      | VariableID:3:5   | #1B1733 | Cartes, lignes, champs, feuilles                    |
| bg/surface-raised               | VariableID:3:6   | #272143 | Bouton secondaire, avatars, pastilles, chip inactif |
| border/subtle                   | VariableID:3:7   | #352E57 | Bordures, séparateurs                               |
| text/primary                    | VariableID:3:8   | #FFF8EE | Texte principal, icônes                             |
| text/secondary                  | VariableID:3:9   | #B5ADCF | Texte secondaire, icônes discrètes                  |
| text/on-accent                  | VariableID:3:10  | #1A0F05 | Texte et icône sur orange                           |
| text/disabled                   | VariableID:9:461 | #514C6A | Inactif (jour non répété, onde hors cadre)          |
| accent/sunrise                  | VariableID:3:11  | #FF7A3D | Le seul accent                                      |
| status/danger                   | VariableID:3:16  | #F87171 | Erreur, action destructive                          |
| _(réserve)_ accent/sunrise-soft | VariableID:9:458 | #402735 |                                                     |
| _(réserve)_ accent/sun          | VariableID:3:12  | #FFD23F |                                                     |
| _(réserve)_ accent/lilac        | VariableID:3:13  | #A78BFA |                                                     |
| _(réserve)_ accent/lilac-soft   | VariableID:9:459 | #231D3E |                                                     |
| _(réserve)_ status/success      | VariableID:3:14  | #4ADE80 |                                                     |
| _(réserve)_ status/warning      | VariableID:3:15  | #FBBF24 |                                                     |
| _(réserve)_ status/warning-soft | VariableID:9:460 | #433530 |                                                     |

Collection **Espacements** (mode `Défaut`) : `space/4|8|12|16|24|32|48` (VariableID:3:18 à 3:24), `radius/sm` 8 (3:25), `radius/md` 16 (3:26), `radius/lg` 24 (3:27), `radius/full` 999 (3:28).

## Styles de texte

| Style         | Police                              | Id                                          |
| ------------- | ----------------------------------- | ------------------------------------------- |
| Display/Heure | Bricolage Grotesque ExtraBold 80/88 | S:641774f279bd0babd5d95bf115cbc404c068eb6e, |
| Display/Titre | Bricolage Grotesque ExtraBold 40/44 | S:f10dbf9d893ab87845f4186c6ecbae6195dd2a65, |
| Titre/L       | Bricolage Grotesque Bold 28/34      | S:2b57e467115cb758cc914a3d3ccac4dced254f89, |
| Titre/M       | Bricolage Grotesque Bold 20/26      | S:dc4a32bb5d8e309fd71b197d3eee325200b86e9d, |
| Corps/L       | DM Sans Regular 17/24               | S:b907fb7b7358415ff1403c3ab37f4f81aa3cec6e, |
| Corps/M       | DM Sans Regular 15/22               | S:575bfd3130fa208f1d9b9c28e7469edcf4cad4af, |
| Label/M       | DM Sans SemiBold 15/20              | S:8afabf08479e0a9cc2f53c893dd1b99df0a19c14, |
| Label/S       | DM Sans SemiBold 13/18              | S:a2304eca33e8caecfddf3849b82fda7c9ecfd967, |
| Légende       | DM Sans Medium 12/16                | S:93dc9ac432e261a9d156e33967fddb10e9135f01, |

La virgule finale fait partie de l'id. Polices à charger : Bricolage Grotesque `Bold`, `ExtraBold` ; DM Sans `Regular`, `Medium`, `SemiBold` (styles sans espace).

## Composants

| Composant          | Id     | Propriétés                                                                                                                                                                                                                                                                             |
| ------------------ | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bouton (set)       | 5:97   | `Type` = Primaire (action principale) / Secondaire (fond + contour, actions secondaires) / Fantôme (lien texte, dans les popups) / Danger contour (action destructive) / Danger (confirmation destructive, rouge plein) ; `Libellé#5:0` ; `Avec icône#7:0` (bool) ; `Icône#7:4` (swap) |
| Avatar (set)       | 5:104  | `Taille` = S 32 / M 44 / L 96 ; `Initiale#5:4`. Neutre (surface-raised + bordure) : ne pas recolorer                                                                                                                                                                                   |
| Badge statut (set) | 5:117  | `Statut` = Choisi (« Son choisi ») / En attente                                                                                                                                                                                                                                        |
| Interrupteur (set) | 5:122  | `Actif` = Oui / Non                                                                                                                                                                                                                                                                    |
| Ligne jour         | 6:2    | `Jour#6:0`, `Date#6:1`, `Chooser#6:2` ; Avatar et Badge statut imbriqués (régler `Statut` sur le badge). Aucun contenu de réveil affiché                                                                                                                                               |
| Ligne son (set)    | 6:38   | `Sélectionné` = Oui / Non ; `Titre#6:6`, `Méta#6:9` (bibliothèque du groupe)                                                                                                                                                                                                           |
| Barre d'état       | 6:39   | —                                                                                                                                                                                                                                                                                      |
| Onglet (set)       | 6:58   | `Actif` = Oui / Non ; `Libellé#6:12` ; `Icône#6:15` (swap)                                                                                                                                                                                                                             |
| Barre d'onglets    | 6:59   | Réveils / Groupes / Profil : régler `Actif` sur chaque enfant                                                                                                                                                                                                                          |
| Champ texte        | 6:78   | `Label#6:18`, `Valeur#6:19`, `Aide#6:20`                                                                                                                                                                                                                                               |
| Ligne réveil       | 15:364 | `Heure#15:2`, `Groupe#15:3` (texte) ; jours J1..J7 = textes à recolorer (text/primary actif, text/disabled sinon) ; Interrupteur imbriqué                                                                                                                                              |
| Chip jour (set)    | 15:388 | `Actif` = Oui / Non ; `Lettre#15:4`                                                                                                                                                                                                                                                    |
| Bandeau rappel     | 15:389 | `Titre#15:7`, `Description#15:8`, `Action#15:9`                                                                                                                                                                                                                                        |

Supprimé : `Ligne horaire` (6:15), remplacé par `Ligne réveil`.

Icônes (composants `Icône/<nom>`, 24 px, trait 2 px, couleur = traits de l'instance) : chevron-right 5:5, chevron-left 5:8, play 5:11 (rempli), pause 5:15, plus 5:19, upload 5:24, share 5:31, copy 5:35, home 5:38, users 5:44, user 5:48, alarm 5:56, music 5:61, clock 5:65, check 5:68, moon 5:71, mail 5:75, scissors 5:82, bell 5:86, x 5:90. settings 15:321, image 15:326, type 15:331, trash 15:336, log-out 15:341, repeat 15:347, move-horizontal 15:352, volume-x 15:357, volume-2 20:493, camera 28:659.

## Prélude de script

Le prélude à jour est dans [../scripts/_prelude.js](../scripts/_prelude.js). Il charge les polices et les variables et retrouve composants et icônes par nom. Il fournit les helpers (`paint`, `txt`, `wrapTxt`, `al`, `add`, `icon`, `btn`, `avatar`, `toggle`, `chip`, `screen`, `body`, `tabbar`, `spacer`, `roundBtn`, `navBar`, `hintRow`, `pk`) et passe sur la page `Écrans V1`. Place-le en tête de tout nouveau script d'écrans. `pk(composant, "Nom")` donne la clé complète d'une propriété (`Nom#x:y`).
