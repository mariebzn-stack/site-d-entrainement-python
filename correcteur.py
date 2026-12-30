"""Exécute le code de l'élève dans le navigateur (Brython) et lance les tests de l'exercice."""

from browser import window

from exercices import TESTS

IGNORES = ("input", "print")
TYPES_IGNORES = ("module", "function", "type", "builtin_function_or_method")


def _no_input(*args):
    raise RuntimeError("input() n'est pas disponible dans les exercices")


def _apparait(valeur, texte):
    # mot entier : 2 ne doit pas matcher dans 12 ou 19.2
    v = str(valeur)
    debut = 0
    while True:
        i = texte.find(v, debut)
        if i < 0:
            return False
        avant = texte[i - 1] if i > 0 else " "
        fin = i + len(v)
        apres = texte[fin] if fin < len(texte) else " "
        if not (avant.isalnum() or avant in "._") and not (apres.isalnum() or apres in "._"):
            return True
        debut = i + 1


def _nom_type(v):
    return type(v).__name__


def executer(src):
    """Renvoie (variables, fonctions, sortie, erreur) après exécution de src."""
    buf = []

    def _print(*args, sep=" ", end="\n", file=None, flush=False):
        buf.append(sep.join(str(a) for a in args) + end)

    ns = {"__name__": "__main__", "input": _no_input, "print": _print}
    err = []
    try:
        exec(src, ns)
    except SyntaxError as e:
        err = [type(e).__name__, str(getattr(e, "msg", e)), str(getattr(e, "lineno", "") or "")]
    except BaseException as e:
        line = ""
        tb = e.__traceback__
        while tb is not None:
            line = str(tb.tb_lineno)
            tb = tb.tb_next
        err = [type(e).__name__, str(e), line]

    variables, fonctions = {}, {}
    for k, v in ns.items():
        if k.startswith("_") or k.startswith("$") or k in IGNORES:
            continue
        if _nom_type(v) == "function":
            fonctions[k] = v
        elif _nom_type(v) not in TYPES_IGNORES:
            variables[k] = v
    return variables, fonctions, "".join(buf), err


def _remplacer_affectation(src, nom, valeur):
    lignes = src.split("\n")
    for i, ligne in enumerate(lignes):
        texte = ligne.lstrip()
        if texte.startswith(nom):
            reste = texte[len(nom):].lstrip()
            if reste.startswith("=") and not reste.startswith("=="):
                retrait = ligne[:len(ligne) - len(texte)]
                lignes[i] = f"{retrait}{nom} = {valeur!r}"
                return "\n".join(lignes)
    return None


class Correction:
    """Ce que reçoit chaque test : le résultat du code de l'élève et des outils de vérification."""

    def __init__(self, src):
        self.code = src
        self.variables, self.fonctions, self.sortie, err = executer(src)
        self.erreur_detail = err
        self.erreur = err[0] if err else None
        self.resultats = []

    def verifier(self, label, condition, indice=""):
        self.resultats.append([str(label), "1" if condition else "", str(indice or "")])

    def variable(self, nom, attendu):
        t = _nom_type(attendu)
        label = f"{nom} vaut {attendu!r} ({t})"
        if nom not in self.variables:
            indice = f"La variable {nom} n'existe pas."
            if self.erreur:
                indice += " Ton code s'est peut-être arrêté avant."
            return self.verifier(label, False, indice)
        v = self.variables[nom]
        if type(v) is type(attendu) and v == attendu:
            return self.verifier(label, True)
        if str(v) == str(attendu):
            indice = f"{nom} a la bonne valeur mais le mauvais type : {_nom_type(v)} au lieu de {t}."
        elif isinstance(v, str) and isinstance(attendu, str) and v.lower() == attendu.lower():
            indice = f"Attention aux majuscules : {nom} vaut {v!r}."
        else:
            indice = f"{nom} vaut actuellement {v!r} ({_nom_type(v)})."
        self.verifier(label, False, indice)

    def affiche(self, *valeurs, label="Les valeurs attendues sont affichées dans la console"):
        manquantes = [str(v) for v in valeurs if not _apparait(v, self.sortie)]
        if not self.sortie.strip():
            indice = "Rien n'a été affiché : utilise print()."
        else:
            indice = "Il manque dans la console : " + ", ".join(manquantes)
        self.verifier(label, not manquantes, indice)

    def lignes(self, sortie=None):
        """Lignes non vides affichées, sans les espaces autour."""
        texte = self.sortie if sortie is None else sortie
        return [l.strip() for l in texte.splitlines() if l.strip()]

    def relancer_avec(self, nom, valeur):
        """Relance le code en remplaçant la ligne « nom = ... » par « nom = valeur ».
        Renvoie (variables, sortie, erreur), ou None si la ligne est introuvable."""
        nouveau = _remplacer_affectation(self.code, nom, valeur)
        if nouveau is None:
            return None
        variables, _, sortie, err = executer(nouveau)
        return variables, sortie, (err[0] if err else None)


def corriger(src, exercice_id):
    c = Correction(src)
    test = TESTS.get(exercice_id)
    if test:
        try:
            test(c)
        except BaseException as e:
            c.verifier("Le test de cet exercice a lui-même planté (ce n'est pas la faute de ton code)", False,
                       f"{type(e).__name__} : {e}")
    window.__pyDone(c.sortie, c.erreur_detail, c.resultats)


window.__pyRun = corriger
window.__pyReady()
