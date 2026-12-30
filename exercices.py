"""Tests des exercices en code libre.

Chaque fonction reçoit `c`, une Correction (voir correcteur.py), et vérifie le résultat
du code de l'élève plutôt que la façon dont il est écrit.
L'identifiant passé à @exercice doit être le même que dans app.js.
"""

TESTS = {}


def exercice(identifiant):
    def enregistrer(fonction):
        TESTS[identifiant] = fonction
        return fonction
    return enregistrer


# Variables

@exercice("trois-variables")
def trois_variables(c):
    c.variable("age", 15)
    c.variable("ville", "Lisbonne")
    c.variable("taille", 1.62)
    c.affiche(15, "Lisbonne", 1.62, label="Les trois valeurs sont affichées dans la console")


@exercice("reaffectation")
def reaffectation(c):
    c.verifier('meteo vaut d\'abord "pluie"', '"pluie"' in c.code or "'pluie'" in c.code,
               'Commence par une ligne : meteo = "pluie"')
    c.variable("meteo", "soleil")
    restes = [nom for nom, v in c.variables.items() if v == "pluie"]
    c.verifier("C'est la même variable qui change de valeur", not restes,
               f'La variable {restes[0]} vaut encore "pluie" : change la valeur de meteo au lieu de créer une autre variable.' if restes else "")
    lignes = c.lignes()
    c.verifier("La console affiche la nouvelle valeur", lignes and lignes[-1] == "soleil",
               f"La dernière ligne affichée est « {lignes[-1]} »." if lignes else "Rien n'a été affiché : utilise print().")


# Types et conversions

@exercice("conversion-texte")
def conversion_texte(c):
    chaines = ['"42"', "'42'", '"3.5"', "'3.5'"]
    c.verifier("x et y sont d'abord des nombres (42 et 3.5)",
               "42" in c.code and "3.5" in c.code and not any(s in c.code for s in chaines),
               "Écris d'abord x = 42 et y = 3.5 sans guillemets : c'est la conversion qui doit les changer en texte.")
    c.variable("x", "42")
    c.variable("y", "3.5")
    nb = c.sortie.count("<class 'str'>")
    c.verifier("Le type des deux variables est affiché", nb >= 2,
               "Un seul type affiché : il en faut deux." if nb == 1 else "Affiche type(x) et type(y) avec print().")


@exercice("age-int")
def age_int(c):
    c.variable("age_texte", "17")
    c.variable("age", 17)
    c.verifier("La phrase demandée est affichée", "an prochain" in c.sortie and "18" in c.sortie,
               "Affiche une phrase du genre : L'an prochain, tu auras 18 ans")
    essai = c.relancer_avec("age_texte", "30")
    c.verifier("Le calcul marche pour n'importe quel âge (essayé avec 30)", essai and "31" in essai[1],
               'Avec age_texte = "30", ton script devrait afficher 31 : calcule age + 1 au lieu d\'écrire 18 directement.')


# Conditions

@exercice("if-note")
def if_note(c):
    c.variable("note", 14)
    lignes = c.lignes()
    c.verifier('Avec note = 14, le script affiche "Admis"', lignes == ["Admis"],
               f"Le script affiche : {' / '.join(lignes)}" if lignes else "Rien n'a été affiché.")
    for essai, attendu in [(7, "Refusé"), (10, "Admis")]:
        r = c.relancer_avec("note", essai)
        lignes2 = c.lignes(r[1]) if r else []
        if lignes2 == ["Refuse"]:
            indice = "Presque : il manque l'accent, on attend Refusé."
        elif not r:
            indice = "Crée d'abord la variable avec une ligne note = 14."
        else:
            indice = f"Avec note = {essai}, ton script affiche : {' / '.join(lignes2) or 'rien'}"
        c.verifier(f'Avec note = {essai}, le script affiche "{attendu}"', lignes2 == [attendu], indice)


# Boucles

@exercice("boucle-table")
def boucle_table(c):
    attendu = [f"7 x {i} = {7 * i}" for i in range(1, 11)]
    lignes = c.lignes()

    def compacte(t):
        return t.replace(" ", "").replace("*", "x").lower()

    c.verifier("Tu utilises une boucle", any(l.strip().startswith(("for ", "while ")) for l in c.code.splitlines()),
               "Écris le calcul une seule fois dans une boucle for (ou while), au lieu de 10 print().")
    c.verifier("10 lignes sont affichées", len(lignes) == 10, f"Ton script affiche {len(lignes)} ligne(s).")
    fausses = [(a, b) for a, b in zip(attendu, lignes) if compacte(a) != compacte(b)]
    c.verifier("Chaque ligne a la forme 7 x 1 = 7", lignes and not fausses and len(lignes) >= 10,
               f"On attendait « {fausses[0][0]} » mais ton script affiche « {fausses[0][1]} »." if fausses else "")


# Fonctions

@exercice("fonction-double")
def fonction_double(c):
    f = c.fonctions.get("double")
    c.verifier("La fonction double existe", f is not None, "Définis-la avec : def double(x):")
    if not f:
        return
    for x, att in [(3, 6), (-2, -4), (0.5, 1.0), (0, 0)]:
        try:
            r = f(x)
            ok = r == att
            indice = f"double({x}) renvoie {r!r} au lieu de {att!r}."
            if r is None:
                indice += " As-tu oublié return ? print() affiche une valeur mais ne la renvoie pas."
        except Exception as e:
            ok = False
            indice = f"double({x}) provoque une erreur : {type(e).__name__} : {e}"
        c.verifier(f"double({x}) renvoie {att}", ok, indice)
