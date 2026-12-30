# site-d-entrainement-python

**PyPratique** : un site pour s'entraîner à Python. Sous chaque énoncé, on écrit son code, il s'exécute directement dans le navigateur (grâce à [Brython](https://brython.info)) puis il est vérifié automatiquement, avec des indices et une correction.

![Capture d'écran : un exercice vérifié, avec la console et la liste des vérifications](docs/capture.png)

## Lancer le site

Il n'y a rien à installer, il suffit d'un petit serveur local :

```bash
git clone https://github.com/mariebzn-stack/site-d-entrainement-python.git
cd site-d-entrainement-python
python3 -m http.server 8000
```

Puis ouvre http://localhost:8000.

Ouvrir `index.html` en double-cliquant ne suffit pas : le navigateur refuse alors de charger les fichiers `.py`. Une connexion internet est aussi nécessaire, car Brython (version 3.13.1) et les polices viennent d'un CDN. La progression et le code tapé sont gardés dans le navigateur (`localStorage`) ; aucune donnée n'est envoyée nulle part.

## Organisation

| Fichier | Rôle |
|---|---|
| `index.html` | la structure de la page |
| `style.css` | le style |
| `app.js` | les énoncés et l'interface (éditeur, boutons, affichage des résultats) |
| `correcteur.py` | exécute le code de l'élève et fournit les outils de vérification |
| `exercices.py` | les tests de chaque exercice en code libre |

## Ajouter un exercice

### Exercice en code libre

1. Ajoute l'énoncé dans la liste `EXERCISES` de `app.js` :

```js
{
  id: "addition", chapter: "Opérations", type: "code",
  statement: `Crée une variable <code>total</code> qui vaut 3 + 4, puis affiche-la.`,
  starter: "",
  solution: `total = 3 + 4\nprint(total)`,
  alternatives: [`total = 7\nprint(total)`],
  explain: "Une phrase affichée avec la correction."
},
```

2. Ajoute son test dans `exercices.py`, avec le même identifiant :

```python
@exercice("addition")
def addition(c):
    c.variable("total", 7)
    c.affiche(7)
```

Le test reçoit `c`, qui contient le résultat du code de l'élève et des outils de vérification :

| Nom | Ce que c'est |
|---|---|
| `c.variables` | dictionnaire des variables créées par l'élève (`{"total": 7}`) |
| `c.fonctions` | dictionnaire des fonctions qu'il a définies : `c.fonctions["double"](3)` |
| `c.sortie` | tout ce qu'il a affiché avec `print`, en un seul texte |
| `c.lignes()` | les lignes affichées, sans les lignes vides ni les espaces autour |
| `c.code` | son code, en texte |
| `c.erreur` | le nom de l'erreur si son code a planté (`"NameError"`…), sinon `None` |
| `c.variable(nom, valeur)` | vérifie qu'une variable existe, avec la bonne valeur **et** le bon type, et donne un indice précis sinon |
| `c.affiche(v1, v2, …, label=...)` | vérifie que ces valeurs apparaissent dans la console, quelle que soit la mise en forme |
| `c.verifier(label, condition, indice)` | une vérification libre : `label` s'affiche toujours, `indice` seulement en cas d'échec |
| `c.relancer_avec(nom, valeur)` | relance le code en remplaçant sa ligne `nom = ...` par `nom = valeur`. Renvoie `(variables, sortie, erreur)`, ou `None` si la ligne est introuvable |

`relancer_avec` sert à vérifier qu'un programme marche pour d'autres valeurs que celle de l'énoncé : les deux branches d'un `if`, ou un calcul qui n'est pas écrit en dur.

```python
essai = c.relancer_avec("note", 7)
c.verifier("Avec note = 7, le script affiche Refusé", essai and "Refusé" in essai[1])
```

Vérifie le résultat plutôt que la façon d'écrire le code : c'est ce qui permet d'accepter toutes les bonnes réponses. Avant de valider un exercice, teste sa `solution` et ses `alternatives` : elles doivent toutes obtenir « Bravo ».

### Exercice à trous

Uniquement dans `app.js`, sans test Python :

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
