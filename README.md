# site-d-entrainement-python

**PyPratique** : un site pour s'entraîner à Python. Sous chaque énoncé, on écrit son code, il s'exécute directement dans le navigateur (grâce à [Brython](https://brython.info)) puis il est vérifié automatiquement, avec des indices et une correction.

![Capture d'écran : un exercice vérifié, avec la console et la liste des vérifications](docs/capture.png)

## Lancer le site

Il n'y a rien à installer : tout le site tient dans `index.html`.

```bash
git clone https://github.com/mariebzn-stack/site-d-entrainement-python.git
cd site-d-entrainement-python
python3 -m http.server 8000
```

Puis ouvre http://localhost:8000. Tu peux aussi ouvrir `index.html` directement dans un navigateur.

Une connexion internet est nécessaire : Brython (version 3.13.1) et les polices sont chargés depuis un CDN. La progression et le code tapé sont gardés dans le navigateur (`localStorage`) ; aucune donnée n'est envoyée nulle part.

## Ajouter un exercice

Les exercices sont dans la liste `EXERCISES` de `index.html`.

### Exercice en code libre

```js
{
  id: "addition", chapter: "Opérations", type: "code",
  statement: `Crée une variable <code>total</code> qui vaut 3 + 4, puis affiche-la.`,
  starter: "",
  tests: py`
    variable("total", 7)
    affiche(7)
  `,
  solution: `total = 3 + 4\nprint(total)`,
  alternatives: [`total = 7\nprint(total)`],
  explain: "Une phrase affichée avec la correction."
},
```

Les **tests sont écrits en Python**. Ils s'exécutent après le code de l'élève et ont accès à :

| Nom | Ce que c'est |
|---|---|
| `variables` | dictionnaire des variables créées par l'élève (`{"total": 7}`) |
| `sortie` | tout ce que l'élève a affiché avec `print`, en un seul texte |
| `code` | le code de l'élève, en texte |
| `erreur` | le nom de l'erreur si son code a planté (`"NameError"`…), sinon `None` |
| `variable(nom, valeur)` | vérifie qu'une variable existe, avec la bonne valeur **et** le bon type, et donne un indice précis sinon |
| `affiche(v1, v2, …, label=...)` | vérifie que ces valeurs apparaissent dans la console, quelle que soit la mise en forme |
| `verifier(label, condition, indice)` | une vérification libre : `label` s'affiche toujours, `indice` seulement en cas d'échec |
| `fonctions` | dictionnaire des fonctions définies par l'élève : on peut les appeler, par exemple `fonctions["double"](3)` |
| `relancer_avec(nom, valeur)` | relance le code de l'élève en remplaçant sa ligne `nom = ...` par `nom = valeur`. Renvoie `(variables, sortie, erreur)`, ou `None` si la ligne est introuvable |

`relancer_avec` sert à vérifier qu'un programme marche pour d'autres valeurs que celle de l'énoncé (les deux branches d'un `if`, un calcul qui n'est pas écrit en dur…) :

```python
essai = relancer_avec("note", 7)
verifier("Avec note = 7, le script affiche Refusé", essai and "Refusé" in essai[1])
```

Exemple de vérification libre :

```python
lignes = sortie.splitlines()
verifier("Tu affiches exactement 3 lignes", len(lignes) == 3,
         f"Tu en affiches {len(lignes)}.")
```

Vérifie le résultat plutôt que la façon d'écrire le code : c'est ce qui permet d'accepter toutes les bonnes réponses. Avant de valider un exercice, teste sa `solution` et ses `alternatives` : elles doivent toutes obtenir « Bravo ».

### Exercice à trous

```js
{
  id: "trou-print", chapter: "Bases", type: "blank",
  statement: "Complète pour afficher Bonjour.",
  template: `[[print]]("Bonjour")`,
  explain: "print() affiche dans la console."
},
```

Chaque `[[réponse]]` devient une case à remplir. Les espaces sont ignorés, et `print()` est accepté à la place de `print`.

## Licence

[MIT](LICENSE)
