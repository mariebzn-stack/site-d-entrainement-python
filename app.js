// type "code" : le code est exécuté puis vérifié par le test du même id dans exercices.py
// type "blank" : texte à trous
const EXERCISES = [
  {
    id: "trois-variables", chapter: "Variables", type: "code",
    statement: `Crée trois variables : <code>age</code> qui vaut <code>15</code>, <code>ville</code> qui vaut <code>"Lisbonne"</code> et <code>taille</code> qui vaut <code>1.62</code>. Affiche ensuite leurs trois valeurs dans la console.`,
    starter: "# Écris ton code ici\n",
    solution: `age = 15\nville = "Lisbonne"\ntaille = 1.62\nprint(age, ville, taille)`,
    alternatives: [
      `age, ville, taille = 15, "Lisbonne", 1.62\nprint(age)\nprint(ville)\nprint(taille)`,
      `age = 15\nville = 'Lisbonne'\ntaille = 1.62\nprint(f"{age} ans, {ville}, {taille} m")`,
    ],
    explain: "Toutes ces versions sont acceptées : on vérifie la valeur et le type des variables, puis que les valeurs apparaissent dans la console, quelle que soit la mise en forme."
  },
  {
    id: "reaffectation", chapter: "Variables", type: "code",
    statement: `Crée une variable <code>meteo</code> qui contient <code>"pluie"</code>. Plus bas dans le script, donne-lui la valeur <code>"soleil"</code>, puis affiche-la.`,
    starter: "",
    solution: `meteo = "pluie"\nmeteo = "soleil"\nprint(meteo)`,
    alternatives: [`meteo = 'pluie'\nprint(meteo)\nmeteo = 'soleil'\nprint(meteo)`],
    explain: "Une variable peut changer de valeur : la nouvelle affectation remplace l'ancienne."
  },
  {
    id: "conversion-texte", chapter: "Types et conversions", type: "code",
    statement: `Crée <code>x = 42</code> et <code>y = 3.5</code> (ce sont des nombres). Transforme-les en texte (type <code>str</code>), puis affiche le type de chacune pour vérifier.`,
    starter: "",
    solution: `x = 42\ny = 3.5\nx = str(x)\ny = str(y)\nprint(type(x), type(y))`,
    alternatives: [`x, y = 42, 3.5\nx, y = str(x), str(y)\nprint(type(x))\nprint(type(y))`, `x = 42\ny = 3.5\nx = f"{x}"\ny = f"{y}"\nprint(type(x))\nprint(type(y))`],
    explain: "str(x) et f\"{x}\" donnent toutes les deux une chaîne : les deux sont acceptées."
  },
  {
    id: "age-int", chapter: "Types et conversions", type: "code",
    statement: `La variable <code>age_texte</code> contient <code>"17"</code> : c'est du texte, comme ce que renvoie <code>input()</code>. Convertissez-la en nombre entier dans une variable <code>age</code>, puis affichez l'âge de l'an prochain sous la forme : <code>L'an prochain, tu auras 18 ans</code>.`,
    starter: 'age_texte = "17"\n',
    solution: `age_texte = "17"\nage = int(age_texte)\nprint("L'an prochain, tu auras", age + 1, "ans")`,
    alternatives: [`age_texte = "17"\nage = int(age_texte)\nprint(f"L'an prochain, tu auras {age + 1} ans")`],
    explain: "\"17\" + 1 provoque une erreur : on ne peut pas additionner du texte et un nombre. Il faut d'abord convertir avec int()."
  },
  {
    id: "if-note", chapter: "Conditions", type: "code",
    statement: `Créez une variable <code>note</code> valant <code>14</code>. Si la note est supérieure ou égale à 10, affichez <code>Admis</code>, sinon affichez <code>Refusé</code>.`,
    starter: "",
    solution: `note = 14\nif note >= 10:\n    print("Admis")\nelse:\n    print("Refusé")`,
    alternatives: [`note = 14\nif note < 10:\n    print("Refusé")\nelse:\n    print("Admis")`],
    explain: "Le test relance ton code avec d'autres notes (7 et 10) pour vérifier les deux cas. 10 doit donner Admis : c'est >= et pas >."
  },
  {
    id: "boucle-table", chapter: "Boucles", type: "code",
    statement: `Avec une boucle, affichez la table de multiplication de 7, de <code>7 x 1 = 7</code> jusqu'à <code>7 x 10 = 70</code>, une ligne par calcul.`,
    starter: "",
    solution: `for i in range(1, 11):\n    print(7, "x", i, "=", 7 * i)`,
    alternatives: [`for i in range(1, 11):\n    print(f"7 x {i} = {7 * i}")`, `i = 1\nwhile i <= 10:\n    print(f"7 x {i} = {7 * i}")\n    i += 1`],
    explain: "range(1, 11) va de 1 à 10 : la borne de fin n'est pas incluse."
  },
  {
    id: "fonction-double", chapter: "Fonctions", type: "code",
    statement: `Écrivez une fonction <code>double(x)</code> qui <strong>renvoie</strong> (avec <code>return</code>) le double du nombre <code>x</code>. Tu peux la tester avec <code>print(double(4))</code>.`,
    starter: "def double(x):\n    ",
    solution: `def double(x):\n    return 2 * x\n\nprint(double(4))`,
    alternatives: [`def double(x):\n    resultat = x + x\n    return resultat`],
    explain: "Le test appelle ta fonction avec plusieurs valeurs, dont un nombre négatif et un nombre à virgule."
  },
  {
    id: "blank-int", chapter: "Texte à trous", type: "blank",
    statement: "Complète le code pour convertir la chaîne en nombre entier, puis afficher son type.",
    template: `x = "42"\ny = [[int]](x)\nprint([[type]](y))`,
    explain: "int() convertit en entier, type() renvoie le type d'une valeur."
  },
  {
    id: "blank-loop", chapter: "Texte à trous", type: "blank",
    statement: "Complète la boucle pour afficher les nombres de 0 à 4.",
    template: `[[for]] i in [[range]](5):\n    print(i)`,
    explain: "range(5) produit 0, 1, 2, 3, 4."
  },
  {
    id: "blank-liste", chapter: "Texte à trous", type: "blank",
    statement: "Complète le code pour ajouter \"banane\" à la fin de la liste, puis afficher le nombre d'éléments de la liste (3).",
    template: `fruits = ["pomme", "kiwi"]\nfruits.[[append]]("banane")\nprint([[len]](fruits))`,
    explain: "append() ajoute un élément à la fin d'une liste, len() donne sa longueur."
  },
];

const FR_ERRORS = {
  NameError: "Tu utilises un nom qui n'existe pas (faute de frappe, ou variable pas encore créée ?).",
  SyntaxError: "Python ne comprend pas cette ligne : vérifie les parenthèses, les guillemets et les « : ».",
  IndentationError: "Problème d'indentation : vérifie les espaces en début de ligne.",
  TypeError: "Opération impossible entre ces types (par exemple additionner un texte et un nombre).",
  ValueError: "La valeur ne convient pas (par exemple int(\"abc\")).",
  ZeroDivisionError: "Division par zéro.",
};

// stockage local
const store = {
  get(k, d) { try { const v = localStorage.getItem("pyp:" + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("pyp:" + k, JSON.stringify(v)); } catch {} },
};
const done = new Set(store.get("done", []));

// exécution python
let pyReady = false, pending = null;
window.__pyReady = () => {
  pyReady = true;
  const l = document.getElementById("loader");
  l.classList.add("ready");
  document.getElementById("loader-text").textContent = "Python est prêt";
  document.querySelectorAll("[data-needs-py]").forEach(b => b.disabled = false);
};
window.__pyDone = (out, err, results) => {
  const cb = pending; pending = null;
  const e = Array.from(err || [], String);
  cb && cb({ out: String(out), err: e.length ? e : null,
    results: Array.from(results || [], r => ({ label: String(r[0]), ok: String(r[1]) === "1", hint: String(r[2]) })) });
};
function runPython(src, exerciceId = "") {
  return new Promise(resolve => {
    pending = resolve;
    try { window.__pyRun(src, exerciceId); }
    catch (e) { pending = null; resolve({ out: "", err: ["Erreur", String(e && e.message || e), ""], results: [] }); }
  });
}

// rendu
// icônes : Lucide (licence ISC)
const ICONS = {
  play: '<path d="M6 4l14 8-14 8z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  circleCheck: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  circleX: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
const button = (label, iconName, cls = "") => {
  const b = el("button", { type: "button", className: cls });
  b.innerHTML = (iconName ? icon(iconName) : "") + `<span>${label}</span>`;
  return b;
};

const el = (tag, attrs = {}, html = "") => { const e = document.createElement(tag); Object.assign(e, attrs); if (html) e.innerHTML = html; return e; };
const escapeHtml = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function renderConsole(box, res) {
  let html = `<span class="lbl">Console</span>`;
  if (res.out) html += escapeHtml(res.out);
  if (res.err) {
    const [type, msg, line] = res.err;
    html += `<span class="err">${escapeHtml(type)}${line ? ` (ligne ${escapeHtml(line)})` : ""} : ${escapeHtml(msg)}</span>`;
    if (FR_ERRORS[type]) html += `\n<span class="err">Conseil : ${escapeHtml(FR_ERRORS[type])}</span>`;
  }
  if (!res.out && !res.err) html += `<span class="empty">(rien n'a été affiché)</span>`;
  box.innerHTML = html;
  box.hidden = false;
}

function markDone(ex, card, ok) {
  if (ok) done.add(ex.id); else done.delete(ex.id);
  store.set("done", [...done]);
  card.classList.toggle("done", done.has(ex.id));
  card.querySelector(".status").innerHTML = done.has(ex.id) ? `${icon("circleCheck")}Réussi` : "";
  updateProgress();
}
function updateProgress() {
  const n = EXERCISES.filter(e => done.has(e.id)).length;
  document.getElementById("progress-label").textContent = `${n} / ${EXERCISES.length} réussis`;
  document.getElementById("progress-bar").style.width = (100 * n / EXERCISES.length) + "%";
}

function showVerdict(verdict, ok, text) {
  verdict.className = "verdict " + (ok ? "ok" : "ko");
  verdict.innerHTML = icon(ok ? "circleCheck" : "circleX") + `<span>${escapeHtml(text)}</span>`;
  verdict.hidden = false;
}

function solutionBlock(ex) {
  const d = el("details", { className: "solution" });
  let inner = `<summary>${icon("chevron")}Voir la correction</summary><div class="sol-grid">`;
  if (ex.type === "code") {
    inner += `<div><h4>Solution proposée</h4><pre>${escapeHtml(ex.solution)}</pre></div>`;
    (ex.alternatives || []).forEach((a, i) => inner += `<div><h4>Autre réponse acceptée ${i + 1}</h4><pre>${escapeHtml(a)}</pre></div>`);
  } else {
    inner += `<div><h4>Solution</h4><pre>${escapeHtml(ex.template.replace(/\[\[(.+?)\]\]/g, "$1"))}</pre></div>`;
  }
  inner += `<p class="explain">${escapeHtml(ex.explain || "")}</p></div>`;
  d.innerHTML = inner;
  return d;
}

function renderCode(ex, idx, card) {
  const workspace = el("div", { className: "workspace" });
  const editor = el("div", { className: "editor" });
  const gutter = el("div", { className: "gutter", ariaHidden: "true" });
  const ta = el("textarea", { id: "code-" + ex.id, spellcheck: false, autocapitalize: "off", autocomplete: "off" });
  ta.setAttribute("aria-label", `Ton code pour l'exercice ${idx + 1}`);
  ta.value = store.get("code:" + ex.id, ex.starter || "");
  editor.append(gutter, ta);

  const sync = () => {
    const lines = Math.max(ta.value.split("\n").length, 5);
    gutter.textContent = Array.from({ length: lines }, (_, i) => i + 1).join("\n");
    ta.rows = lines;
    store.set("code:" + ex.id, ta.value);
  };
  ta.addEventListener("input", sync);
  ta.addEventListener("keydown", e => {
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      const s = ta.selectionStart;
      ta.setRangeText("    ", s, ta.selectionEnd, "end"); sync();
    } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault(); check.click();
    }
  });
  sync();

  const actions = el("div", { className: "actions" });
  const check = button("Vérifier", "check", "primary");
  const run = button("Exécuter", "play");
  const reset = button("Effacer", "reset");
  check.disabled = run.disabled = !pyReady;
  run.dataset.needsPy = ""; check.dataset.needsPy = "";
  const hintKbd = el("span", { className: "kbd" }, "<kbd>Ctrl</kbd> + <kbd>Entrée</kbd> pour vérifier");
  actions.append(check, run, reset, hintKbd);

  const cons = el("div", { className: "console", hidden: true });
  cons.setAttribute("aria-live", "polite");
  workspace.append(editor, cons);

  const feedback = el("div", { className: "feedback", hidden: true });
  const verdict = el("p", { className: "verdict" });
  const results = el("ul", { className: "results" });
  feedback.append(verdict, results);

  run.onclick = async () => {
    const res = await runPython(ta.value);
    renderConsole(cons, res);
    feedback.hidden = true;
  };
  check.onclick = async () => {
    const src = ta.value;
    const res = await runPython(src, ex.id);
    renderConsole(cons, res);
    const outcomes = res.results;
    results.innerHTML = outcomes.map(o => `<li class="${o.ok ? "ok" : "ko"}">${icon(o.ok ? "check" : "x")}<span><span class="sr">${o.ok ? "Réussi : " : "Échec : "}</span>${escapeHtml(o.label)}${!o.ok && o.hint ? `<span class="hint">${escapeHtml(o.hint)}</span>` : ""}</span></li>`).join("");
    const all = outcomes.every(o => o.ok) && !res.err;
    showVerdict(verdict, all, all ? "Bravo, tout est bon !" : res.err ? "Ton code a planté avant la fin : corrige l'erreur affichée dans la console." : `${outcomes.filter(o => o.ok).length} / ${outcomes.length} vérifications réussies.`);
    feedback.hidden = false;
    if (all) markDone(ex, card, true);
  };
  reset.onclick = () => { ta.value = ex.starter || ""; sync(); cons.hidden = feedback.hidden = true; markDone(ex, card, false); ta.focus(); };

  card.append(workspace, actions, feedback);
}

function renderBlank(ex, idx, card) {
  const box = el("div", { className: "blank-code" });
  const answers = [];
  let html = escapeHtml(ex.template).replace(/\[\[(.+?)\]\]/g, (_, ans) => {
    const i = answers.push(ans) - 1;
    return `<input id="blank-${ex.id}-${i}" data-i="${i}" aria-label="Trou ${i + 1}" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:${Math.max(ans.length + 2, 6)}ch">`;
  });
  box.innerHTML = html;
  const saved = store.get("blank:" + ex.id, []);
  const inputs = [...box.querySelectorAll("input")];
  inputs.forEach((inp, i) => {
    inp.value = saved[i] || "";
    inp.addEventListener("input", () => { inp.classList.remove("good", "bad"); store.set("blank:" + ex.id, inputs.map(x => x.value)); });
    inp.addEventListener("keydown", e => { if (e.key === "Enter") check.click(); });
  });

  const actions = el("div", { className: "actions" });
  const check = button("Vérifier", "check", "primary");
  actions.append(check);
  const verdict = el("p", { className: "verdict", hidden: true });

  // on ignore les espaces et on accepte "int()" pour "int"
  const norm = s => s.trim().replace(/\s+/g, "").replace(/\(\)$/, "");
  check.onclick = () => {
    let good = 0;
    inputs.forEach((inp, i) => {
      const ok = norm(inp.value) === norm(answers[i]);
      inp.classList.toggle("good", ok); inp.classList.toggle("bad", !ok);
      if (ok) good++;
    });
    const all = good === answers.length;
    showVerdict(verdict, all, all ? "Bravo, tout est bon !" : `${good} / ${answers.length} trous corrects. Les cases en rouge sont à revoir.`);
    if (all) markDone(ex, card, true);
  };
  card.append(box, actions, verdict);
}

function render() {
  const list = document.getElementById("list");
  let chapter = null, lastName = null;
  EXERCISES.forEach((ex, idx) => {
    if (ex.chapter !== lastName) {
      chapter = el("section", { className: "chapter" });
      chapter.append(el("h2", { textContent: ex.chapter }));
      list.append(chapter);
      lastName = ex.chapter;
    }
    const card = el("article", { className: "ex" + (done.has(ex.id) ? " done" : ""), id: "ex-" + ex.id });
    const head = el("div", { className: "ex-head" });
    head.innerHTML = `<h3>Exercice ${idx + 1}</h3><span class="status">${done.has(ex.id) ? `${icon("circleCheck")}Réussi` : ""}</span>`;
    card.append(head, el("p", {}, ex.statement));
    (ex.type === "code" ? renderCode : renderBlank)(ex, idx, card);
    card.append(solutionBlock(ex));
    chapter.append(card);
  });
  updateProgress();
}
render();

// démarrage de python (brython)
function bootPython() {
  // Brython ne peut pas charger les fichiers .py depuis file://
  if (typeof brython !== "function" || location.protocol === "file:") return bootFail();
  setTimeout(() => { if (!pyReady) bootFail(); }, 15000);
}
function bootFail() {
  const l = document.getElementById("loader");
  l.classList.add("fail");
  document.getElementById("loader-text").textContent = location.protocol === "file:"
    ? "Python ne peut pas se charger depuis un fichier local : lance le site avec python3 -m http.server."
    : "Python n'a pas pu se charger. Les textes à trous fonctionnent quand même.";
}
