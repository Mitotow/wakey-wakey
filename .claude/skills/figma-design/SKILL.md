---

name: figma-design
description: Crée ou modifie des écrans de l'app Wakey Wakey dans le fichier Figma « WakeyWakey-IHM » à partir d'une liste d'instructions et, en option, d'un document de conception. À utiliser quand l'utilisateur demande de maquetter, proposer, ajouter ou retoucher un écran, un parcours ou un composant de l'app dans Figma.
argument-hint: "<instructions> [chemin/vers/document.md]"
---

# Maquetter Wakey Wakey dans Figma

Entrée : `$ARGUMENTS`, c'est-à-dire des instructions libres, éventuellement suivies du chemin d'un document de conception (Markdown, PDF…). Lis ce document en entier avant de concevoir : il prime sur [references/produit.md](references/produit.md) quand ils divergent.

## Cible (ne pas changer sans demande explicite)

| Élément      | Valeur                                                                                                                  |
| ------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Fichier      | `WakeyWakey-IHM`, fileKey `r2K0Onvvc51IRXbMZImUtT` — https://www.figma.com/design/r2K0Onvvc51IRXbMZImUtT/WakeyWakey-IHM |
| Équipe       | WakeyWakey, `team::1713942503020573369` (offre Student depuis le 2026-12-13, siège **Full** requis pour écrire)         |
| Page écrans  | `Écrans V1` (id `0:1`)                                                                                                  |
| Page système | `Fondations & composants` (id `3:38`)                                                                                   |

**Un seul fichier.** L'utilisateur veut tout regrouper : n'en crée jamais un nouveau. Pour un nouveau lot d'écrans, ajoute une page (ex. `Écrans V1.1`) dans ce fichier.

**Accès** : si un script renvoie « read-only mode », le siège de l'utilisateur est redevenu View. Appelle `whoami` (gratuit) : il faut `seat: "Full"` sur l'équipe WakeyWakey. Sinon, demande à l'utilisateur de se remettre en Full dans les membres de l'équipe.

## Quota MCP

Offre Education avec siège Full : **200 appels par jour, 10 par minute**. Avec un siège View ou Collab, quelle que soit l'offre : 20 par mois ([doc Figma](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/)). Ne sont pas comptés : `whoami`, `create_new_file`, `generate_figma_design`, `add_code_connect_map` et `send_feedback`. Tout le reste compte (`use_figma`, `get_screenshot`, `get_metadata`, `search_design_system`…). Le quota n'est plus bloquant, mais garde les bonnes habitudes :

1. **Prépare tout hors de Figma** : relis le document, décide des écrans, des textes et des composants à utiliser, et écris le script complet _avant_ le premier appel.
2. **Pas de découverte inutile** : les ids et noms des variables, styles et composants sont dans [references/design-system.md](references/design-system.md). Ne relance pas `get_libraries`, `search_design_system` ni d'inventaire. Les bibliothèques communautaires du fichier (Material 3, iOS…) ne sont pas utilisées.
3. **Gros lots** : construis 2 à 3 écrans par appel `use_figma`, et prends les captures dans le même script (`await node.screenshot()`) plutôt qu'avec `get_screenshot`. Entoure chaque étape de `T("nom", async () => …)` (dans le prélude) : une erreur n'annule pas tout le lot.
4. **Corrige en un seul appel** groupé après la capture, sans capture supplémentaire si la correction est sûre.
5. **Si l'erreur « tool call limit » apparaît** : arrête les appels Figma. Enregistre le travail prêt dans `scripts/NN-<sujet>.js` (vérifie la syntaxe en local, voir plus bas), mets à jour [references/ecrans.md](references/ecrans.md) (ce qui est prêt, dans quel ordre le lancer) et préviens l'utilisateur.

Budget indicatif : 1 `create_session` + 1 appel par lot de 2-3 écrans + 1 appel de correction.

Vérifier la syntaxe d'un script sans Figma (depuis `scripts/`) :

```bash
node -e 'const fs=require("fs");const AF=Object.getPrototypeOf(async function(){}).constructor;new AF("figma",fs.readFileSync("_prelude.js","utf8")+fs.readFileSync(process.argv[1],"utf8"));console.log("OK")' 02-groupe-et-preparation.js
```

## Déroulé

1. Charge les skills `figma:figma-use` et `figma:figma-generate-design` (obligatoire avant `use_figma`). Passe `skillNames: "figma-use,figma-generate-design"`.
2. Lis [references/produit.md](references/produit.md), [references/design-system.md](references/design-system.md) et [references/ecrans.md](references/ecrans.md).
3. **Travail en attente d'abord** : si [references/ecrans.md](references/ecrans.md) liste des scripts prêts mais pas exécutés, lance-les d'abord, dans l'ordre indiqué, sauf si l'utilisateur demande autre chose.
4. Établis la liste des écrans ou modifications, avec leurs textes réels en français (pas de lorem ipsum). Si une instruction est vraiment ambiguë, pose une question courte avant d'appeler Figma.
5. `create_session` (fileKey ci-dessus), puis réutilise le `sessionId` partout.
6. Construis avec [scripts/_prelude.js](scripts/_prelude.js) en tête de script : instances des composants locaux, couleurs liées aux variables, styles de texte. Un nouvel élément qui se répète devient un composant sur la page `Fondations & composants`.
7. Capture, vérifie (texte coupé, chevauchements, couleurs noires = variable non résolue, respect de la règle de couleur), corrige.
8. Mets à jour [references/ecrans.md](references/ecrans.md) (ids, état, à faire) et, si tu as créé des composants ou variables, [references/design-system.md](references/design-system.md). Si un retour de l'utilisateur change le produit, reporte la décision dans [references/produit.md](references/produit.md).
9. Réponds à l'utilisateur en français : écrans créés ou modifiés, lien vers le fichier, points à arbitrer.

## Conventions de maquette

- Cadre iPhone **393 × 852**, auto-layout vertical, fond `bg/base`, `clipsContent`. Première enfant : instance `Barre d'état`. Écrans principaux : instance `Barre d'onglets` en dernier. Les flux (édition, préparation, découpe, réveil) n'ont pas d'onglets.
- Contenu : padding horizontal 24, bas 34. Les écrans principaux se suivent en ligne sur y = 0, espacés de 80 px (x = n × 473, une colonne par numéro). Une variante d'écran (`05b`, `08b`…) se place **sous son parent** : même x, y = 932 (puis 1864 pour une `c`). Ajouter un écran principal décale les colonnes suivantes, variantes comprises ; une variante ne décale rien. Une feuille modale se dessine sur une copie de l'écran parent, avec un voile noir à 60 %.
- Nom des cadres : `NN · Titre` (ex. `10 · Profil`).
- Thème **sombre** uniquement pour l'instant (mode `Sombre`).
- **Sobriété** (retour utilisateur) : neutres partout, un seul accent orange `accent/sunrise` pour l'action principale et l'état actif, pas de dégradé sur les cartes, pas de couleur par statut ni par membre. Détail dans [references/design-system.md](references/design-system.md#règle-de-couleur-revue-du-2026-12-13--trop-de-couleur).
- **Pas de spoil** : le son, le média et le message d'un réveil ne s'affichent que sur l'écran de réveil. Le planning du groupe ne montre que qui choisit et le statut, même pour un jour passé.
- **L'utilisateur retouche Figma à la main** : avant de modifier un écran, relis son état actuel dans le fichier (un seul appel de lecture avec captures). Ses retouches priment sur [references/ecrans.md](references/ecrans.md) : garde-les et reporte-les dans la doc.
- Polices : **Bricolage Grotesque** (titres, heures) et **DM Sans** (texte). Toutes deux sur Google Fonts, donc utilisables dans l'app via `@expo-google-fonts`.
- Textes de l'interface en français, tutoiement, ton complice (« Debout les nazes »).
- Icônes : composants `Icône/*` (Lucide). Une icône manquante s'importe en SVG Lucide via `figma.createNodeFromSvg` et devient un composant `Icône/<nom>` à côté des autres.

## Pièges rencontrés dans ce fichier

- **Couleur liée affichée en noir** : `setBoundVariableForPaint` sur une couleur de base `{0,0,0}` peut rester noir au rendu. Passe toujours la valeur résolue de la variable comme couleur de base (voir le helper `paint` du prélude).
- **Opacité de remplissage ignorée sur une couleur liée** : n'utilise pas `opacity` sur un paint lié. Utilise les variables `*-soft` (teintes pré-calculées) ou un calque à part avec opacité de calque.
- **Impossible d'ajouter un enfant dans une instance** : passe par une propriété de composant (ex. `Avec icône` + `Icône` du `Bouton`).
- **Variante dupliquée avec `clone()`** : le clone perd les liens vers les propriétés du set (`componentPropertyReferences` vide), et les instances affichent alors le texte par défaut. Relie le texte et l'icône du clone (`characters`, `visible`, `mainComponent`), puis réapplique les propriétés sur les instances.
- `resize()` remet les axes en `FIXED` : redonne `primaryAxisSizingMode = "AUTO"` ensuite si le cadre doit épouser son contenu.
