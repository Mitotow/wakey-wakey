// Prélude commun : à placer en tête du code de chaque script d'écrans (sauf 01, autonome).
// Retrouve composants et icônes par leur NOM sur la page « Fondations & composants » : marche même si les ids changent.
// Termine sur la page « Écrans V1 ».
const errors = [];
const T = async (label, fn) => {
	try {
		return await fn();
	} catch (e) {
		errors.push(label + ": " + String(e));
	}
};
await Promise.all(
	[
		["DM Sans", "SemiBold"],
		["DM Sans", "Medium"],
		["DM Sans", "Regular"],
		["Bricolage Grotesque", "Bold"],
		["Bricolage Grotesque", "ExtraBold"],
	].map(([family, style]) => figma.loadFontAsync({ family, style })),
);
const G = (id) => figma.getNodeByIdAsync(id);
const V = (id) => figma.variables.getVariableByIdAsync("VariableID:" + id);
const [
	bg,
	surface,
	raised,
	border,
	text,
	text2,
	onAccent,
	sunrise,
	sun,
	lilac,
	success,
	warning,
	danger,
	sunriseSoft,
	lilacSoft,
	warningSoft,
	disabled,
] = await Promise.all(
	[
		"3:4",
		"3:5",
		"3:6",
		"3:7",
		"3:8",
		"3:9",
		"3:10",
		"3:11",
		"3:12",
		"3:13",
		"3:14",
		"3:15",
		"3:16",
		"9:458",
		"9:459",
		"9:460",
		"9:461",
	].map(V),
);
const ST = {
	heure: "S:641774f279bd0babd5d95bf115cbc404c068eb6e,",
	dTitre: "S:f10dbf9d893ab87845f4186c6ecbae6195dd2a65,",
	tL: "S:2b57e467115cb758cc914a3d3ccac4dced254f89,",
	tM: "S:dc4a32bb5d8e309fd71b197d3eee325200b86e9d,",
	cL: "S:b907fb7b7358415ff1403c3ab37f4f81aa3cec6e,",
	cM: "S:575bfd3130fa208f1d9b9c28e7469edcf4cad4af,",
	lM: "S:8afabf08479e0a9cc2f53c893dd1b99df0a19c14,",
	lS: "S:a2304eca33e8caecfddf3849b82fda7c9ecfd967,",
	leg: "S:93dc9ac432e261a9d156e33967fddb10e9135f01,",
};
// Couleur de base = valeur résolue ; jamais d'opacité sur un paint lié (utiliser les variables *-soft ou l'opacité de calque).
const paint = (v) => {
	const c = Object.values(v.valuesByMode)[0];
	return figma.variables.setBoundVariableForPaint(
		{ type: "SOLID", color: { r: c.r, g: c.g, b: c.b } },
		"color",
		v,
	);
};
const txt = async (chars, styleId, colorVar, name) => {
	const t = figma.createText();
	await t.setTextStyleIdAsync(styleId);
	t.characters = chars;
	t.fills = [paint(colorVar)];
	t.name = name || chars.slice(0, 24);
	return t;
};
const wrapTxt = async (parent, chars, styleId, colorVar, name) => {
	const t = await txt(chars, styleId, colorVar, name);
	parent.appendChild(t);
	t.textAutoResize = "HEIGHT";
	t.layoutSizingHorizontal = "FILL";
	return t;
};
const al = (dir, props = {}) => {
	const f = figma.createAutoLayout(dir, props);
	f.fills = [];
	return f;
};
const add = (parent, child, fillH) => {
	parent.appendChild(child);
	if (fillH) child.layoutSizingHorizontal = "FILL";
	return child;
};
const strokeIcon = (inst, v) => {
	for (const n of inst.findAll((n) => "strokes" in n && n.strokes.length))
		n.strokes = [paint(v)];
};

const fPage = await G("3:38");
await fPage.loadAsync();
const comp = (name) =>
	fPage.findOne(
		(n) =>
			(n.type === "COMPONENT" || n.type === "COMPONENT_SET") && n.name === name,
	);
const variant = (set, name) => set.children.find((v) => v.name === name);
const pk = (c, prefix) =>
	Object.keys(c.componentPropertyDefinitions).find(
		(k) => k.split("#")[0] === prefix,
	);
const iconComp = {};
for (const c of fPage.findAll(
	(n) => n.type === "COMPONENT" && n.name.startsWith("Icône/"),
))
	iconComp[c.name.slice(6)] = c.id;
const btnSet = comp("Bouton"),
	avSet = comp("Avatar"),
	bSet = comp("Badge statut"),
	tSet = comp("Interrupteur"),
	ligneJour = comp("Ligne jour"),
	sonSet = comp("Ligne son"),
	barreEtat = comp("Barre d'état"),
	barreOnglets = comp("Barre d'onglets"),
	champ = comp("Champ texte"),
	chipSet = comp("Chip jour"),
	ligneReveil = comp("Ligne réveil"),
	bandeau = comp("Bandeau rappel");

const icon = async (name, size = 24, colorVar) => {
	const i = (await G(iconComp[name])).createInstance();
	if (size !== 24) i.resize(size, size);
	if (colorVar) {
		strokeIcon(i, colorVar);
		if (name === "play")
			for (const n of i.findAll((n) => "fills" in n && n.fills.length))
				n.fills = [paint(colorVar)];
	}
	return i;
};
const btn = (type, label, ic) => {
	const i = variant(btnSet, "Type=" + type).createInstance();
	const p = { [pk(btnSet, "Libellé")]: label };
	if (ic) {
		p[pk(btnSet, "Avec icône")] = true;
		p[pk(btnSet, "Icône")] = iconComp[ic];
	}
	i.setProperties(p);
	return i;
};
const avatar = (size, ini) => {
	const i = variant(avSet, "Taille=" + size).createInstance();
	i.setProperties({ [pk(avSet, "Initiale")]: ini });
	return i;
};
const toggle = (on) =>
	variant(tSet, `Actif=${on ? "Oui" : "Non"}`).createInstance();
const chip = (letter, on) => {
	const i = variant(chipSet, `Actif=${on ? "Oui" : "Non"}`).createInstance();
	i.setProperties({ [pk(chipSet, "Lettre")]: letter });
	return i;
};
const screen = (name, x) => {
	const s = figma.createAutoLayout("VERTICAL", { name });
	s.primaryAxisSizingMode = "FIXED";
	s.counterAxisSizingMode = "FIXED";
	s.resize(393, 852);
	s.fills = [paint(bg)];
	s.clipsContent = true;
	s.x = x;
	s.y = 0;
	s.appendChild(barreEtat.createInstance());
	return s;
};
const body = (s, gap = 16) => {
	const b = al("VERTICAL", { name: "Contenu", itemSpacing: gap });
	b.paddingLeft = b.paddingRight = 24;
	b.paddingTop = 8;
	b.paddingBottom = 34;
	s.appendChild(b);
	b.layoutSizingHorizontal = "FILL";
	b.layoutSizingVertical = "FILL";
	b.clipsContent = true;
	return b;
};
const tabbar = (s, active) => {
	const t = barreOnglets.createInstance();
	s.appendChild(t);
	t.children.forEach((it, i) =>
		it.setProperties({ Actif: i === active ? "Oui" : "Non" }),
	);
	return t;
};
const spacer = (b) => {
	const sp = al("VERTICAL", { name: "Espace" });
	add(b, sp, true);
	sp.layoutGrow = 1;
	return sp;
};
const roundBtn = async (name, ic, fillVar, iconVar, size = 44) => {
	const f = al("HORIZONTAL", {
		name,
		primaryAxisAlignItems: "CENTER",
		counterAxisAlignItems: "CENTER",
	});
	f.resize(size, size);
	f.primaryAxisSizingMode = "FIXED";
	f.counterAxisSizingMode = "FIXED";
	f.cornerRadius = size / 2;
	f.fills = [paint(fillVar)];
	f.appendChild(await icon(ic, Math.round(size / 2), iconVar));
	return f;
};
const navBar = async (b, title, sub, leading = "chevron-left") => {
	const nav = al("HORIZONTAL", {
		name: "Navigation",
		counterAxisAlignItems: "CENTER",
		itemSpacing: 8,
	});
	add(b, nav, true);
	nav.appendChild(await icon(leading, 24, text));
	const col = al("VERTICAL", { name: "Titres" });
	add(nav, col);
	col.layoutGrow = 1;
	if (sub) col.appendChild(await txt(sub, ST.lS, text2, "Sur-titre"));
	col.appendChild(await txt(title, ST.tL, text, "Titre"));
	return nav;
};
const hintRow = async (b, label) => {
	const r = al("HORIZONTAL", {
		name: "Astuce",
		primaryAxisAlignItems: "CENTER",
		counterAxisAlignItems: "CENTER",
		itemSpacing: 6,
	});
	add(b, r, true);
	r.appendChild(await icon("move-horizontal", 16, text2));
	r.appendChild(await txt(label, ST.leg, text2, "Texte"));
	return r;
};
const sPage = await G("0:1");
await figma.setCurrentPageAsync(sPage);
const created = {};
// --- fin du prélude ---
