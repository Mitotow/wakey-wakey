// Refonte V1 (retour du 2026-12-13), lot 1/3.
// - Système : avatars neutres, badge à 2 états (Choisi / En attente), Ligne jour avec contenu secret,
//   suppression de Ligne horaire, nouvelles icônes, nouveaux composants Ligne réveil, Chip jour, Bandeau rappel,
//   onglet « Réveils ».
// - Écrans : suppression des anciens 02 à 06, création de 02 · Mes réveils et 03 · Modifier un réveil.
// Autonome. EXÉCUTÉ le 2026-12-13 : ne pas relancer (doublons). Gardé comme exemple.
const errors = [];
const T = async (label, fn) => { try { return await fn(); } catch (e) { errors.push(label + ": " + String(e)); } };
await Promise.all([["DM Sans","SemiBold"],["DM Sans","Medium"],["DM Sans","Regular"],["Bricolage Grotesque","Bold"],["Bricolage Grotesque","ExtraBold"]].map(([family, style]) => figma.loadFontAsync({ family, style })));
const G = id => figma.getNodeByIdAsync(id);
const V = id => figma.variables.getVariableByIdAsync("VariableID:" + id);
const [bg, surface, raised, border, text, text2, onAccent, sunrise, sun, lilac, success, warning, danger, sunriseSoft, lilacSoft, warningSoft, disabled] =
  await Promise.all(["3:4","3:5","3:6","3:7","3:8","3:9","3:10","3:11","3:12","3:13","3:14","3:15","3:16","9:458","9:459","9:460","9:461"].map(V));
const ST = { heure: "S:641774f279bd0babd5d95bf115cbc404c068eb6e,", dTitre: "S:f10dbf9d893ab87845f4186c6ecbae6195dd2a65,", tL: "S:2b57e467115cb758cc914a3d3ccac4dced254f89,", tM: "S:dc4a32bb5d8e309fd71b197d3eee325200b86e9d,", cL: "S:b907fb7b7358415ff1403c3ab37f4f81aa3cec6e,", cM: "S:575bfd3130fa208f1d9b9c28e7469edcf4cad4af,", lM: "S:8afabf08479e0a9cc2f53c893dd1b99df0a19c14,", lS: "S:a2304eca33e8caecfddf3849b82fda7c9ecfd967,", leg: "S:93dc9ac432e261a9d156e33967fddb10e9135f01," };
const paint = v => { const c = Object.values(v.valuesByMode)[0]; return figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: c.r, g: c.g, b: c.b } }, "color", v); };
const txt = async (chars, styleId, colorVar, name) => { const t = figma.createText(); await t.setTextStyleIdAsync(styleId); t.characters = chars; t.fills = [paint(colorVar)]; t.name = name || chars.slice(0, 24); return t; };
const wrapTxt = async (parent, chars, styleId, colorVar, name) => { const t = await txt(chars, styleId, colorVar, name); parent.appendChild(t); t.textAutoResize = "HEIGHT"; t.layoutSizingHorizontal = "FILL"; return t; };
const al = (dir, props = {}) => { const f = figma.createAutoLayout(dir, props); f.fills = []; return f; };
const add = (parent, child, fillH) => { parent.appendChild(child); if (fillH) child.layoutSizingHorizontal = "FILL"; return child; };
const strokeIcon = (inst, v) => { for (const n of inst.findAll(n => "strokes" in n && n.strokes.length)) n.strokes = [paint(v)]; };

// ================= SYSTÈME (page 3:38)
const fPage = await G("3:38"); await figma.setCurrentPageAsync(fPage);
const ds = {};
await T("avatar", async () => { const set = await G("5:104"); for (const v of set.children) { v.fills = [paint(raised)]; v.strokes = [paint(border)]; v.strokeWeight = 1; v.strokeAlign = "INSIDE"; const t = v.findOne(n => n.type === "TEXT"); t.fills = [paint(text)]; } set.description = "Avatar neutre à initiale (photo de profil à terme)."; });
await T("badge", async () => {
  const set = await G("5:117");
  for (const v of [...set.children]) {
    if (v.name === "Statut=Désinscrit" || v.name === "Statut=Verrouillé") { v.remove(); continue; }
    const fond = v.findOne(n => n.name === "Fond"), dot = v.findOne(n => n.name === "Point"), lbl = v.findOne(n => n.name === "Libellé");
    fond.opacity = 1;
    if (v.name === "Statut=Choisi") { fond.fills = [paint(raised)]; fond.strokes = []; dot.fills = [paint(sunrise)]; dot.strokes = []; lbl.characters = "Son choisi"; lbl.fills = [paint(text)]; }
    else { v.name = "Statut=En attente"; fond.fills = []; fond.strokes = [paint(border)]; fond.strokeWeight = 1; fond.strokeAlign = "INSIDE"; dot.fills = []; dot.strokes = [paint(text2)]; dot.strokeWeight = 1.5; lbl.characters = "En attente"; lbl.fills = [paint(text2)]; }
  }
  set.description = "Statut du réveil d'un jour : son choisi ou en attente de choix. Le contenu reste secret jusqu'au réveil.";
});
await T("toggle", async () => { const set = await G("5:122"); const on = set.children.find(v => v.name === "Actif=Oui"); on.findOne(n => n.type === "ELLIPSE").fills = [paint(text)]; });
await T("ligneJour", async () => {
  const c = await G("6:2");
  c.findOne(n => n.type === "TEXT" && n.name === "Jour").fills = [paint(text2)];
  const kR = c.addComponentProperty("Révélé", "BOOLEAN", false);
  const kS = c.addComponentProperty("Afficher statut", "BOOLEAN", true);
  const msg = c.findOne(n => n.type === "TEXT" && n.name === "Message"); msg.componentPropertyReferences = { ...msg.componentPropertyReferences, visible: kR };
  const badge = c.findOne(n => n.type === "INSTANCE" && n.mainComponent?.parent?.name === "Badge statut"); badge.componentPropertyReferences = { visible: kS };
  c.description = "Un jour du planning du groupe. Le message et le son ne s'affichent (Révélé) qu'une fois le réveil passé.";
  ds.ligneJourKeys = Object.keys(c.componentPropertyDefinitions);
});
await T("rmHoraire", async () => { const n = await G("6:15"); if (n) n.remove(); });
const newIcons = {
  settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  "log-out": '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
  repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  "move-horizontal": '<polyline points="18 8 22 12 18 16"/><polyline points="6 8 2 12 6 16"/><line x1="2" x2="22" y1="12" y2="12"/>',
  "volume-x": '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
};
const iconIds = {};
await T("icons", async () => {
  const row = await G("5:2");
  for (const [name, body] of Object.entries(newIcons)) {
    const svg = figma.createNodeFromSvg(`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF8EE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${body}</svg>`);
    const c = figma.createComponent(); c.name = `Icône/${name}`; c.resize(24, 24); c.fills = [];
    for (const ch of [...svg.children]) { c.appendChild(ch); ch.constraints = { horizontal: "SCALE", vertical: "SCALE" }; }
    svg.remove();
    for (const n of c.findAll(() => true)) { if ("strokes" in n && n.strokes.length) n.strokes = [paint(text)]; if ("fills" in n && n.fills.length) n.fills = []; }
    c.description = `Icône ${name} (Lucide), 24px, trait 2px.`;
    row.appendChild(c); iconIds[name] = c.id;
  }
});
const iconComp = { "chevron-right": "5:5", "chevron-left": "5:8", play: "5:11", pause: "5:15", plus: "5:19", upload: "5:24", share: "5:31", copy: "5:35", home: "5:38", users: "5:44", user: "5:48", alarm: "5:56", music: "5:61", clock: "5:65", check: "5:68", moon: "5:71", mail: "5:75", scissors: "5:82", bell: "5:86", x: "5:90", ...iconIds };
const icon = async (name, size = 24, colorVar) => { const i = (await G(iconComp[name])).createInstance(); if (size !== 24) i.resize(size, size); if (colorVar) { strokeIcon(i, colorVar); if (name === "play") for (const n of i.findAll(n => "fills" in n && n.fills.length)) n.fills = [paint(colorVar)]; } return i; };
await T("tabbar", async () => { const tb = await G("6:59"); tb.children[0].setProperties({ "Libellé#6:12": "Réveils", "Icône#6:15": "5:56" }); tb.description = "Navigation principale : Réveils (accueil), Groupes, Profil."; });
let maxY = 0; for (const n of fPage.children) maxY = Math.max(maxY, n.y + n.height);
await T("ligneReveil", async () => {
  const c = figma.createComponent(); c.name = "Ligne réveil";
  c.layoutMode = "HORIZONTAL"; c.counterAxisAlignItems = "CENTER"; c.itemSpacing = 12; c.resize(345, 100); c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "AUTO";
  c.paddingLeft = 20; c.paddingRight = 16; c.paddingTop = c.paddingBottom = 16; c.cornerRadius = 20; c.fills = [paint(surface)];
  const col = al("VERTICAL", { name: "Infos", itemSpacing: 6 }); add(c, col); col.layoutGrow = 1;
  const h = await txt("06:30", ST.dTitre, text, "Heure"); col.appendChild(h);
  const days = al("HORIZONTAL", { name: "Jours", itemSpacing: 10 }); col.appendChild(days);
  const L = ["L", "M", "M", "J", "V", "S", "D"];
  for (let i = 0; i < 7; i++) days.appendChild(await txt(L[i], ST.lS, i < 5 ? text : disabled, "J" + (i + 1)));
  const g = await txt("Les lève-tôt", ST.leg, text2, "Groupe"); col.appendChild(g);
  c.appendChild((await G("5:122")).children.find(v => v.name === "Actif=Oui").createInstance());
  const kH = c.addComponentProperty("Heure", "TEXT", "06:30"), kG = c.addComponentProperty("Groupe", "TEXT", "Les lève-tôt");
  h.componentPropertyReferences = { characters: kH }; g.componentPropertyReferences = { characters: kG };
  c.description = "Un réveil de l'utilisateur (comme l'app Horloge Android) : heure, jours de répétition (J1..J7 : text/primary si actif, text/disabled sinon), groupe, interrupteur.";
  c.x = 0; c.y = maxY + 80; ds.ligneReveil = c.id; ds.ligneReveilKeys = [kH, kG];
});
await T("chip", async () => {
  const vs = [];
  for (const on of [true, false]) {
    const c = figma.createComponent(); c.name = `Actif=${on ? "Oui" : "Non"}`;
    c.layoutMode = "HORIZONTAL"; c.primaryAxisAlignItems = "CENTER"; c.counterAxisAlignItems = "CENTER"; c.resize(40, 40); c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "FIXED"; c.cornerRadius = 20;
    c.fills = [paint(on ? sunrise : raised)];
    const t = await txt("L", ST.lS, on ? onAccent : text2, "Lettre"); c.appendChild(t); vs.push(c);
  }
  const set = figma.combineAsVariants(vs, fPage); set.name = "Chip jour";
  set.layoutMode = "HORIZONTAL"; set.itemSpacing = 12; set.paddingLeft = set.paddingRight = set.paddingTop = set.paddingBottom = 16; set.primaryAxisSizingMode = "AUTO"; set.counterAxisSizingMode = "AUTO";
  const k = set.addComponentProperty("Lettre", "TEXT", "L"); for (const v of set.children) v.findOne(n => n.type === "TEXT").componentPropertyReferences = { characters: k };
  set.description = "Jour de la semaine sélectionnable (répétition d'un réveil, jours de réveil du groupe).";
  set.x = 400; set.y = maxY + 80; ds.chip = set.id; ds.chipKey = k;
});
await T("bandeau", async () => {
  const c = figma.createComponent(); c.name = "Bandeau rappel";
  c.layoutMode = "HORIZONTAL"; c.counterAxisAlignItems = "CENTER"; c.itemSpacing = 12; c.resize(345, 72); c.primaryAxisSizingMode = "FIXED"; c.counterAxisSizingMode = "AUTO";
  c.paddingLeft = c.paddingRight = 16; c.paddingTop = c.paddingBottom = 14; c.cornerRadius = 16; c.fills = [paint(surface)]; c.strokes = [paint(border)]; c.strokeWeight = 1; c.strokeAlign = "INSIDE";
  const tile = al("HORIZONTAL", { name: "Icône", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER" }); tile.resize(40, 40); tile.primaryAxisSizingMode = "FIXED"; tile.counterAxisSizingMode = "FIXED"; tile.cornerRadius = 12; tile.fills = [paint(raised)];
  tile.appendChild(await icon("bell", 20, sunrise)); c.appendChild(tile);
  const col = al("VERTICAL", { name: "Texte", itemSpacing: 2 }); add(c, col); col.layoutGrow = 1;
  const t = await txt("C'est ton tour pour jeudi", ST.lM, text, "Titre"); col.appendChild(t);
  const d = await wrapTxt(col, "Choisis le réveil des Lève-tôt avant mercredi 21h", ST.leg, text2, "Description");
  const a = await txt("Choisir", ST.lS, sunrise, "Action"); c.appendChild(a);
  const k1 = c.addComponentProperty("Titre", "TEXT", t.characters), k2 = c.addComponentProperty("Description", "TEXT", d.characters), k3 = c.addComponentProperty("Action", "TEXT", "Choisir");
  t.componentPropertyReferences = { characters: k1 }; d.componentPropertyReferences = { characters: k2 }; a.componentPropertyReferences = { characters: k3 };
  c.description = "Rappel quand c'est ton tour de choisir le réveil du groupe.";
  c.x = 0; c.y = maxY + 260; ds.bandeau = c.id; ds.bandeauKeys = [k1, k2, k3];
});

// ================= ÉCRANS (page 0:1)
const sPage = await G("0:1"); await figma.setCurrentPageAsync(sPage);
await T("rmOld", async () => { for (const id of ["8:47", "8:151", "9:197", "9:287", "9:395"]) { const n = await G(id); if (n) n.remove(); } });
const [btnSet, avSet, barreEtat, barreOnglets, chipSet] = await Promise.all(["5:97", "5:104", "6:39", "6:59", ds.chip].map(G));
const ligneReveil = await G(ds.ligneReveil), bandeau = await G(ds.bandeau);
const btn = (type, label, ic) => { const i = btnSet.children.find(v => v.name === "Type=" + type).createInstance(); const p = { "Libellé#5:0": label }; if (ic) { p["Avec icône#7:0"] = true; p["Icône#7:4"] = iconComp[ic]; } i.setProperties(p); return i; };
const screen = (name, x) => { const s = figma.createAutoLayout("VERTICAL", { name }); s.primaryAxisSizingMode = "FIXED"; s.counterAxisSizingMode = "FIXED"; s.resize(393, 852); s.fills = [paint(bg)]; s.clipsContent = true; s.x = x; s.y = 0; s.appendChild(barreEtat.createInstance()); return s; };
const body = (s, gap = 16) => { const b = al("VERTICAL", { name: "Contenu", itemSpacing: gap }); b.paddingLeft = b.paddingRight = 24; b.paddingTop = 8; b.paddingBottom = 34; s.appendChild(b); b.layoutSizingHorizontal = "FILL"; b.layoutSizingVertical = "FILL"; b.clipsContent = true; return b; };
const tabbar = (s, active) => { const t = barreOnglets.createInstance(); s.appendChild(t); t.children.forEach((it, i) => it.setProperties({ Actif: i === active ? "Oui" : "Non" })); return t; };
const spacer = b => { const sp = al("VERTICAL", { name: "Espace" }); add(b, sp, true); sp.layoutGrow = 1; return sp; };
const roundBtn = async (name, ic, fillVar, iconVar, size = 44) => { const f = al("HORIZONTAL", { name, primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER" }); f.resize(size, size); f.primaryAxisSizingMode = "FIXED"; f.counterAxisSizingMode = "FIXED"; f.cornerRadius = size / 2; f.fills = [paint(fillVar)]; f.appendChild(await icon(ic, 22, iconVar)); return f; };
const created = {};

await T("s02", async () => {
  const s = screen("02 · Mes réveils", 473);
  const b = body(s, 14);
  const head = al("HORIZONTAL", { name: "En-tête", counterAxisAlignItems: "CENTER", itemSpacing: 12 }); add(b, head, true);
  const hc = al("VERTICAL", { name: "Titres", itemSpacing: 2 }); add(head, hc); hc.layoutGrow = 1;
  hc.appendChild(await txt("Mes réveils", ST.tL, text, "Titre"));
  hc.appendChild(await txt("Prochain réveil dans 9 h 12 min", ST.cM, text2, "Prochain"));
  head.appendChild(await roundBtn("Ajouter un réveil", "plus", sunrise, onAccent));
  const bd = bandeau.createInstance(); add(b, bd, true);
  const alarms = [["06:30", "Les lève-tôt", [1, 1, 1, 1, 1, 0, 0], true], ["09:30", "Les lève-tôt", [0, 0, 0, 0, 0, 1, 1], false], ["07:15", "Coloc rue Victor Hugo", [1, 1, 1, 1, 1, 0, 0], true]];
  for (const [h, g, d, on] of alarms) {
    const r = ligneReveil.createInstance(); add(b, r, true);
    r.setProperties({ [ds.ligneReveilKeys[0]]: h, [ds.ligneReveilKeys[1]]: g });
    d.forEach((a, i) => { const t = r.findOne(n => n.type === "TEXT" && n.name === "J" + (i + 1)); t.fills = [paint(a ? (on ? text : text2) : disabled)]; });
    if (!on) { r.findOne(n => n.type === "INSTANCE" && n.mainComponent?.parent?.name === "Interrupteur").setProperties({ Actif: "Non" }); r.findOne(n => n.type === "TEXT" && n.name === "Heure").fills = [paint(text2)]; }
  }
  tabbar(s, 0); created.s02 = s.id;
});

await T("s03", async () => {
  const s = screen("03 · Modifier un réveil", 946);
  const b = body(s, 18);
  const nav = al("HORIZONTAL", { name: "Navigation", counterAxisAlignItems: "CENTER", itemSpacing: 12 }); add(b, nav, true);
  nav.appendChild(await icon("x", 24, text));
  const nt = await txt("Modifier le réveil", ST.tM, text, "Titre"); add(nav, nt); nt.layoutGrow = 1;
  nav.appendChild(await txt("Enregistrer", ST.lM, sunrise, "Enregistrer"));
  const pick = al("HORIZONTAL", { name: "Sélecteur d'heure", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER", itemSpacing: 12 }); add(b, pick, true);
  pick.paddingTop = pick.paddingBottom = 16; pick.cornerRadius = 24; pick.fills = [paint(surface)];
  const colOf = async (name, vals) => { const c = al("VERTICAL", { name, counterAxisAlignItems: "CENTER", itemSpacing: 2 }); c.appendChild(await txt(vals[0], ST.tL, disabled, "Avant")); c.appendChild(await txt(vals[1], ST.heure, text, "Valeur")); c.appendChild(await txt(vals[2], ST.tL, disabled, "Après")); return c; };
  pick.appendChild(await colOf("Heures", ["05", "06", "07"]));
  pick.appendChild(await txt(":", ST.heure, text2, "Séparateur"));
  pick.appendChild(await colOf("Minutes", ["25", "30", "35"]));
  const note = await txt("Sonne dans 9 h 12 min", ST.cM, text2, "Délai"); note.textAlignHorizontal = "CENTER"; add(b, note, true);
  const rep = al("VERTICAL", { name: "Répéter", itemSpacing: 10 }); add(b, rep, true);
  rep.appendChild(await txt("Répéter", ST.lS, text2, "Label"));
  const chips = al("HORIZONTAL", { name: "Jours", primaryAxisAlignItems: "SPACE_BETWEEN" }); add(rep, chips, true);
  const L = ["L", "M", "M", "J", "V", "S", "D"];
  for (let i = 0; i < 7; i++) { const ch = chipSet.children.find(v => v.name === `Actif=${i < 5 ? "Oui" : "Non"}`).createInstance(); ch.setProperties({ [ds.chipKey]: L[i] }); if (i >= 5) ch.opacity = 0.4; chips.appendChild(ch); }
  await wrapTxt(rep, "Samedi et dimanche sont déjà pris par ton réveil de 09:30 dans ce groupe.", ST.leg, text2, "Aide");
  const list = al("VERTICAL", { name: "Options" }); add(b, list, true); list.cornerRadius = 16; list.fills = [paint(surface)]; list.clipsContent = true;
  const rows = [["Groupe", "Les lève-tôt", true], ["Son", "Choisi par le chooser du jour", false], ["Snooze", "5 min", true]];
  for (let i = 0; i < rows.length; i++) {
    const [k, v, chev] = rows[i];
    const r = al("HORIZONTAL", { name: k, counterAxisAlignItems: "CENTER", itemSpacing: 8 }); add(list, r, true); r.paddingLeft = r.paddingRight = 16; r.paddingTop = r.paddingBottom = 16;
    if (i < rows.length - 1) { r.strokes = [paint(border)]; r.strokeTopWeight = 0; r.strokeLeftWeight = 0; r.strokeRightWeight = 0; r.strokeBottomWeight = 1; }
    const kt = await txt(k, ST.lM, text, "Libellé"); add(r, kt); kt.layoutGrow = 1;
    r.appendChild(await txt(v, ST.cM, text2, "Valeur"));
    if (chev) r.appendChild(await icon("chevron-right", 18, text2));
  }
  spacer(b);
  add(b, btn("Fantôme", "Supprimer ce réveil", "trash"), true);
  created.s03 = s.id;
});
for (const id of [created.s02, created.s03]) if (id) { const n = await G(id); await n.screenshot({ scale: 0.6 }); }
return { errors, ds, iconIds, created };
