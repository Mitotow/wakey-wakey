// Refonte V1, lot 2/3 : 04 · Groupe – semaine, 05 · Paramètres du groupe (feuille), 06 · Préparer le réveil.
// À précéder de _prelude.js. EXÉCUTÉ le 2026-12-13 : ne pas relancer (doublons). Gardé comme exemple.

// 04 · Groupe – semaine
await T("s04", async () => {
  const s = screen("04 · Groupe – semaine", 1419);
  const b = body(s, 12);
  const nav = al("HORIZONTAL", { name: "Navigation", counterAxisAlignItems: "CENTER", itemSpacing: 8 }); add(b, nav, true);
  nav.appendChild(await icon("chevron-left", 24, text));
  const nt = await txt("Les lève-tôt", ST.tL, text, "Titre"); add(nav, nt); nt.layoutGrow = 1;
  nav.appendChild(await roundBtn("Paramètres du groupe", "settings", raised, text, 40));
  const stack = al("HORIZONTAL", { name: "Membres", itemSpacing: -8 }); stack.itemReverseZIndex = true; b.appendChild(stack);
  for (const ini of ["T", "L", "H", "I", "M"]) { const a = avatar("S", ini); a.strokes = [paint(bg)]; a.strokeWeight = 2; a.strokeAlign = "OUTSIDE"; stack.appendChild(a); }
  const sec = al("VERTICAL", { name: "Section", itemSpacing: 2 }); add(b, sec, true); sec.paddingTop = 8;
  sec.appendChild(await txt("Cette semaine", ST.tM, text, "Titre"));
  await wrapTxt(sec, "Le son et le message restent secrets jusqu'au réveil.", ST.leg, text2, "Aide");
  const K = { j: pk(ligneJour, "Jour"), d: pk(ligneJour, "Date"), c: pk(ligneJour, "Chooser"), m: pk(ligneJour, "Message"), r: pk(ligneJour, "Révélé"), s: pk(ligneJour, "Afficher statut") };
  const kIni = pk(avSet, "Initiale");
  const days = [
    ["LUN", "15", "Thomas a choisi", "« Debout les nazes » · Klaxon de camion", null, "T"],
    ["MAR", "16", "Léa choisit", "", "Choisi", "L"],
    ["MER", "17", "Hugo choisit", "", "En attente", "H"],
    ["JEU", "18", "C'est ton tour", "", "En attente", "T", true],
    ["VEN", "19", "Inès choisit", "", "Choisi", "I"],
    ["SAM", "20", "Max choisit", "", "En attente", "M"],
  ];
  for (const [j, d, c, m, st, ini, me] of days) {
    const r = ligneJour.createInstance(); add(b, r, true);
    r.setProperties({ [K.j]: j, [K.d]: d, [K.c]: c, [K.m]: m || " ", [K.r]: !st, [K.s]: !!st });
    r.findOne(n => n.type === "INSTANCE" && n.mainComponent?.parent?.name === "Avatar").setProperties({ [kIni]: ini });
    if (st) r.findOne(n => n.type === "INSTANCE" && n.mainComponent?.parent?.name === "Badge statut").setProperties({ Statut: st });
    if (me) { r.strokes = [paint(sunrise)]; r.strokeWeight = 1.5; r.strokeAlign = "INSIDE"; }
  }
  await wrapTxt(b, "Pas de réveil de groupe le dimanche. Modifiable dans les paramètres.", ST.leg, text2, "Note");
  tabbar(s, 1); created.s04 = s.id;
});

// 05 · Paramètres du groupe : feuille par-dessus une copie de 04
await T("s05", async () => {
  const s4 = await G(created.s04);
  const s = s4.clone(); s.name = "05 · Paramètres du groupe"; s.x = 1892; s.y = 0;
  const veil = figma.createRectangle(); veil.name = "Voile"; s.appendChild(veil); veil.layoutPositioning = "ABSOLUTE"; veil.x = 0; veil.y = 0; veil.resize(393, 852);
  veil.fills = [{ type: "SOLID", color: { r: 0, g: 0, b: 0 } }]; veil.opacity = 0.6;
  const sh = figma.createAutoLayout("VERTICAL", { name: "Feuille paramètres", itemSpacing: 16 }); s.appendChild(sh); sh.layoutPositioning = "ABSOLUTE";
  sh.resize(393, 100); sh.counterAxisSizingMode = "FIXED"; sh.primaryAxisSizingMode = "AUTO";
  sh.paddingLeft = sh.paddingRight = 24; sh.paddingTop = 12; sh.paddingBottom = 34; sh.topLeftRadius = sh.topRightRadius = 24; sh.fills = [paint(surface)];
  const hw = al("HORIZONTAL", { name: "Poignée", primaryAxisAlignItems: "CENTER" }); add(sh, hw, true);
  const h = figma.createRectangle(); h.resize(36, 5); h.cornerRadius = 3; h.fills = [paint(border)]; hw.appendChild(h);
  const tr = al("HORIZONTAL", { name: "Titre", counterAxisAlignItems: "CENTER" }); add(sh, tr, true);
  const tt = await txt("Paramètres du groupe", ST.tM, text, "Titre"); add(tr, tt); tt.layoutGrow = 1; tr.appendChild(await icon("x", 22, text2));
  sh.appendChild(await txt("Membres · 5/10", ST.lS, text2, "Membres"));
  const ml = al("VERTICAL", { name: "Liste membres", itemSpacing: 8 }); add(sh, ml, true);
  for (const [ini, name, role] of [["T", "Thomas", "Toi · Admin"], ["L", "Léa", "Membre"], ["H", "Hugo", "Membre"], ["I", "Inès", "Membre"], ["M", "Max", "Membre"]]) {
    const r = al("HORIZONTAL", { name, counterAxisAlignItems: "CENTER", itemSpacing: 12 }); add(ml, r, true);
    r.appendChild(avatar("S", ini)); const n = await txt(name, ST.lM, text, "Nom"); add(r, n); n.layoutGrow = 1; r.appendChild(await txt(role, ST.leg, text2, "Rôle"));
  }
  const inv = al("HORIZONTAL", { name: "Invitation", counterAxisAlignItems: "CENTER", itemSpacing: 10 }); add(sh, inv, true);
  inv.paddingLeft = inv.paddingRight = inv.paddingTop = inv.paddingBottom = 16; inv.cornerRadius = 16; inv.fills = [paint(raised)];
  const ic = al("VERTICAL", { name: "Code", itemSpacing: 2 }); add(inv, ic); ic.layoutGrow = 1;
  ic.appendChild(await txt("Code d'invitation · expire dans 7 jours", ST.leg, text2, "Libellé"));
  const code = await txt("LVT8K2QX", ST.tM, text, "Code"); code.letterSpacing = { unit: "PERCENT", value: 12 }; ic.appendChild(code);
  inv.appendChild(await roundBtn("Copier", "copy", surface, text, 40));
  inv.appendChild(await roundBtn("Partager", "share", sunrise, onAccent, 40));
  const dd = al("VERTICAL", { name: "Jours de réveil", itemSpacing: 10 }); add(sh, dd, true);
  dd.appendChild(await txt("Jours de réveil personnalisés", ST.lS, text2, "Libellé"));
  const chips = al("HORIZONTAL", { name: "Jours", primaryAxisAlignItems: "SPACE_BETWEEN" }); add(dd, chips, true);
  ["L", "M", "M", "J", "V", "S", "D"].forEach((l, i) => chips.appendChild(chip(l, i < 6)));
  await wrapTxt(dd, "Les autres jours, pas de réveil de groupe.", ST.leg, text2, "Aide");
  const rot = al("HORIZONTAL", { name: "Rotation", counterAxisAlignItems: "CENTER", itemSpacing: 12 }); add(sh, rot, true);
  const rc = al("VERTICAL", { name: "Texte", itemSpacing: 2 }); add(rot, rc); rc.layoutGrow = 1;
  rc.appendChild(await txt("Rotation automatique", ST.lM, text, "Titre"));
  await wrapTxt(rc, "Le chooser de chaque jour change chaque semaine", ST.leg, text2, "Aide");
  rot.appendChild(toggle(true));
  add(sh, btn("Fantôme", "Quitter le groupe", "log-out"), true);
  sh.x = 0; sh.y = 852 - sh.height;
  created.s05 = s.id; created.sheetHeight = sh.height;
});

// 06 · Préparer le réveil
await T("s06", async () => {
  const s = screen("06 · Préparer le réveil", 2365);
  const b = body(s, 16);
  await navBar(b, "Prépare le réveil", "Jeudi 18 décembre · Les lève-tôt");
  const info = al("HORIZONTAL", { name: "Échéance", counterAxisAlignItems: "CENTER", itemSpacing: 10 }); add(b, info, true);
  info.appendChild(await icon("clock", 18, text2));
  await wrapTxt(info, "À valider avant mercredi 21h. Personne ne voit ton choix avant le réveil.", ST.leg, text2, "Texte");
  const section = async (title, tag) => {
    const sct = al("VERTICAL", { name: title, itemSpacing: 8 }); add(b, sct, true);
    const hr = al("HORIZONTAL", { name: "En-tête", counterAxisAlignItems: "CENTER" }); add(sct, hr, true);
    const t = await txt(title, ST.lM, text, "Titre"); add(hr, t); t.layoutGrow = 1; hr.appendChild(await txt(tag, ST.leg, text2, "Statut"));
    return sct;
  };
  // Son (obligatoire), état rempli
  const sSon = await section("Son", "Obligatoire");
  const card = al("HORIZONTAL", { name: "Son choisi", counterAxisAlignItems: "CENTER", itemSpacing: 12 }); add(sSon, card, true);
  card.paddingLeft = 12; card.paddingRight = 16; card.paddingTop = card.paddingBottom = 12; card.cornerRadius = 16; card.fills = [paint(surface)];
  card.appendChild(await roundBtn("Écouter", "play", raised, text, 44));
  const cc = al("VERTICAL", { name: "Texte", itemSpacing: 2 }); add(card, cc); cc.layoutGrow = 1;
  cc.appendChild(await txt("Klaxon de camion", ST.lM, text, "Titre"));
  cc.appendChild(await txt("0:30 · importé de ton téléphone", ST.leg, text2, "Méta"));
  card.appendChild(await txt("Changer", ST.lS, sunrise, "Action"));
  // Média (optionnel), état vide
  const sMed = await section("Média", "Optionnel");
  const slot = al("VERTICAL", { name: "Ajouter un média", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER", itemSpacing: 8 }); add(sMed, slot, true);
  slot.paddingTop = slot.paddingBottom = 24; slot.paddingLeft = slot.paddingRight = 16; slot.cornerRadius = 16; slot.strokes = [paint(border)]; slot.strokeWeight = 1.5; slot.dashPattern = [6, 6];
  slot.appendChild(await icon("image", 28, text2));
  slot.appendChild(await txt("Ajouter une image, un GIF ou une vidéo", ST.lM, text, "Titre"));
  const sm = await txt("Affiché sur l'écran de réveil · vidéo 15 s max", ST.leg, text2, "Aide"); slot.appendChild(sm);
  // Texte (optionnel)
  const sTxt = await section("Texte", "Optionnel");
  const f = champ.createInstance(); f.setProperties({ [pk(champ, "Label")]: "Affiché au réveil, sous le média", [pk(champ, "Valeur")]: "Debout les nazes, on a piscine", [pk(champ, "Aide")]: "30 / 140" }); add(sTxt, f, true);
  spacer(b);
  add(b, btn("Primaire", "Valider le réveil"), true);
  created.s06 = s.id;
});
for (const id of [created.s04, created.s05, created.s06]) if (id) { const n = await G(id); await n.screenshot({ scale: 0.6 }); }
return { errors, created };
