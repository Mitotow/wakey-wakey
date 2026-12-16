// Refonte V1, lot 3/3 : 07 · Découper le son, 08 · Découper la vidéo, 09 · Réveil.
// À précéder de _prelude.js. EXÉCUTÉ le 2026-12-13 : ne pas relancer (doublons). Gardé comme exemple.
// Principe commun aux découpes : le cadre de sélection est FIXE au centre, l'utilisateur fait glisser
// le contenu (onde ou pellicule) dessous. Une seule interaction, comme le choix d'extrait musical sur Instagram.

// 07 · Découper le son
await T("s07", async () => {
  const s = screen("07 · Découper le son", 2838);
  const b = body(s, 16);
  await navBar(b, "Choisis le passage", "klaxon_camion_full.m4a · 1:42", "x");
  await wrapTxt(b, "Fais glisser l'onde : les 30 secondes dans le cadre sonneront au réveil.", ST.cM, text2, "Consigne");
  const W = 345, H = 180, win = 200, wx = (W - win) / 2;
  const wave = figma.createFrame(); wave.name = "Onde"; wave.resize(W, H); wave.cornerRadius = 20; wave.fills = [paint(surface)]; wave.clipsContent = true; add(b, wave);
  const frameSel = figma.createRectangle(); frameSel.name = "Cadre 30 s"; frameSel.resize(win, H - 30); frameSel.x = wx; frameSel.y = 15; frameSel.cornerRadius = 14;
  frameSel.fills = [paint(raised)]; frameSel.strokes = [paint(sunrise)]; frameSel.strokeWeight = 2; frameSel.strokeAlign = "INSIDE"; wave.appendChild(frameSel);
  const n = 56, bw = 3, gap = 3, x0 = (W - (n * bw + (n - 1) * gap)) / 2;
  for (let i = 0; i < n; i++) {
    const h = Math.round(18 + 100 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.17)) + (i % 3) * 6);
    const r = figma.createRectangle(); r.name = "Barre"; r.resize(bw, h); r.cornerRadius = 1.5; r.x = x0 + i * (bw + gap); r.y = (H - h) / 2;
    const cx = r.x + bw / 2; r.fills = [paint(cx > wx && cx < wx + win ? text : disabled)]; wave.appendChild(r);
  }
  const pill = al("HORIZONTAL", { name: "Durée", counterAxisAlignItems: "CENTER" }); pill.paddingLeft = pill.paddingRight = 10; pill.paddingTop = pill.paddingBottom = 3; pill.cornerRadius = 999; pill.fills = [paint(sunrise)];
  pill.appendChild(await txt("30 s", ST.leg, onAccent, "Valeur")); wave.appendChild(pill); pill.x = W / 2 - pill.width / 2; pill.y = 4;
  await hintRow(b, "Glisse vers la gauche ou la droite");
  const range = await txt("0:42 → 1:12", ST.tM, text, "Plage"); range.textAlignHorizontal = "CENTER"; add(b, range, true);
  const mm = al("VERTICAL", { name: "Position dans le son", itemSpacing: 6 }); add(b, mm, true);
  const track = figma.createFrame(); track.name = "Piste"; track.resize(W, 8); track.cornerRadius = 4; track.fills = [paint(raised)]; track.clipsContent = true; add(mm, track, true);
  const hl = figma.createRectangle(); hl.name = "Passage"; hl.resize(Math.round(W * 30 / 102), 8); hl.x = Math.round(W * 42 / 102); hl.y = 0; hl.cornerRadius = 4; hl.fills = [paint(sunrise)]; track.appendChild(hl);
  const lr = al("HORIZONTAL", { name: "Bornes", primaryAxisAlignItems: "SPACE_BETWEEN" }); add(mm, lr, true);
  lr.appendChild(await txt("0:00", ST.leg, text2, "Début")); lr.appendChild(await txt("1:42", ST.leg, text2, "Fin"));
  add(b, btn("Secondaire", "Écouter le passage", "play"), true);
  spacer(b);
  add(b, btn("Primaire", "Utiliser ce passage"), true);
  created.s07 = s.id;
});

// 08 · Découper la vidéo
await T("s08", async () => {
  const s = screen("08 · Découper la vidéo", 3311);
  const b = body(s, 16);
  await navBar(b, "Choisis le passage", "video_piscine.mp4 · 0:48", "x");
  const prev = al("VERTICAL", { name: "Aperçu", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER", itemSpacing: 8 }); add(b, prev, true);
  prev.resize(345, 260); prev.primaryAxisSizingMode = "FIXED"; prev.layoutSizingHorizontal = "FILL"; prev.cornerRadius = 20; prev.fills = [paint(raised)];
  prev.appendChild(await roundBtn("Lecture", "play", bg, text, 64));
  await wrapTxt(b, "Fais glisser la pellicule : les 15 secondes dans le cadre s'afficheront au réveil.", ST.cM, text2, "Consigne");
  const W = 345, H = 64, win = 110, wx = (W - win) / 2;
  const strip = figma.createFrame(); strip.name = "Pellicule"; strip.resize(W, H); strip.cornerRadius = 12; strip.fills = [paint(surface)]; strip.clipsContent = true; add(b, strip);
  const tones = [raised, border, surface, raised, border, raised, surface, border];
  for (let i = 0; i < 8; i++) { const r = figma.createRectangle(); r.name = "Image " + (i + 1); r.resize(W / 8 - 2, H); r.x = i * (W / 8) + 1; r.y = 0; r.fills = [paint(tones[i])]; strip.appendChild(r); }
  for (const [x, w] of [[0, wx], [wx + win, W - wx - win]]) { const d = figma.createRectangle(); d.name = "Hors cadre"; d.resize(w, H); d.x = x; d.y = 0; d.fills = [paint(bg)]; d.opacity = 0.65; strip.appendChild(d); }
  const fr = figma.createRectangle(); fr.name = "Cadre 15 s"; fr.resize(win, H); fr.x = wx; fr.y = 0; fr.cornerRadius = 10; fr.fills = []; fr.strokes = [paint(sunrise)]; fr.strokeWeight = 3; fr.strokeAlign = "INSIDE"; strip.appendChild(fr);
  await hintRow(b, "Glisse vers la gauche ou la droite");
  const range = await txt("0:12 → 0:27 · 15 s", ST.tM, text, "Plage"); range.textAlignHorizontal = "CENTER"; add(b, range, true);
  const mute = al("HORIZONTAL", { name: "Son de la vidéo", counterAxisAlignItems: "CENTER", itemSpacing: 12 }); add(b, mute, true);
  mute.paddingLeft = mute.paddingRight = 16; mute.paddingTop = mute.paddingBottom = 12; mute.cornerRadius = 16; mute.fills = [paint(surface)];
  mute.appendChild(await icon("volume-x", 20, text2));
  const mc = al("VERTICAL", { name: "Texte", itemSpacing: 2 }); add(mute, mc); mc.layoutGrow = 1;
  mc.appendChild(await txt("Couper le son de la vidéo", ST.lM, text, "Titre"));
  await wrapTxt(mc, "Le réveil joue déjà ton son", ST.leg, text2, "Aide");
  mute.appendChild(toggle(true));
  spacer(b);
  add(b, btn("Primaire", "Utiliser ce passage"), true);
  created.s08 = s.id;
});

// 09 · Réveil (écran ouvert depuis l'alarme)
await T("s09", async () => {
  const s = screen("09 · Réveil", 3784);
  const b = body(s, 16);
  const top = al("VERTICAL", { name: "Heure", counterAxisAlignItems: "CENTER" }); add(b, top, true); top.paddingTop = 8;
  const grp = await txt("LES LÈVE-TÔT", ST.leg, text2, "Groupe"); grp.letterSpacing = { unit: "PERCENT", value: 12 }; top.appendChild(grp);
  top.appendChild(await txt("Mardi 16 décembre", ST.lM, text2, "Date"));
  top.appendChild(await txt("06:30", ST.heure, text, "Heure"));
  const media = al("VERTICAL", { name: "Média", primaryAxisAlignItems: "CENTER", counterAxisAlignItems: "CENTER", itemSpacing: 8 }); add(b, media, true);
  media.resize(345, 220); media.primaryAxisSizingMode = "FIXED"; media.layoutSizingHorizontal = "FILL"; media.cornerRadius = 24; media.fills = [paint(raised)];
  media.appendChild(await icon("image", 32, text2)); media.appendChild(await txt("GIF de Léa", ST.leg, text2, "Légende"));
  const who = al("HORIZONTAL", { name: "Chooser", counterAxisAlignItems: "CENTER", itemSpacing: 12 }); add(b, who, true);
  who.appendChild(avatar("M", "L"));
  const wc = al("VERTICAL", { name: "Texte", itemSpacing: 2 }); add(who, wc); wc.layoutGrow = 1;
  wc.appendChild(await txt("Léa t'a réveillé", ST.lM, text, "Qui"));
  const sr = al("HORIZONTAL", { name: "Son", counterAxisAlignItems: "CENTER", itemSpacing: 6 }); wc.appendChild(sr);
  sr.appendChild(await icon("music", 14, text2)); sr.appendChild(await txt("Klaxon de camion", ST.leg, text2, "Titre"));
  const bub = al("HORIZONTAL", { name: "Message" }); add(b, bub, true); bub.paddingLeft = bub.paddingRight = bub.paddingTop = bub.paddingBottom = 16; bub.cornerRadius = 20; bub.fills = [paint(surface)];
  await wrapTxt(bub, "« Debout les nazes, on a piscine »", ST.cL, text, "Texte");
  spacer(b);
  const stop = btn("Primaire", "Arrêter"); add(b, stop, true); stop.resize(stop.width, 64); stop.layoutSizingHorizontal = "FILL";
  add(b, btn("Fantôme", "Snooze · 5 min"), true);
  created.s09 = s.id;
});
for (const id of [created.s07, created.s08, created.s09]) if (id) { const n = await G(id); await n.screenshot({ scale: 0.6 }); }
return { errors, created };
