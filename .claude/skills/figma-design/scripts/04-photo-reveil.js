// EXÉCUTÉ le 2026-12-13 : ne pas relancer (rejouable, mais inutile). Gardé comme exemple.
// À placer après _prelude.js.
// Paramètre de groupe « Photo pour couper le réveil » (05 et 05b) + écran 09b (caméra) sous 09.
// Rejouable : chaque étape vérifie si son résultat existe déjà.

// 1. Icône/camera (Lucide), à côté des autres icônes
await T("icône camera", async () => {
  if (iconComp.camera) return;
  const ref = await G("20:493"); // Icône/volume-2
  const svg = figma.createNodeFromSvg('<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" stroke="#FFF8EE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="13" r="3" stroke="#FFF8EE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  const c = figma.createComponent();
  c.name = "Icône/camera"; c.resize(24, 24); c.fills = [];
  for (const k of [...svg.children]) c.appendChild(k);
  svg.remove();
  ref.parent.appendChild(c);
  if (!("layoutMode" in ref.parent) || ref.parent.layoutMode === "NONE") { c.x = ref.x + 48; c.y = ref.y; }
  strokeIcon(c, text);
  iconComp.camera = c.id; created.iconeCamera = c.id;
});

// 2. Ligne « Photo pour couper le réveil » dans la feuille paramètres de 05 et 05b
const addPhotoRow = async (sheetId, label) => T("ligne photo " + label, async () => {
  const sheet = await G(sheetId);
  if (sheet.findChild(n => n.name === "Photo au réveil")) return;
  const rot = sheet.findChild(n => n.name === "Rotation");
  const row = rot.clone();
  sheet.insertChild(sheet.children.indexOf(rot) + 1, row);
  row.name = "Photo au réveil";
  row.findOne(n => n.type === "TEXT" && n.name === "Titre").characters = "Photo pour couper le réveil";
  row.findOne(n => n.type === "TEXT" && n.name === "Aide").characters = "Pour arrêter son réveil, chacun doit se prendre en photo.";
  sheet.primaryAxisSizingMode = "AUTO";
  if (sheet.layoutPositioning === "ABSOLUTE" || sheet.parent.layoutMode === "NONE") sheet.y = sheet.parent.height - sheet.height;
  created["ligne" + label] = row.id;
});
await addPhotoRow("16:347", "05");
await addPhotoRow("22:553", "05b");

// 3. Écran 09b sous 09 : caméra frontale pour couper le réveil
await T("09b", async () => {
  if (sPage.findChild(n => n.name.startsWith("09b ·"))) return;
  const s = screen("09b · Réveil – photo pour couper", 3784); s.y = 932;
  const b = body(s, 16);
  await navBar(b, "Prends-toi en photo", "LES LÈVE-TÔT · 06:30");
  await wrapTxt(b, "Ton réveil s'arrête dès que ton visage est bien dans le cadre.", ST.cM, text2, "Consigne");

  const vf = al("VERTICAL", { name: "Viseur", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER" });
  add(b, vf, true); vf.layoutGrow = 1; vf.cornerRadius = 24; vf.fills = [paint(surface)]; vf.clipsContent = true;
  const face = al("VERTICAL", { name: "Cadre visage", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER" });
  face.resize(220, 290); face.primaryAxisSizingMode = "FIXED"; face.counterAxisSizingMode = "FIXED";
  face.cornerRadius = 110; face.strokes = [paint(text)]; face.strokeWeight = 2; face.dashPattern = [10, 8];
  face.appendChild(await icon("user", 72, text2));
  vf.appendChild(face);

  const hint = al("HORIZONTAL", { name: "Le réveil sonne", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER", itemSpacing: 6 });
  add(b, hint, true);
  hint.appendChild(await icon("volume-2", 16, text2));
  hint.appendChild(await txt("Le réveil sonne tant que la photo n'est pas prise.", ST.leg, text2, "Texte"));

  const cap = al("HORIZONTAL", { name: "Capture", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER" });
  add(b, cap, true);
  cap.appendChild(await roundBtn("Prendre la photo", "camera", sunrise, onAccent, 76));
  created.s09b = s.id;
});

const s05 = await G("16:321"), s09b = sPage.findChild(n => n.name.startsWith("09b ·"));
await s05.screenshot({ scale: 0.6 });
if (s09b) await s09b.screenshot({ scale: 0.6 });
return { created, errors };
