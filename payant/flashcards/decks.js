// Decks préremplis, réservés à la version payante.
// Contenus inspirés des programmes du collège et du lycée.
// Chaque carte : [recto, verso, niveau ("college" ou "lycee"), année (ex. "6e")].
const PRELOADED_DECKS = [
  {
    "name": "Mathématiques",
    "subject": "Mathématiques",
    "subdecks": [
      {
        "name": "Théorèmes",
        "cards": [
          [
            "Théorème de Pythagore",
            "Dans un triangle rectangle : hypoténuse² = somme des carrés des deux autres côtés.",
            "college"
          ],
          [
            "Réciproque du théorème de Pythagore",
            "Si le carré du plus grand côté est égal à la somme des carrés des deux autres côtés, alors le triangle est rectangle.",
            "college"
          ],
          [
            "Théorème de Thalès",
            "Si deux droites parallèles coupent deux droites sécantes, alors les triangles formés ont des côtés proportionnels.",
            "college"
          ],
          [
            "Somme des angles d'un triangle",
            "La somme des angles d'un triangle vaut 180°.",
            "college"
          ],
          [
            "Théorème de l'angle inscrit",
            "Un angle inscrit vaut la moitié de l'angle au centre qui intercepte le même arc.",
            "college"
          ],
          [
            "Théorème de la droite des milieux",
            "Dans un triangle, la droite qui passe par les milieux de deux côtés est parallèle au troisième côté et mesure la moitié de sa longueur.",
            "college"
          ],
          [
            "Théorème de la médiane",
            "Dans un triangle rectangle, la médiane issue de l'angle droit a pour longueur la moitié de l'hypoténuse.",
            "college"
          ],
          [
            "Théorème des valeurs intermédiaires",
            "Si f est continue sur [a ; b] et si f(a) et f(b) sont de signes opposés, alors l'équation f(x) = 0 admet au moins une solution dans ]a ; b[.",
            "lycee"
          ]
        ]
      },
      {
        "name": "Formules",
        "cards": [
          [
            "Aire d'un triangle",
            "Base × hauteur ÷ 2",
            "college"
          ],
          [
            "Aire d'un rectangle",
            "longueur × largeur",
            "college"
          ],
          [
            "Périmètre d'un rectangle",
            "2 × (longueur + largeur)",
            "college"
          ],
          [
            "Périmètre d'un cercle",
            "2 × π × rayon",
            "college"
          ],
          [
            "Aire d'un disque",
            "π × rayon²",
            "college"
          ],
          [
            "Volume d'un cube",
            "côté³",
            "college"
          ],
          [
            "Volume d'un pavé droit",
            "longueur × largeur × hauteur",
            "college"
          ],
          [
            "Volume d'une pyramide",
            "aire de base × hauteur ÷ 3",
            "college"
          ],
          [
            "Volume d'un cône",
            "π × rayon² × hauteur ÷ 3",
            "college"
          ],
          [
            "Volume d'une sphère",
            "4/3 × π × rayon³",
            "college"
          ],
          [
            "Aire d'un trapèze",
            "(petite base + grande base) × hauteur ÷ 2",
            "college"
          ],
          [
            "Longueur d'un arc de cercle",
            "2 × π × rayon × angle ÷ 360",
            "college"
          ],
          [
            "Identité remarquable (a + b)²",
            "a² + 2ab + b²",
            "college"
          ],
          [
            "Identité remarquable (a − b)²",
            "a² − 2ab + b²",
            "college"
          ],
          [
            "Identité remarquable (a + b)(a − b)",
            "a² − b²",
            "college"
          ],
          [
            "Discriminant du trinôme ax² + bx + c",
            "Δ = b² − 4ac",
            "lycee"
          ],
          [
            "Racines du trinôme ax² + bx + c (si Δ ≥ 0)",
            "x = (−b ± √Δ) ÷ (2a)",
            "lycee"
          ],
          [
            "Fonction affine",
            "f(x) = ax + b",
            "college"
          ],
          [
            "Dérivée de x²",
            "2x",
            "lycee"
          ],
          [
            "Probabilité d'un événement",
            "nombre de cas favorables ÷ nombre de cas possibles",
            "college"
          ]
        ]
      },
      {
        "name": "Définitions",
        "cards": [
          [
            "Nombre premier",
            "Entier positif qui a exactement deux diviseurs : 1 et lui-même.",
            "college"
          ],
          [
            "PGCD",
            "Plus grand commun diviseur de deux nombres.",
            "college"
          ],
          [
            "Fraction irréductible",
            "Fraction qu'on ne peut plus simplifier.",
            "college"
          ],
          [
            "Médiatrice d'un segment",
            "Droite perpendiculaire au segment en son milieu.",
            "college"
          ],
          [
            "Bissectrice d'un angle",
            "Demi-droite qui partage un angle en deux angles égaux.",
            "college"
          ],
          [
            "Nombre rationnel",
            "Nombre qui peut s'écrire sous la forme d'une fraction a/b avec b ≠ 0.",
            "college"
          ],
          [
            "Nombre irrationnel",
            "Nombre qui ne peut pas s'écrire sous la forme d'une fraction.",
            "college"
          ],
          [
            "Fonction affine",
            "Fonction de la forme f(x) = ax + b, représentée par une droite.",
            "college"
          ],
          [
            "Fonction linéaire",
            "Fonction de la forme f(x) = ax, qui passe par l'origine.",
            "college"
          ],
          [
            "Vecteur",
            "Objet mathématique défini par une direction, un sens et une longueur.",
            "lycee"
          ],
          [
            "Vecteurs colinéaires",
            "Vecteurs qui ont la même direction.",
            "lycee"
          ],
          [
            "Suite arithmétique",
            "Suite où l'on passe d'un terme au suivant en ajoutant toujours le même nombre (la raison).",
            "lycee"
          ],
          [
            "Suite géométrique",
            "Suite où l'on passe d'un terme au suivant en multipliant toujours par le même nombre (la raison).",
            "lycee"
          ],
          [
            "Dérivée",
            "Nombre qui mesure la variation d'une fonction en un point ; c'est le coefficient directeur de la tangente.",
            "lycee"
          ],
          [
            "Médiane (statistiques)",
            "Valeur qui sépare la série en deux parties de même effectif.",
            "college"
          ],
          [
            "Étendue",
            "Différence entre la plus grande et la plus petite valeur d'une série.",
            "college"
          ]
        ]
      },
      {
        "name": "6e · Nombres entiers et opérations",
        "cards": [
          [
            "Quelle est la priorité dans 5 + 2 × 3 ?",
            "La multiplication d'abord : 5 + 6 = 11.",
            "college",
            "6e"
          ],
          [
            "Qu'est-ce qu'un nombre premier ?",
            "Un entier positif qui a exactement deux diviseurs : 1 et lui-même.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Les nombres décimaux",
        "cards": [
          [
            "Que fait 4,5 × 10 ?",
            "Cela donne 45 (la virgule se déplace d'un rang vers la droite).",
            "college",
            "6e"
          ],
          [
            "Comment comparer 7,09 et 7,1 ?",
            "7,09 < 7,1 car 7,10 > 7,09.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Les fractions",
        "cards": [
          [
            "Comment additionner 1/2 et 1/3 ?",
            "On met au même dénominateur : 3/6 + 2/6 = 5/6.",
            "college",
            "6e"
          ],
          [
            "Que représente le dénominateur d'une fraction ?",
            "Le nombre de parts égales dans lesquelles on partage le tout.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · La proportionnalité",
        "cards": [
          [
            "Comment calculer 15 % de 80 ?",
            "15/100 × 80 = 0,15 × 80 = 12.",
            "college",
            "6e"
          ],
          [
            "Qu'est-ce que le coefficient de proportionnalité ?",
            "Le nombre par lequel on multiplie une grandeur pour obtenir l'autre.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Géométrie : points, droites et cercles",
        "cards": [
          [
            "Quelle est la différence entre un cercle et un disque ?",
            "Le cercle est le contour ; le disque est la surface intérieure.",
            "college",
            "6e"
          ],
          [
            "Que signifie le symbole ⊥ ?",
            "La perpendicularité : deux droites qui forment un angle droit.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Angles, symétrie et aires",
        "cards": [
          [
            "Quelle est l'aire d'un triangle de base 6 cm et de hauteur 4 cm ?",
            "6 × 4 ÷ 2 = 12 cm².",
            "college",
            "6e"
          ],
          [
            "Quelles grandeurs la symétrie axiale conserve-t-elle ?",
            "Les longueurs, les angles et les aires.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Tableaux, graphiques et statistiques",
        "cards": [
          [
            "Comment calcule-t-on une moyenne ?",
            "On additionne toutes les valeurs puis on divise par leur nombre.",
            "college",
            "6e"
          ],
          [
            "Qu'est-ce qu'un effectif ?",
            "Le nombre de fois qu'une valeur apparaît dans une série statistique.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "5e · Les nombres relatifs",
        "cards": [
          [
            "Que vaut (−4) + 7 ?",
            "3, car on soustrait 4 de 7 et on garde le signe du plus grand.",
            "college",
            "5e"
          ],
          [
            "Quelle est la règle des signes pour la multiplication ?",
            "Le produit de deux nombres de même signe est positif, de signes contraires est négatif.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Opérations sur les fractions",
        "cards": [
          [
            "Comment calcule-t-on (2/3) × (3/4) ?",
            "On multiplie numérateurs et dénominateurs : 6/12 = 1/2.",
            "college",
            "5e"
          ],
          [
            "Quel est l'inverse de 3/5 ?",
            "5/3.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Proportionnalité et pourcentages",
        "cards": [
          [
            "Calculer 15 % de 200.",
            "0,15 × 200 = 30.",
            "college",
            "5e"
          ],
          [
            "Que signifie une échelle de 1/500 ?",
            "1 cm sur le plan représente 500 cm, soit 5 m, en réalité.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Calcul littéral et équations",
        "cards": [
          [
            "Développer 2(x + 3).",
            "2x + 6.",
            "college",
            "5e"
          ],
          [
            "Résoudre 4x − 5 = 11.",
            "4x = 16 donc x = 4.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Triangles et angles",
        "cards": [
          [
            "Que vaut la somme des angles d'un triangle ?",
            "180°.",
            "college",
            "5e"
          ],
          [
            "Quelles sont les propriétés d'un triangle isocèle ?",
            "Deux côtés égaux et deux angles à la base égaux.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Périmètres, aires, volumes et unités",
        "cards": [
          [
            "Combien de litres dans 1 m³ ?",
            "1 000 litres (1 m³ = 1 000 dm³).",
            "college",
            "5e"
          ],
          [
            "Quelle est la formule du volume d'un pavé droit ?",
            "V = longueur × largeur × hauteur.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "4e · Puissances et nombres relatifs",
        "cards": [
          [
            "Que vaut 10⁻³ ?",
            "0,001.",
            "college",
            "4e"
          ],
          [
            "Écrire 0,00045 en notation scientifique.",
            "4,5 × 10⁻⁴.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Calcul littéral et équations",
        "cards": [
          [
            "Développer (x + 3)².",
            "x² + 6x + 9.",
            "college",
            "4e"
          ],
          [
            "Résoudre 2x − 4 = 5x + 8.",
            "−3x = 12 donc x = −4.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Le théorème de Pythagore",
        "cards": [
          [
            "Énoncer le théorème de Pythagore.",
            "Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.",
            "college",
            "4e"
          ],
          [
            "Dans un triangle rectangle avec les côtés de l'angle droit 3 cm et 4 cm, quelle est l'hypoténuse ?",
            "√(3² + 4²) = √25 = 5 cm.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Théorème de Thalès et agrandissement",
        "cards": [
          [
            "Quel rapport lie les longueurs de deux triangles de Thalès ?",
            "Les longueurs sont proportionnelles : AB'/AB = AC'/AC = B'C'/BC.",
            "college",
            "4e"
          ],
          [
            "Si un cube est agrandi de rapport 3, par combien son volume est-il multiplié ?",
            "Par 3³ = 27.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Cosinus et calculs dans le triangle rectangle",
        "cards": [
          [
            "Quelle est la formule du cosinus dans un triangle rectangle ?",
            "cos(angle) = côté adjacent / hypoténuse.",
            "college",
            "4e"
          ],
          [
            "Que vaut cos 60° ?",
            "0,5.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Géométrie dans l'espace et volumes",
        "cards": [
          [
            "Quelle est la formule du volume d'un cône ?",
            "V = (aire de base × hauteur) / 3, soit (πr²h)/3.",
            "college",
            "4e"
          ],
          [
            "Combien de cm³ dans 2 L ?",
            "2 000 cm³ (1 L = 1 000 cm³).",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "3e · Racines carrées et puissances",
        "cards": [
          [
            "Simplifier √18.",
            "√18 = √(9 × 2) = 3√2.",
            "college",
            "3e"
          ],
          [
            "Que vaut √a × √a ?",
            "a (pour a ≥ 0).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Équations, inéquations et calcul littéral",
        "cards": [
          [
            "Factoriser x² − 9.",
            "(x − 3)(x + 3).",
            "college",
            "3e"
          ],
          [
            "Résoudre (x − 2)(x + 5) = 0.",
            "x = 2 ou x = −5.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Pythagore et trigonométrie",
        "cards": [
          [
            "Quelles sont les formules de trigonométrie dans un triangle rectangle ?",
            "cos = adjacent/hypoténuse ; sin = opposé/hypoténuse ; tan = opposé/adjacent.",
            "college",
            "3e"
          ],
          [
            "Dans un triangle rectangle, si opp = 3 et adj = 4, que vaut tan ?",
            "tan = 3/4 = 0,75.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Thalès et homothétie",
        "cards": [
          [
            "Quelles égalités donne le théorème de Thalès ?",
            "AB'/AB = AC'/AC = B'C'/BC.",
            "college",
            "3e"
          ],
          [
            "Par combien les aires sont-elles multipliées par une homothétie de rapport 3 ?",
            "Par 3² = 9.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Fonctions linéaires et affines",
        "cards": [
          [
            "Quelle est la forme d'une fonction affine ?",
            "f(x) = ax + b.",
            "college",
            "3e"
          ],
          [
            "Que représente b dans f(x) = ax + b ?",
            "L'ordonnée à l'origine (la droite coupe l'axe des ordonnées en (0 ; b)).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Statistiques et probabilités",
        "cards": [
          [
            "Comment calcule-t-on une moyenne pondérée ?",
            "On fait la somme des produits (valeur × effectif) puis on divise par l'effectif total.",
            "college",
            "3e"
          ],
          [
            "Que vaut P(événement contraire) si P(A) = 0,3 ?",
            "1 − 0,3 = 0,7.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "2nde · Ensembles de nombres et intervalles",
        "cards": [
          [
            "Que signifie l'intervalle [2 ; 5[ ?",
            "L'ensemble des réels x tels que 2 ≤ x < 5.",
            "lycee",
            "2nde"
          ],
          [
            "Quelle est la distance entre 3 et 7 ?",
            "|7 − 3| = 4.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Calcul littéral, équations et inéquations",
        "cards": [
          [
            "Développer (2x − 3)².",
            "4x² − 12x + 9.",
            "lycee",
            "2nde"
          ],
          [
            "Résoudre x² − 16 = 0.",
            "(x − 4)(x + 4) = 0 donc x = 4 ou x = −4.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Fonctions : généralités et variations",
        "cards": [
          [
            "Qu'est-ce que l'image de x par f ?",
            "C'est f(x).",
            "lycee",
            "2nde"
          ],
          [
            "Comment lit-on graphiquement un antécédent de y ?",
            "On cherche les abscisses des points de la courbe d'ordonnée y.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Fonctions affines et équations de droites",
        "cards": [
          [
            "Que représente le coefficient directeur a dans f(x) = ax + b ?",
            "Il indique la pente de la droite et le sens de variation de la fonction.",
            "lycee",
            "2nde"
          ],
          [
            "Calculer le coefficient directeur de la droite passant par (1 ; 2) et (3 ; 8).",
            "a = (8 − 2)/(3 − 1) = 6/2 = 3.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Statistiques et probabilités",
        "cards": [
          [
            "Que mesure l'écart interquartile ?",
            "La dispersion des données : Q3 − Q1.",
            "lycee",
            "2nde"
          ],
          [
            "Que vaut P(A ∪ B) si A et B sont incompatibles ?",
            "P(A) + P(B).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Vecteurs et géométrie repérée",
        "cards": [
          [
            "Que signifie que deux vecteurs sont colinéaires ?",
            "Qu'ils ont la même direction (l'un est un multiple de l'autre).",
            "lycee",
            "2nde"
          ],
          [
            "Calculer les coordonnées du milieu de A(2 ; 4) et B(6 ; 8).",
            "(4 ; 6).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "1re · Second degré : polynômes et équations",
        "cards": [
          [
            "Quelle est la formule du discriminant ?",
            "Δ = b² − 4ac.",
            "lycee",
            "1re"
          ],
          [
            "Résoudre x² − 5x + 6 = 0.",
            "Δ = 1, racines x = 2 et x = 3.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Suites numériques",
        "cards": [
          [
            "Donner le terme général d'une suite arithmétique.",
            "uₙ = u₀ + n × r.",
            "lycee",
            "1re"
          ],
          [
            "Une suite géométrique a u₀ = 2 et q = 3. Que vaut u₂ ?",
            "u₂ = 2 × 3² = 18.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Dérivation et applications",
        "cards": [
          [
            "Quelle est l'équation de la tangente à la courbe de f en a ?",
            "y = f'(a)(x − a) + f(a).",
            "lycee",
            "1re"
          ],
          [
            "Dériver f(x) = x² + 3x.",
            "f'(x) = 2x + 3.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Fonction exponentielle",
        "cards": [
          [
            "Qu'est-ce qui caractérise la fonction exponentielle par sa dérivée ?",
            "C'est la fonction telle que f' = f et f(0) = 1.",
            "lycee",
            "1re"
          ],
          [
            "Simplifier e^(a+b) / eᵃ.",
            "e^b.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Trigonométrie et produit scalaire",
        "cards": [
          [
            "Quelle est la formule du produit scalaire avec les coordonnées ?",
            "u · v = xx' + yy'.",
            "lycee",
            "1re"
          ],
          [
            "Que vaut sin²x + cos²x ?",
            "1.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Probabilités et statistiques",
        "cards": [
          [
            "Que signifie P(A | B) ?",
            "La probabilité que A se réalise sachant que B s'est réalisé.",
            "lycee",
            "1re"
          ],
          [
            "Deux événements A et B sont indépendants si...",
            "P(A ∩ B) = P(A) × P(B).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "Terminale · Limites et continuité",
        "cards": [
          [
            "Énoncer le théorème des valeurs intermédiaires.",
            "Si f est continue sur [a;b] et k entre f(a) et f(b), alors il existe au moins un c tel que f(c) = k.",
            "lycee",
            "Terminale"
          ],
          [
            "Qu'est-ce qu'une asymptote verticale en a ?",
            "Une droite x = a telle que la limite de f(x) tend vers ±∞ quand x tend vers a.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Dérivation, convexité et optimisation",
        "cards": [
          [
            "Comment la dérivée seconde f'' renseigne-t-elle sur la convexité ?",
            "Si f'' ≥ 0, f est convexe ; si f'' ≤ 0, f est concave.",
            "lycee",
            "Terminale"
          ],
          [
            "Qu'est-ce qu'un point d'inflexion ?",
            "Un point où la convexité de la courbe change (f'' s'annule en changeant de signe).",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Logarithme et exponentielle",
        "cards": [
          [
            "Simplifier ln(ab).",
            "ln(ab) = ln a + ln b.",
            "lycee",
            "Terminale"
          ],
          [
            "Quelle est la limite de ln(x)/x quand x tend vers +∞ ?",
            "0.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Primitives et intégrales",
        "cards": [
          [
            "Comment calcule-t-on ∫ab f(x) dx à partir d'une primitive F ?",
            "F(b) − F(a).",
            "lycee",
            "Terminale"
          ],
          [
            "Que représente l'intégrale d'une fonction positive sur [a;b] ?",
            "L'aire sous la courbe entre a et b.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Probabilités, échantillonnage et statistiques",
        "cards": [
          [
            "Quelles sont l'espérance et la variance d'une loi binomiale B(n ; p) ?",
            "E(X) = np et V(X) = np(1−p).",
            "lycee",
            "Terminale"
          ],
          [
            "Que représente l'espérance d'une variable aléatoire ?",
            "La valeur moyenne attendue de X.",
            "lycee",
            "Terminale"
          ]
        ]
      }
    ]
  },
  {
    "name": "Français",
    "subject": "Français",
    "subdecks": [
      {
        "name": "Figures de style",
        "cards": [
          [
            "Comparaison",
            "Figure de style qui rapproche deux éléments avec un outil de comparaison (comme, tel que...).",
            "college"
          ],
          [
            "Métaphore",
            "Figure de style qui rapproche deux éléments sans outil de comparaison.",
            "college"
          ],
          [
            "Personnification",
            "Figure de style qui attribue des traits humains à une chose ou à un animal.",
            "college"
          ],
          [
            "Hyperbole",
            "Figure de style qui exagère fortement.",
            "college"
          ],
          [
            "Allitération",
            "Répétition d'un même son consonantique.",
            "college"
          ],
          [
            "Assonance",
            "Répétition d'un même son vocalique.",
            "college"
          ],
          [
            "Litote",
            "Figure de style qui dit moins pour faire entendre plus (ex. : « Va, je ne te hais point »).",
            "lycee"
          ],
          [
            "Oxymore",
            "Figure de style qui rapproche deux mots de sens contraire (ex. : « une obscure clarté »).",
            "lycee"
          ],
          [
            "Antithèse",
            "Figure de style qui oppose deux idées ou deux mots dans une même phrase.",
            "lycee"
          ],
          [
            "Euphémisme",
            "Figure de style qui atténue une idée désagréable ou choquante.",
            "lycee"
          ]
        ]
      },
      {
        "name": "Grammaire",
        "cards": [
          [
            "COD",
            "Complément d'objet direct : répond à qui ? quoi ? sans préposition.",
            "college"
          ],
          [
            "COI",
            "Complément d'objet indirect : répond à à qui ? de qui ? à quoi ? de quoi ?",
            "college"
          ],
          [
            "Proposition subordonnée relative",
            "Introduite par un pronom relatif (qui, que, dont, où...), elle complète un nom.",
            "college"
          ],
          [
            "Proposition subordonnée complétive",
            "Introduite par « que », elle complète un verbe (ex. : Je pense que tu réussiras).",
            "lycee"
          ],
          [
            "Proposition subordonnée circonstancielle",
            "Elle exprime une circonstance : temps, cause, conséquence, but, condition, concession...",
            "lycee"
          ],
          [
            "Attribut du sujet",
            "Mot ou groupe de mots relié au sujet par un verbe d'état (être, sembler, devenir...).",
            "college"
          ],
          [
            "Complément du nom",
            "Mot ou groupe de mots qui complète un nom, souvent introduit par une préposition.",
            "college"
          ],
          [
            "Voix passive",
            "Le sujet subit l'action exprimée par le verbe (ex. : Le gâteau est mangé par Léa).",
            "college"
          ],
          [
            "Phrase simple / phrase complexe",
            "Simple : un seul verbe conjugué. Complexe : plusieurs verbes conjugués.",
            "college"
          ],
          [
            "Discours direct / indirect",
            "Direct : paroles rapportées telles quelles entre guillemets. Indirect : paroles reformulées après un verbe de parole.",
            "college"
          ]
        ]
      },
      {
        "name": "Conjugaison",
        "cards": [
          [
            "Passé simple de « être »",
            "Je fus, tu fus, il fut, nous fûmes, vous fûtes, ils furent.",
            "college"
          ],
          [
            "Subjonctif présent de « faire »",
            "Que je fasse, que tu fasses, qu'il fasse, que nous fassions, que vous fassiez, qu'ils fassent.",
            "lycee"
          ],
          [
            "Plus-que-parfait de « aller »",
            "J'étais allé(e), tu étais allé(e), il était allé, nous étions allés...",
            "lycee"
          ],
          [
            "Futur antérieur de « finir »",
            "J'aurai fini, tu auras fini, il aura fini, nous aurons fini...",
            "lycee"
          ],
          [
            "Impératif présent de « prendre »",
            "Prends, prenons, prenez.",
            "college"
          ],
          [
            "Participe présent de « faire »",
            "Faisant.",
            "lycee"
          ],
          [
            "Conditionnel présent de « pouvoir »",
            "Je pourrais, tu pourrais, il pourrait, nous pourrions, vous pourriez, ils pourraient.",
            "lycee"
          ],
          [
            "Valeurs du présent",
            "Présent d'énonciation, de narration, de vérité générale, d'habitude.",
            "college"
          ],
          [
            "Quand utilise-t-on l'imparfait ?",
            "Pour décrire, exprimer une habitude ou une action en cours dans le passé.",
            "college"
          ],
          [
            "Quand utilise-t-on le passé simple ?",
            "Pour une action ponctuelle et achevée dans un récit au passé.",
            "college"
          ]
        ]
      },
      {
        "name": "Genres littéraires",
        "cards": [
          [
            "Roman",
            "Récit de fiction en prose, généralement long, avec des personnages et une intrigue.",
            "college"
          ],
          [
            "Nouvelle",
            "Récit court, souvent centré sur une chute ou un retournement final.",
            "college"
          ],
          [
            "Fable",
            "Court récit souvent en vers, qui se termine par une morale.",
            "college"
          ],
          [
            "Poésie lyrique",
            "Poésie qui exprime les sentiments personnels du poète.",
            "college"
          ],
          [
            "Théâtre",
            "Genre littéraire destiné à être joué ; comprend la comédie et la tragédie.",
            "college"
          ],
          [
            "Autobiographie",
            "Récit où l'auteur raconte sa propre vie.",
            "college"
          ],
          [
            "Essai",
            "Œuvre en prose qui expose et défend une opinion argumentée.",
            "lycee"
          ],
          [
            "Argumentation",
            "Texte qui cherche à convaincre ou à persuader le lecteur.",
            "lycee"
          ]
        ]
      },
      {
        "name": "6e · Le conte et le schéma narratif",
        "cards": [
          [
            "Quelles sont les 5 étapes du schéma narratif ?",
            "Situation initiale, élément perturbateur, péripéties, dénouement, situation finale.",
            "college",
            "6e"
          ],
          [
            "Quels temps dominent dans un récit au passé ?",
            "L'imparfait pour le décor et les descriptions, le passé simple pour les actions.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · La fable et la morale",
        "cards": [
          [
            "Qu'est-ce qu'une fable ?",
            "Un court récit souvent en vers qui se termine par une morale.",
            "college",
            "6e"
          ],
          [
            "Qu'est-ce qu'une morale implicite ?",
            "Une morale que le lecteur doit déduire lui-même du récit.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Les classes grammaticales",
        "cards": [
          [
            "Cite trois classes de mots variables.",
            "Nom, déterminant, adjectif, pronom ou verbe.",
            "college",
            "6e"
          ],
          [
            "Quelle est la classe grammaticale du mot « rapidement » ?",
            "C'est un adverbe (mot invariable).",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Les fonctions grammaticales",
        "cards": [
          [
            "Comment reconnaître le COD ?",
            "Il répond à « qui ? » ou « quoi ? » sans préposition et complète directement le verbe.",
            "college",
            "6e"
          ],
          [
            "Qu'est-ce qu'un attribut du sujet ?",
            "Un mot ou groupe de mots relié au sujet par un verbe d'état.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Présent, imparfait et passé simple",
        "cards": [
          [
            "Quelles sont les terminaisons du passé simple pour un verbe en -er ?",
            "-ai, -as, -a, -âmes, -âtes, -èrent.",
            "college",
            "6e"
          ],
          [
            "Quelle est la valeur principale de l'imparfait dans un récit ?",
            "Il décrit le décor, les personnages ou une action d'arrière-plan.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Les figures de style de base",
        "cards": [
          [
            "Quelle est la différence entre comparaison et métaphore ?",
            "La comparaison utilise un outil de comparaison, la métaphore non.",
            "college",
            "6e"
          ],
          [
            "« Le soleil sourit » est quelle figure de style ?",
            "Une personnification.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "5e · Le récit d'aventure",
        "cards": [
          [
            "Quelle est la différence entre narrateur interne et narrateur externe ?",
            "Le narrateur interne participe à l'histoire (je), le narrateur externe observe de l'extérieur (il).",
            "college",
            "5e"
          ],
          [
            "Quels temps sont utilisés dans un récit d'aventure au passé ?",
            "L'imparfait pour le décor et le passé simple pour les actions.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · La description et le portrait",
        "cards": [
          [
            "Cite trois expansions du nom.",
            "L'adjectif qualificatif, le complément du nom et la proposition relative.",
            "college",
            "5e"
          ],
          [
            "Quelle est la différence entre portrait physique et portrait moral ?",
            "Le portrait physique décrit l'apparence, le portrait moral décrit le caractère.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Le théâtre : comédie et dialogue",
        "cards": [
          [
            "Qu'est-ce qu'une didascalie ?",
            "Une indication scénique dans le texte de théâtre (gestes, ton, décor, déplacements).",
            "college",
            "5e"
          ],
          [
            "Cite deux procédés comiques au théâtre.",
            "Le quiproquo et le comique de gestes (ou jeux de mots, exaggeration).",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Le Moyen Âge : chevalerie et merveilleux",
        "cards": [
          [
            "Qu'est-ce qu'une chanson de geste ?",
            "Un long poème épique du Moyen Âge qui raconte les exploits de chevaliers.",
            "college",
            "5e"
          ],
          [
            "Qu'est-ce que le merveilleux médiéval ?",
            "La présence d'éléments surnaturels (fées, magie, dragons) dans un récit.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Futur simple et conditionnel présent",
        "cards": [
          [
            "Comment forme-t-on le futur simple ?",
            "Infinitif + terminaisons -ai, -as, -a, -ons, -ez, -ont.",
            "college",
            "5e"
          ],
          [
            "Quelle est la valeur du conditionnel dans « Je voudrais un verre d'eau » ?",
            "La politesse.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Polysémie, homonymes et niveaux de langue",
        "cards": [
          [
            "Qu'est-ce qu'un mot polysémique ?",
            "Un mot qui a plusieurs sens.",
            "college",
            "5e"
          ],
          [
            "Que sont des homophones ?",
            "Des mots qui se prononcent de la même façon mais s'écrivent différemment.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "4e · Le récit fantastique",
        "cards": [
          [
            "Quel est le principe du récit fantastique ?",
            "L'hésitation entre une explication rationnelle et une explication surnaturelle dans un cadre réaliste.",
            "college",
            "4e"
          ],
          [
            "Cite deux procédés qui créent le doute fantastique.",
            "Les modalisations (« semblait », « peut-être ») et le champ lexical de la peur.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Écrits autobiographiques et lettres",
        "cards": [
          [
            "Qu'est-ce que le pacte autobiographique ?",
            "L'engagement de l'auteur à raconter sa propre vie avec une identité entre auteur, narrateur et personnage.",
            "college",
            "4e"
          ],
          [
            "Quels éléments composent une lettre ?",
            "Lieu et date, formule d'appel, corps du texte, formule de politesse et signature.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Le théâtre classique : tragédie et comédie",
        "cards": [
          [
            "Quelles sont les trois règles du théâtre classique ?",
            "Unité de temps, unité de lieu et unité d'action.",
            "college",
            "4e"
          ],
          [
            "Qu'est-ce que la bienséance au théâtre classique ?",
            "L'interdiction de montrer sur scène ce qui choquerait le public (violence, mort...).",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · La presse et l'information",
        "cards": [
          [
            "Quelles questions doit traiter un article d'information ?",
            "Qui ? quoi ? où ? quand ? pourquoi ? comment ?",
            "college",
            "4e"
          ],
          [
            "Quelle est la différence entre un fait et une opinion ?",
            "Le fait est vérifiable ; l'opinion exprime un jugement personnel.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Discours direct, indirect et connecteurs",
        "cards": [
          [
            "Comment transforme-t-on « Il dit : “J'ai faim” » en discours indirect ?",
            "Il dit qu'il a faim.",
            "college",
            "4e"
          ],
          [
            "Quel connecteur exprime la conséquence ?",
            "Donc, ainsi, par conséquent, c'est pourquoi.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · La poésie lyrique et les formes fixes",
        "cards": [
          [
            "Combien de syllabes compte un alexandrin ?",
            "12 syllabes.",
            "college",
            "4e"
          ],
          [
            "Quelle est la structure d'un sonnet ?",
            "14 vers : deux quatrains et deux tercets.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "3e · Le récit autobiographique",
        "cards": [
          [
            "Qu'est-ce que le pacte autobiographique ?",
            "Le contrat implicite par lequel l'auteur s'engage à raconter sa propre vie, avec identité entre auteur, narrateur et personnage.",
            "college",
            "3e"
          ],
          [
            "Que signifie la double énonciation dans une autobiographie ?",
            "Le narrateur adulte raconte le « je » de son passé tout en le commentant au présent.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · La poésie engagée",
        "cards": [
          [
            "Qu'est-ce qu'une poésie engagée ?",
            "Un poème qui met l'art au service d'une cause politique, sociale ou humanitaire.",
            "college",
            "3e"
          ],
          [
            "Cite deux poètes engagés du XXe siècle.",
            "Paul Éluard et Louis Aragon (ou Aimé Césaire, Léopold Sédar Senghor).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Théâtre : comédie sociale et tragédie moderne",
        "cards": [
          [
            "Qu'est-ce qu'un aparté au théâtre ?",
            "Une réplique dite par un personnage à part, que les autres personnages sont censés ne pas entendre.",
            "college",
            "3e"
          ],
          [
            "Quelle est la particularité de la tragédie moderne ?",
            "Elle garde le tragique et la fatalité mais avec des personnages et des sujets contemporains, sans les règles classiques.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Nouvelle réaliste et récit policier",
        "cards": [
          [
            "Qu'est-ce qu'une chute dans une nouvelle ?",
            "Un dénouement inattendu qui modifie la compréhension du récit.",
            "college",
            "3e"
          ],
          [
            "Cite trois éléments du récit policier.",
            "Un crime, des indices et un enquêteur (ou des suspects, un mobile).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Argumenter : thèse, arguments et exemples",
        "cards": [
          [
            "Quelle est la différence entre convaincre et persuader ?",
            "Convaincre s'adresse à la raison, persuader s'adresse aux émotions.",
            "college",
            "3e"
          ],
          [
            "Cite deux types d'arguments.",
            "L'argument logique et l'argument d'autorité (ou l'exemple, les conséquences).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Temps du récit et subjonctif",
        "cards": [
          [
            "Quel temps exprime une action antérieure à une autre action passée ?",
            "Le plus-que-parfait.",
            "college",
            "3e"
          ],
          [
            "Conjuguer « faire » au subjonctif présent (que je...).",
            "Que je fasse.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "2nde · Le roman et la nouvelle au XIXe siècle",
        "cards": [
          [
            "Qu'est-ce que le naturalisme ?",
            "Un courant littéraire qui montre l'influence du milieu et de l'hérédité sur les personnages.",
            "lycee",
            "2nde"
          ],
          [
            "Cite deux auteurs réalistes du XIXe siècle.",
            "Balzac et Flaubert (ou Maupassant, Zola).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · La poésie moderne du XIXe au XXIe siècle",
        "cards": [
          [
            "Qui a écrit Les Fleurs du mal ?",
            "Charles Baudelaire.",
            "lycee",
            "2nde"
          ],
          [
            "Qu'est-ce qu'un calligramme ?",
            "Un poème dont la disposition des mots forme un dessin.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Le théâtre du XVIIe au XXIe siècle",
        "cards": [
          [
            "Quelles sont les règles du théâtre classique ?",
            "Unité de temps, de lieu et d'action, vraisemblance et bienséance.",
            "lycee",
            "2nde"
          ],
          [
            "Qu'est-ce que le théâtre de l'absurde ?",
            "Un courant du XXe siècle qui met en scène l'absurdité de la condition humaine (Beckett, Ionesco).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · La littérature d'idées",
        "cards": [
          [
            "Qu'est-ce qu'un conte philosophique ?",
            "Un récit fictif qui sert à critiquer la société et à faire réfléchir le lecteur.",
            "lycee",
            "2nde"
          ],
          [
            "Cite deux auteurs de la littérature d'idées.",
            "Voltaire et La Fontaine (ou Montaigne, Rousseau).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Autobiographie et écriture de soi",
        "cards": [
          [
            "Qu'est-ce qu'un pacte autobiographique ?",
            "L'engagement de l'auteur à raconter sa propre vie avec identité entre auteur, narrateur et personnage.",
            "lycee",
            "2nde"
          ],
          [
            "Quelle est la différence entre autobiographie et mémoires ?",
            "L'autobiographie raconte la vie personnelle, les mémoires racontent surtout les événements historiques vécus.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · La phrase complexe et les subordonnées",
        "cards": [
          [
            "Quelle est la différence entre phrase simple et phrase complexe ?",
            "La phrase simple a un seul verbe conjugué, la phrase complexe plusieurs.",
            "lycee",
            "2nde"
          ],
          [
            "Qu'est-ce qu'une proposition subordonnée relative ?",
            "Une proposition introduite par un pronom relatif qui complète un nom.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "1re · La poésie du Moyen Âge au XVIIIe siècle",
        "cards": [
          [
            "Quels sont les grands courants poétiques du XVIe au XVIIe siècle ?",
            "La Pléiade à la Renaissance, puis le baroque et le classicisme.",
            "lycee",
            "1re"
          ],
          [
            "Cite un poète de la Pléiade.",
            "Ronsard ou Du Bellay.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · La littérature d'idées du XVIe au XVIIIe siècle",
        "cards": [
          [
            "Quel est le projet de l'Encyclopédie ?",
            "Rassembler et diffuser les savoirs de l'époque pour éclairer l'opinion (Diderot et d'Alembert).",
            "lycee",
            "1re"
          ],
          [
            "Cite deux auteurs des Lumières.",
            "Voltaire et Rousseau (ou Montesquieu, Diderot).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Le roman du Moyen Âge au XXIe siècle",
        "cards": [
          [
            "Qu'est-ce qu'un anti-héros ?",
            "Un personnage principal sans qualités héroïques, souvent ordinaire ou médiocre.",
            "lycee",
            "1re"
          ],
          [
            "Cite deux grands romanciers réalistes du XIXe siècle.",
            "Balzac et Flaubert (ou Zola, Maupassant).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Le théâtre du XVIIe au XXIe siècle",
        "cards": [
          [
            "Qu'est-ce que la catharsis dans la tragédie ?",
            "La purgation des passions du spectateur par la pitié et la terreur suscitées par la tragédie.",
            "lycee",
            "1re"
          ],
          [
            "Cite une règle du théâtre classique.",
            "L'unité de temps, de lieu ou d'action (ou la vraisemblance, la bienséance).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Méthode du commentaire de texte",
        "cards": [
          [
            "Que doit contenir l'introduction d'un commentaire ?",
            "Présentation du texte, situation du passage, problématique et annonce du plan.",
            "lycee",
            "1re"
          ],
          [
            "Pourquoi faut-il analyser les citations ?",
            "Pour montrer leur effet de sens et éviter la paraphrase.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Méthode de la dissertation littéraire",
        "cards": [
          [
            "Quelles sont les étapes de la dissertation ?",
            "Analyser le sujet, problématiser, construire un plan, rédiger introduction, développement et conclusion.",
            "lycee",
            "1re"
          ],
          [
            "Quelle est la différence entre plan dialectique et plan thématique ?",
            "Le dialectique oppose thèse, antithèse et synthèse ; le thématique traite plusieurs aspects du sujet.",
            "lycee",
            "1re"
          ]
        ]
      }
    ]
  },
  {
    "name": "Histoire-Géographie",
    "subject": "Histoire-Géographie",
    "subdecks": [
      {
        "name": "Histoire",
        "cards": [
          [
            "1492",
            "Christophe Colomb atteint l'Amérique.",
            "college"
          ],
          [
            "1515",
            "Bataille de Marignan.",
            "college"
          ],
          [
            "1789",
            "Début de la Révolution française (prise de la Bastille le 14 juillet).",
            "college"
          ],
          [
            "1914-1918",
            "Première Guerre mondiale.",
            "college"
          ],
          [
            "1939-1945",
            "Seconde Guerre mondiale.",
            "college"
          ],
          [
            "18 juin 1940",
            "Appel du général de Gaulle depuis Londres.",
            "college"
          ],
          [
            "1962",
            "Fin de la guerre d'Algérie (accords d'Évian).",
            "college"
          ],
          [
            "1989",
            "Chute du mur de Berlin.",
            "college"
          ],
          [
            "Traité de Versailles",
            "Signé en 1919, il met fin à la Première Guerre mondiale.",
            "college"
          ],
          [
            "Mai 68",
            "Mouvement de protestation sociale et étudiant en France.",
            "college"
          ],
          [
            "Révolution néolithique",
            "Passage de la chasse et de la cueillette à l'agriculture et à l'élevage, et sédentarisation.",
            "college"
          ],
          [
            "Empire romain au IIe siècle",
            "Il entoure la mer Méditerranée et s'étend de la Bretagne à l'Égypte.",
            "college"
          ],
          [
            "Humanisme (XVIe siècle)",
            "Mouvement qui place l'homme au centre des préoccupations et renoue avec l'Antiquité.",
            "college"
          ],
          [
            "Lumières (XVIIIe siècle)",
            "Mouvement de pensée qui défend la raison, la liberté et l'égalité.",
            "college"
          ],
          [
            "Révolution industrielle",
            "Transformation économique et sociale liée à la machine à vapeur et aux usines (XIXe siècle).",
            "college"
          ],
          [
            "Guerre froide",
            "Affrontement indirect entre les États-Unis et l'URSS de 1947 à 1991.",
            "lycee"
          ],
          [
            "Décolonisation",
            "Processus par lequel les colonies accèdent à l'indépendance après 1945.",
            "lycee"
          ],
          [
            "Construction européenne",
            "Traité de Rome en 1957 (CEE) puis traité de Maastricht en 1992 (Union européenne).",
            "lycee"
          ]
        ]
      },
      {
        "name": "Géographie",
        "cards": [
          [
            "Développement durable",
            "Développement qui répond aux besoins du présent sans compromettre ceux des générations futures.",
            "college"
          ],
          [
            "Mondialisation",
            "Mise en relation croissante des territoires et des économies à l'échelle mondiale.",
            "lycee"
          ],
          [
            "Métropole",
            "Grande ville qui concentre des activités et des fonctions de commandement.",
            "college"
          ],
          [
            "Espace Schengen",
            "Espace où la libre circulation des personnes est assurée entre les pays membres.",
            "lycee"
          ],
          [
            "Transition démographique",
            "Passage d'une population à forte natalité et forte mortalité à une population à faible natalité et faible mortalité.",
            "lycee"
          ],
          [
            "Étalement urbain",
            "Extension des villes vers les périphéries, souvent au détriment des espaces ruraux.",
            "college"
          ],
          [
            "Croissance démographique",
            "Augmentation de la population d'un territoire.",
            "college"
          ],
          [
            "Ressources renouvelables",
            "Ressources qui se reconstituent naturellement (soleil, vent, eau...).",
            "college"
          ],
          [
            "Littoralisation",
            "Concentration croissante des populations et des activités sur les littoraux.",
            "lycee"
          ],
          [
            "Changement climatique",
            "Modification durable du climat, notamment liée aux émissions de gaz à effet de serre.",
            "college"
          ],
          [
            "Espace productif",
            "Territoire où se concentrent les activités de production de biens et de services.",
            "college"
          ],
          [
            "Désertification",
            "Dégradation des terres dans les zones arides ou semi-arides.",
            "college"
          ]
        ]
      },
      {
        "name": "EMC",
        "cards": [
          [
            "Valeurs de la République",
            "Liberté, égalité, fraternité, laïcité, solidarité.",
            "college"
          ],
          [
            "Laïcité",
            "Principe de séparation des Églises et de l'État, garantissant la liberté de conscience.",
            "college"
          ],
          [
            "Citoyenneté",
            "Statut qui donne des droits et des devoirs et permet de participer à la vie de la cité.",
            "college"
          ],
          [
            "Démocratie",
            "Régime où le pouvoir appartient au peuple, qui l'exerce par le vote.",
            "lycee"
          ],
          [
            "Constitution",
            "Texte fondamental qui organise les institutions et fixe les droits et libertés.",
            "lycee"
          ],
          [
            "Suffrage universel",
            "Droit de vote accordé à tous les citoyens majeurs, sans condition de revenu ou de sexe.",
            "college"
          ],
          [
            "État de droit",
            "État où la puissance publique est soumise au droit.",
            "lycee"
          ],
          [
            "Déclaration des droits de l'homme et du citoyen",
            "Texte de 1789 qui affirme les droits naturels de l'homme : liberté, égalité, propriété, sûreté, résistance à l'oppression.",
            "college"
          ],
          [
            "Solidarité",
            "Entraide entre les membres d'une société, notamment par la protection sociale.",
            "college"
          ],
          [
            "Liberté d'expression",
            "Droit d'exprimer ses opinions, dans les limites fixées par la loi.",
            "lycee"
          ]
        ]
      },
      {
        "name": "6e · La Préhistoire et la révolution néolithique",
        "cards": [
          [
            "Quels changements caractérisent la révolution néolithique ?",
            "Sédentarisation, agriculture, élevage, villages, poterie et pierre polie.",
            "college",
            "6e"
          ],
          [
            "Pourquoi l'invention de l'écriture marque-t-elle la fin de la Préhistoire ?",
            "Parce qu'elle permet de conserver des traces et marque le début de l'Histoire.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · L'Orient ancien : Mésopotamie et Égypte",
        "cards": [
          [
            "Où et quand l'écriture est-elle née ?",
            "En Mésopotamie, vers 3300 av. J.-C. (écriture cunéiforme).",
            "college",
            "6e"
          ],
          [
            "Quel est le rôle du pharaon en Égypte antique ?",
            "C'est un roi divin qui gouverne le pays et assure l'ordre.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · La Grèce antique : cités et démocratie",
        "cards": [
          [
            "Qui sont les citoyens à Athènes au Ve siècle av. J.-C. ?",
            "Les hommes libres, nés de parents athéniens, majeurs et ayant fait leur service militaire.",
            "college",
            "6e"
          ],
          [
            "Quelle est la différence entre démocratie directe et représentative ?",
            "Directe : le peuple vote lui-même les lois ; représentative : il élit des représentants.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Rome : de la République à l'Empire",
        "cards": [
          [
            "En quelle année Auguste devient-il empereur ?",
            "En 27 av. J.-C.",
            "college",
            "6e"
          ],
          [
            "Qu'est-ce que la romanisation ?",
            "La diffusion de la culture romaine (langue, droit, monuments, mode de vie) dans les territoires conquis.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Se repérer sur la Terre",
        "cards": [
          [
            "Qu'est-ce que la latitude ?",
            "La position d'un lieu par rapport à l'équateur (nord ou sud).",
            "college",
            "6e"
          ],
          [
            "Quel méridien sert de référence pour la longitude ?",
            "Le méridien de Greenwich (0°).",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Les climats et les paysages",
        "cards": [
          [
            "Quels facteurs influencent le climat d'un lieu ?",
            "La latitude, l'altitude, la distance à la mer, les courants marins et les vents.",
            "college",
            "6e"
          ],
          [
            "Quels sont les grands types de climats tempérés ?",
            "Océanique, continental et méditerranéen.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Habiter la ville et les campagnes",
        "cards": [
          [
            "Qu'est-ce que la périurbanisation ?",
            "L'extension des villes et de l'habitat vers les campagnes autour des villes.",
            "college",
            "6e"
          ],
          [
            "Quels espaces trouve-t-on dans une ville ?",
            "Centre-ville, quartiers résidentiels, zones industrielles/commerciales, banlieues.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "5e · Byzance et l'empire carolingien",
        "cards": [
          [
            "En quelle année Charlemagne est-il couronné empereur ?",
            "En 800.",
            "college",
            "5e"
          ],
          [
            "Quelle est la capitale de l'Empire byzantin ?",
            "Constantinople.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · L'Islam médiéval : naissance et expansion",
        "cards": [
          [
            "Que marque l'Hégire en 622 ?",
            "Le départ de Mahomet de La Mecque vers Médine, début du calendrier musulman.",
            "college",
            "5e"
          ],
          [
            "Cite deux grandes villes du monde musulman médiéval.",
            "Bagdad et Cordoue.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · La société féodale et l'Église",
        "cards": [
          [
            "Qu'est-ce que l'hommage ?",
            "La cérémonie par laquelle un vassal promet fidélité à son seigneur en échange d'un fief.",
            "college",
            "5e"
          ],
          [
            "Quels sont les trois ordres de la société médiévale ?",
            "Ceux qui prient, ceux qui combattent et ceux qui travaillent.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Villes et commerce au Moyen Âge",
        "cards": [
          [
            "Qu'est-ce qu'une charte de franchises ?",
            "Un document accordant des libertés et des droits aux habitants d'une ville.",
            "college",
            "5e"
          ],
          [
            "Pourquoi les villes se développent-elles au Moyen Âge ?",
            "Grâce aux progrès de l'agriculture, au commerce et à l'artisanat.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Le changement global et ses effets",
        "cards": [
          [
            "Qu'est-ce que le changement global ?",
            "L'ensemble des modifications de l'environnement à l'échelle planétaire liées aux activités humaines.",
            "college",
            "5e"
          ],
          [
            "Quelle est la différence entre atténuation et adaptation ?",
            "Atténuer : réduire les causes ; s'adapter : limiter les conséquences.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Les ressources en eau et en énergie",
        "cards": [
          [
            "Qu'est-ce que le stress hydrique ?",
            "Une situation où la demande en eau dépasse les ressources disponibles ou leur qualité se dégrade.",
            "college",
            "5e"
          ],
          [
            "Cite deux avantages des énergies renouvelables.",
            "Elles sont inépuisables et émettent peu de gaz à effet de serre.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Croissance démographique et inégalités",
        "cards": [
          [
            "Qu'est-ce que la transition démographique ?",
            "Le passage d'une population à forte natalité et mortalité à une population à faible natalité et mortalité.",
            "college",
            "5e"
          ],
          [
            "Que mesure l'IDH ?",
            "L'indice de développement humain : espérance de vie, éducation et revenu par habitant.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "4e · L'Europe des Lumières et la révolution américaine",
        "cards": [
          [
            "Cite trois philosophes des Lumières et une idée défendue.",
            "Voltaire (tolérance), Montesquieu (séparation des pouvoirs), Rousseau (souveraineté du peuple).",
            "college",
            "4e"
          ],
          [
            "Quand les États-Unis déclarent-ils leur indépendance ?",
            "Le 4 juillet 1776.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · La Révolution française et Napoléon",
        "cards": [
          [
            "Quel événement du 14 juillet 1789 marque le début de la Révolution ?",
            "La prise de la Bastille.",
            "college",
            "4e"
          ],
          [
            "En quelle année Napoléon devient-il empereur ?",
            "En 1804.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · L'Europe industrielle au XIXe siècle",
        "cards": [
          [
            "Quelle invention symbolise la révolution industrielle ?",
            "La machine à vapeur.",
            "college",
            "4e"
          ],
          [
            "Cite deux conséquences sociales de l'industrialisation.",
            "La formation de la classe ouvrière et l'exode rural / l'urbanisation.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Colonisation et empires coloniaux",
        "cards": [
          [
            "Quelles sont les causes de l'expansion coloniale européenne au XIXe siècle ?",
            "Besoins de matières premières et de débouchés, prestige national et idéologie « civilisatrice ».",
            "college",
            "4e"
          ],
          [
            "En quelle année l'esclavage est-il aboli en France ?",
            "En 1848.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Villes et mondialisation",
        "cards": [
          [
            "Qu'est-ce qu'une métropole ?",
            "Une grande ville qui concentre des activités et des fonctions de commandement.",
            "college",
            "4e"
          ],
          [
            "Quels sont les effets de la mondialisation sur les villes ?",
            "La métropolisation, l'étalement urbain et le renforcement des inégalités.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Les espaces productifs",
        "cards": [
          [
            "Qu'est-ce qu'un technopôle ?",
            "Un parc ou une zone regroupant des activités de haute technologie et de recherche.",
            "college",
            "4e"
          ],
          [
            "Cite deux caractéristiques de l'agriculture productiviste.",
            "Mécanisation et utilisation d'engrais/pesticides, grandes surfaces cultivées...",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Mobilités humaines et migrations",
        "cards": [
          [
            "Quelle est la différence entre un migrant et un réfugié ?",
            "Un réfugié fuit un danger (guerre, persécutions) et est protégé par le droit international ; un migrant peut partir pour des raisons économiques ou familiales.",
            "college",
            "4e"
          ],
          [
            "Cite deux conséquences du tourisme sur un territoire.",
            "Création d'emplois et de revenus, mais aussi pression sur l'environnement et les ressources.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "3e · La Première Guerre mondiale",
        "cards": [
          [
            "Qu'est-ce qu'une guerre totale ?",
            "Un conflit qui mobilise toutes les ressources d'un pays : militaires, économiques, humaines et psychologiques.",
            "college",
            "3e"
          ],
          [
            "Quel traité met fin à la Première Guerre mondiale et en quelle année ?",
            "Le traité de Versailles, en 1919.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · L'entre-deux-guerres et les totalitarismes",
        "cards": [
          [
            "En quelle année Hitler arrive-t-il au pouvoir ?",
            "En 1933.",
            "college",
            "3e"
          ],
          [
            "Cite trois caractéristiques d'un régime totalitaire.",
            "Un parti unique, une idéologie imposée, la propagande et la terreur.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · La Seconde Guerre mondiale et la Shoah",
        "cards": [
          [
            "Qu'est-ce que la Shoah ?",
            "Le génocide des Juifs d'Europe organisé par l'Allemagne nazie pendant la Seconde Guerre mondiale.",
            "college",
            "3e"
          ],
          [
            "Quelles dates marquent la fin de la Seconde Guerre mondiale en Europe puis dans le monde ?",
            "8 mai 1945 (Europe) et 2 septembre 1945 (Japon).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Guerre froide et décolonisation",
        "cards": [
          [
            "Que symbolise le mur de Berlin ?",
            "La division du monde en deux blocs pendant la guerre froide (il tombe en 1989).",
            "college",
            "3e"
          ],
          [
            "En quelle année se terminent les accords d'Évian et la guerre d'Algérie ?",
            "En 1962.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · La Ve République et l'Europe",
        "cards": [
          [
            "En quelle année la Ve République est-elle fondée ?",
            "En 1958.",
            "college",
            "3e"
          ],
          [
            "Quel traité crée l'Union européenne en 1992 ?",
            "Le traité de Maastricht.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · La France et l'Union européenne : territoires",
        "cards": [
          [
            "Qu'est-ce qu'un DROM ?",
            "Un département et région d'outre-mer (ex. : Guadeloupe, Martinique, Guyane, La Réunion, Mayotte).",
            "college",
            "3e"
          ],
          [
            "Pourquoi les métropoles françaises sont-elles dynamiques ?",
            "Elles concentrent les emplois, les services, les transports et les activités de commandement.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · La France dans le monde et la mondialisation",
        "cards": [
          [
            "Cite deux atouts de la France dans le monde.",
            "Membre permanent de l'ONU et grande destination touristique (ou langue française, DROM, nucléaire).",
            "college",
            "3e"
          ],
          [
            "Qu'est-ce qu'une ZEE ?",
            "La zone économique exclusive : espace maritime sur lequel un État exerce des droits économiques (jusqu'à 200 milles nautiques).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "2nde · Le monde méditerranéen antique",
        "cards": [
          [
            "Quel est l'héritage politique d'Athènes ?",
            "La démocratie directe et la citoyenneté.",
            "lycee",
            "2nde"
          ],
          [
            "Comment Rome a-t-elle diffusé sa culture dans l'Empire ?",
            "Par la romanisation : langue latine, droit, monuments, urbanisation.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Méditerranée médiévale : échanges et conflits",
        "cards": [
          [
            "Quelles sont les trois grandes civilisations qui se partagent la Méditerranée médiévale ?",
            "L'Occident chrétien, l'Empire byzantin et le monde musulman.",
            "lycee",
            "2nde"
          ],
          [
            "Cite un exemple de conflit médiéval en Méditerranée.",
            "Les croisades ou la Reconquista.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Humanisme, Renaissance et réformes",
        "cards": [
          [
            "Qui a inventé l'imprimerie en Europe ?",
            "Gutenberg (vers 1450).",
            "lycee",
            "2nde"
          ],
          [
            "Qu'est-ce que l'humanisme ?",
            "Un mouvement qui place l'homme et la raison au centre de la réflexion et renoue avec l'Antiquité.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · L'État moderne et la monarchie absolue",
        "cards": [
          [
            "Quel roi symbolise la monarchie absolue en France ?",
            "Louis XIV.",
            "lycee",
            "2nde"
          ],
          [
            "Cite deux moyens utilisés par les rois pour renforcer leur pouvoir.",
            "Une armée permanente et une administration (ou les impôts, la justice).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Les sociétés face aux risques",
        "cards": [
          [
            "Qu'est-ce que la vulnérabilité face à un risque ?",
            "La capacité plus ou moins grande d'une société à faire face aux conséquences d'un aléa.",
            "lycee",
            "2nde"
          ],
          [
            "Cite deux moyens de prévention des risques.",
            "L'information de la population et l'aménagement du territoire (ou les plans d'urgence).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Ressources et développement durable",
        "cards": [
          [
            "Quels sont les trois piliers du développement durable ?",
            "Économique, social et environnemental.",
            "lycee",
            "2nde"
          ],
          [
            "Qu'est-ce que l'économie circulaire ?",
            "Un modèle économique qui limite le gaspillage en réutilisant, réparant et recyclant les ressources.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Mondialisation et flux",
        "cards": [
          [
            "Cite trois types de flux de la mondialisation.",
            "Flux de marchandises, de capitaux et d'informations (ou de personnes).",
            "lycee",
            "2nde"
          ],
          [
            "Qu'est-ce qu'un hub ?",
            "Un point de connexion majeur qui centralise et redistribue des flux (port, aéroport, plateforme numérique).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "1re · L'Europe face aux révolutions (1789-1848)",
        "cards": [
          [
            "En quelle année est adoptée la Déclaration des droits de l'homme et du citoyen ?",
            "En 1789.",
            "lycee",
            "1re"
          ],
          [
            "Que désigne le « printemps des peuples » de 1848 ?",
            "Une vague de révolutions en Europe pour la liberté et les indépendances nationales.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · La France dans l'entre-deux-guerres",
        "cards": [
          [
            "Quelles réformes sont obtenues par le Front populaire en 1936 ?",
            "Congés payés, semaine de 40 heures et hausses de salaires (accords Matignon).",
            "lycee",
            "1re"
          ],
          [
            "Pourquoi la France est-elle fragilisée après 1918 ?",
            "Elle sort meurtrie et endettée de la Première Guerre mondiale et connaît des crises politiques et économiques.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · La Seconde Guerre mondiale et la reconstruction",
        "cards": [
          [
            "Quand a lieu le débarquement de Normandie ?",
            "Le 6 juin 1944.",
            "lycee",
            "1re"
          ],
          [
            "Quels sont les deux événements de 1945 qui marquent la fin de la Seconde Guerre mondiale ?",
            "8 mai 1945 : capitulation allemande ; 2 septembre 1945 : capitulation japonaise.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Le monde depuis 1945 : guerre froide et décolonisation",
        "cards": [
          [
            "Quel mur symbolise la guerre froide et en quelle année tombe-t-il ?",
            "Le mur de Berlin, tombé en 1989.",
            "lycee",
            "1re"
          ],
          [
            "Que défend la conférence de Bandung en 1955 ?",
            "L'indépendance et la coopération des pays du tiers-monde face aux deux blocs.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · La métropolisation et les villes",
        "cards": [
          [
            "Qu'est-ce que la métropolisation ?",
            "La concentration des populations, activités et fonctions de commandement dans les grandes villes.",
            "lycee",
            "1re"
          ],
          [
            "Cite deux problèmes liés à l'étalement urbain.",
            "Les longs trajets et les embouteillages, l'artificialisation des sols, la pollution...",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Espaces productifs et flux mondialisés",
        "cards": [
          [
            "Qu'est-ce qu'une chaîne de valeur mondiale ?",
            "L'organisation internationale des étapes de production d'un bien par différentes entreprises et pays.",
            "lycee",
            "1re"
          ],
          [
            "Quels sont les espaces les plus attractifs pour les activités économiques ?",
            "Les métropoles, les littoraux et les technopôles.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Environnement et développement durable",
        "cards": [
          [
            "Quelle est la définition du développement durable ?",
            "Un développement qui répond aux besoins du présent sans compromettre ceux des générations futures.",
            "lycee",
            "1re"
          ],
          [
            "Quel accord international de 2015 vise à limiter le réchauffement climatique ?",
            "L'Accord de Paris.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "Terminale · Démocraties et totalitarismes (1919-1939)",
        "cards": [
          [
            "Cite trois caractéristiques d'un régime totalitaire.",
            "Parti unique, idéologie officielle, propagande et terreur.",
            "lycee",
            "Terminale"
          ],
          [
            "Quel événement de 1929 aggrave la crise en Europe ?",
            "Le krach boursier de Wall Street.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · La Seconde Guerre mondiale et la reconstruction",
        "cards": [
          [
            "Quel est le bilan humain approximatif de la Shoah ?",
            "Environ 6 millions de Juifs assassinés.",
            "lycee",
            "Terminale"
          ],
          [
            "Quelles institutions internationales naissent en 1945 ?",
            "L'ONU (Organisation des Nations unies) et les tribunaux de Nuremberg.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Le monde depuis 1945",
        "cards": [
          [
            "Quelles sont les deux dates symboliques de la fin de la guerre froide ?",
            "1989 (chute du mur de Berlin) et 1991 (fin de l'URSS).",
            "lycee",
            "Terminale"
          ],
          [
            "Cite deux pays émergents majeurs depuis les années 1990.",
            "La Chine et l'Inde (ou le Brésil).",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Espaces mondialisés : métropoles, littoraux et flux",
        "cards": [
          [
            "Qu'est-ce qu'une ville globale ?",
            "Une métropole qui concentre des fonctions de commandement à l'échelle mondiale.",
            "lycee",
            "Terminale"
          ],
          [
            "Pourquoi les littoraux sont-ils très attractifs ?",
            "Ils offrent des échanges commerciaux, du tourisme, des ressources et des activités économiques.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Environnement, ressources et climat",
        "cards": [
          [
            "Quel accord international fixe l'objectif de limiter le réchauffement climatique ?",
            "L'Accord de Paris (2015).",
            "lycee",
            "Terminale"
          ],
          [
            "Cite deux conséquences du changement climatique.",
            "La montée des eaux et la multiplication des événements climatiques extrêmes.",
            "lycee",
            "Terminale"
          ]
        ]
      }
    ]
  },
  {
    "name": "Anglais",
    "subject": "Anglais",
    "subdecks": [
      {
        "name": "Verbes irréguliers",
        "cards": [
          [
            "be",
            "was / were – been (être)",
            "college"
          ],
          [
            "beat",
            "beat – beaten (battre)",
            "lycee"
          ],
          [
            "become",
            "became – become (devenir)",
            "college"
          ],
          [
            "begin",
            "began – begun (commencer)",
            "college"
          ],
          [
            "bend",
            "bent – bent (plier)",
            "college"
          ],
          [
            "bet",
            "bet – bet (parier)",
            "college"
          ],
          [
            "bind",
            "bound – bound (lier)",
            "lycee"
          ],
          [
            "bite",
            "bit – bitten (mordre)",
            "college"
          ],
          [
            "bleed",
            "bled – bled (saigner)",
            "college"
          ],
          [
            "blow",
            "blew – blown (souffler)",
            "college"
          ],
          [
            "break",
            "broke – broken (casser)",
            "college"
          ],
          [
            "breed",
            "bred – bred (élever)",
            "lycee"
          ],
          [
            "bring",
            "brought – brought (apporter)",
            "college"
          ],
          [
            "broadcast",
            "broadcast – broadcast (diffuser)",
            "lycee"
          ],
          [
            "build",
            "built – built (construire)",
            "college"
          ],
          [
            "burn",
            "burnt – burnt (brûler)",
            "college"
          ],
          [
            "burst",
            "burst – burst (éclater)",
            "college"
          ],
          [
            "buy",
            "bought – bought (acheter)",
            "college"
          ],
          [
            "cast",
            "cast – cast (jeter)",
            "lycee"
          ],
          [
            "catch",
            "caught – caught (attraper)",
            "college"
          ],
          [
            "choose",
            "chose – chosen (choisir)",
            "college"
          ],
          [
            "cling",
            "clung – clung (s'accrocher)",
            "lycee"
          ],
          [
            "come",
            "came – come (venir)",
            "college"
          ],
          [
            "cost",
            "cost – cost (coûter)",
            "college"
          ],
          [
            "creep",
            "crept – crept (ramper)",
            "lycee"
          ],
          [
            "cut",
            "cut – cut (couper)",
            "college"
          ],
          [
            "deal",
            "dealt – dealt (traiter)",
            "lycee"
          ],
          [
            "dig",
            "dug – dug (creuser)",
            "college"
          ],
          [
            "do",
            "did – done (faire)",
            "college"
          ],
          [
            "draw",
            "drew – drawn (dessiner)",
            "college"
          ],
          [
            "dream",
            "dreamt – dreamt (rêver)",
            "lycee"
          ],
          [
            "drink",
            "drank – drunk (boire)",
            "college"
          ],
          [
            "drive",
            "drove – driven (conduire)",
            "college"
          ],
          [
            "dwell",
            "dwelt – dwelt (habiter)",
            "lycee"
          ],
          [
            "eat",
            "ate – eaten (manger)",
            "college"
          ],
          [
            "fall",
            "fell – fallen (tomber)",
            "college"
          ],
          [
            "feed",
            "fed – fed (nourrir)",
            "college"
          ],
          [
            "feel",
            "felt – felt (se sentir)",
            "college"
          ],
          [
            "fight",
            "fought – fought (se battre)",
            "college"
          ],
          [
            "find",
            "found – found (trouver)",
            "college"
          ],
          [
            "flee",
            "fled – fled (fuir)",
            "lycee"
          ],
          [
            "fly",
            "flew – flown (voler)",
            "college"
          ],
          [
            "forbid",
            "forbade – forbidden (interdire)",
            "lycee"
          ],
          [
            "forget",
            "forgot – forgotten (oublier)",
            "college"
          ],
          [
            "forgive",
            "forgave – forgiven (pardonner)",
            "lycee"
          ],
          [
            "freeze",
            "froze – frozen (geler)",
            "college"
          ],
          [
            "get",
            "got – got (obtenir)",
            "college"
          ],
          [
            "give",
            "gave – given (donner)",
            "college"
          ],
          [
            "go",
            "went – gone (aller)",
            "college"
          ],
          [
            "grind",
            "ground – ground (moudre)",
            "lycee"
          ],
          [
            "grow",
            "grew – grown (grandir)",
            "college"
          ],
          [
            "hang",
            "hung – hung (suspendre)",
            "lycee"
          ],
          [
            "have",
            "had – had (avoir)",
            "college"
          ],
          [
            "hear",
            "heard – heard (entendre)",
            "college"
          ],
          [
            "hide",
            "hid – hidden (cacher)",
            "college"
          ],
          [
            "hit",
            "hit – hit (frapper)",
            "college"
          ],
          [
            "hold",
            "held – held (tenir)",
            "college"
          ],
          [
            "hurt",
            "hurt – hurt (blesser)",
            "college"
          ],
          [
            "keep",
            "kept – kept (garder)",
            "college"
          ],
          [
            "kneel",
            "knelt – knelt (s'agenouiller)",
            "lycee"
          ],
          [
            "know",
            "knew – known (savoir)",
            "college"
          ],
          [
            "lay",
            "laid – laid (poser)",
            "lycee"
          ],
          [
            "lead",
            "led – led (mener)",
            "college"
          ],
          [
            "lean",
            "leant – leant (se pencher)",
            "lycee"
          ],
          [
            "learn",
            "learnt – learnt (apprendre)",
            "college"
          ],
          [
            "leave",
            "left – left (quitter)",
            "college"
          ],
          [
            "lend",
            "lent – lent (prêter)",
            "college"
          ],
          [
            "let",
            "let – let (laisser)",
            "college"
          ],
          [
            "lie",
            "lay – lain (être allongé)",
            "lycee"
          ],
          [
            "light",
            "lit – lit (allumer)",
            "lycee"
          ],
          [
            "lose",
            "lost – lost (perdre)",
            "college"
          ],
          [
            "make",
            "made – made (fabriquer)",
            "college"
          ],
          [
            "mean",
            "meant – meant (signifier)",
            "college"
          ],
          [
            "meet",
            "met – met (rencontrer)",
            "college"
          ],
          [
            "pay",
            "paid – paid (payer)",
            "college"
          ],
          [
            "put",
            "put – put (mettre)",
            "college"
          ],
          [
            "read",
            "read – read (lire)",
            "college"
          ],
          [
            "ride",
            "rode – ridden (monter)",
            "college"
          ],
          [
            "ring",
            "rang – rung (sonner)",
            "college"
          ],
          [
            "rise",
            "rose – risen (se lever)",
            "college"
          ],
          [
            "run",
            "ran – run (courir)",
            "college"
          ],
          [
            "say",
            "said – said (dire)",
            "college"
          ],
          [
            "see",
            "saw – seen (voir)",
            "college"
          ],
          [
            "seek",
            "sought – sought (chercher)",
            "lycee"
          ],
          [
            "sell",
            "sold – sold (vendre)",
            "college"
          ],
          [
            "send",
            "sent – sent (envoyer)",
            "college"
          ],
          [
            "set",
            "set – set (placer)",
            "college"
          ],
          [
            "shake",
            "shook – shaken (secouer)",
            "college"
          ],
          [
            "shine",
            "shone – shone (briller)",
            "college"
          ],
          [
            "shoot",
            "shot – shot (tirer)",
            "college"
          ],
          [
            "show",
            "showed – shown (montrer)",
            "college"
          ],
          [
            "shrink",
            "shrank – shrunk (rétrécir)",
            "lycee"
          ],
          [
            "shut",
            "shut – shut (fermer)",
            "college"
          ],
          [
            "sing",
            "sang – sung (chanter)",
            "college"
          ],
          [
            "sink",
            "sank – sunk (couler)",
            "lycee"
          ],
          [
            "sit",
            "sat – sat (s'asseoir)",
            "college"
          ],
          [
            "sleep",
            "slept – slept (dormir)",
            "college"
          ],
          [
            "slide",
            "slid – slid (glisser)",
            "lycee"
          ],
          [
            "speak",
            "spoke – spoken (parler)",
            "college"
          ],
          [
            "spend",
            "spent – spent (dépenser)",
            "college"
          ],
          [
            "spill",
            "spilt – spilt (renverser)",
            "lycee"
          ],
          [
            "spin",
            "spun – spun (tourner)",
            "lycee"
          ],
          [
            "split",
            "split – split (fendre)",
            "lycee"
          ],
          [
            "spread",
            "spread – spread (répandre)",
            "lycee"
          ],
          [
            "spring",
            "sprang – sprung (bondir)",
            "lycee"
          ],
          [
            "stand",
            "stood – stood (se tenir debout)",
            "college"
          ],
          [
            "steal",
            "stole – stolen (voler)",
            "college"
          ],
          [
            "stick",
            "stuck – stuck (coller)",
            "lycee"
          ],
          [
            "sting",
            "stung – stung (piquer)",
            "lycee"
          ],
          [
            "strike",
            "struck – struck (frapper)",
            "lycee"
          ],
          [
            "swear",
            "swore – sworn (jurer)",
            "lycee"
          ],
          [
            "sweep",
            "swept – swept (balayer)",
            "lycee"
          ],
          [
            "swim",
            "swam – swum (nager)",
            "college"
          ],
          [
            "swing",
            "swung – swung (se balancer)",
            "lycee"
          ],
          [
            "take",
            "took – taken (prendre)",
            "college"
          ],
          [
            "teach",
            "taught – taught (enseigner)",
            "college"
          ],
          [
            "tear",
            "tore – torn (déchirer)",
            "lycee"
          ],
          [
            "tell",
            "told – told (raconter)",
            "college"
          ],
          [
            "think",
            "thought – thought (penser)",
            "college"
          ],
          [
            "throw",
            "threw – thrown (lancer)",
            "college"
          ],
          [
            "understand",
            "understood – understood (comprendre)",
            "college"
          ],
          [
            "wake",
            "woke – woken (se réveiller)",
            "college"
          ],
          [
            "wear",
            "wore – worn (porter)",
            "college"
          ],
          [
            "weep",
            "wept – wept (pleurer)",
            "lycee"
          ],
          [
            "win",
            "won – won (gagner)",
            "college"
          ],
          [
            "wind",
            "wound – wound (enrouler)",
            "lycee"
          ],
          [
            "withdraw",
            "withdrew – withdrawn (retirer)",
            "lycee"
          ],
          [
            "write",
            "wrote – written (écrire)",
            "college"
          ]
        ]
      },
      {
        "name": "Grammaire",
        "cards": [
          [
            "Present simple",
            "Habitude ou vérité générale (ex. : I play football every day).",
            "college"
          ],
          [
            "Present continuous",
            "Action en cours au moment où l'on parle (be + verbe-ing).",
            "college"
          ],
          [
            "Past simple",
            "Action passée terminée (ex. : I visited London last year).",
            "college"
          ],
          [
            "Present perfect",
            "Action passée dont le résultat compte encore au présent (have/has + participe passé).",
            "lycee"
          ],
          [
            "Futur avec will",
            "Décision spontanée ou prédiction (ex. : I will help you).",
            "college"
          ],
          [
            "Futur avec going to",
            "Intention ou prédiction fondée sur un indice visible (ex. : It is going to rain).",
            "college"
          ],
          [
            "Comparatif",
            "Adjectif court + -er ... than ; adjectif long : more + adjectif ... than.",
            "college"
          ],
          [
            "Superlatif",
            "Adjectif court : the + -est ; adjectif long : the most + adjectif.",
            "college"
          ],
          [
            "Modaux can / must / should",
            "can = capacité, must = obligation, should = conseil.",
            "lycee"
          ],
          [
            "Since / for",
            "since + date de départ ; for + durée (ex. : for two years).",
            "lycee"
          ],
          [
            "There is / there are",
            "there is + singulier ; there are + pluriel.",
            "college"
          ],
          [
            "Question au passé",
            "Auxiliaire did + sujet + base verbale (ex. : Did you see him ?).",
            "college"
          ]
        ]
      },
      {
        "name": "Vocabulaire",
        "cards": [
          [
            "book",
            "livre",
            "college"
          ],
          [
            "school",
            "école",
            "college"
          ],
          [
            "homework",
            "devoirs",
            "college"
          ],
          [
            "breakfast",
            "petit-déjeuner",
            "college"
          ],
          [
            "dinner",
            "dîner",
            "college"
          ],
          [
            "brother / sister",
            "frère / sœur",
            "college"
          ],
          [
            "weather",
            "temps (météo)",
            "college"
          ],
          [
            "job",
            "métier",
            "college"
          ],
          [
            "healthy",
            "en bonne santé",
            "college"
          ],
          [
            "holiday",
            "vacances",
            "college"
          ],
          [
            "to learn",
            "apprendre",
            "college"
          ],
          [
            "to understand",
            "comprendre",
            "college"
          ]
        ]
      },
      {
        "name": "6e · Se présenter et parler de soi",
        "cards": [
          [
            "Comment dire « J'ai douze ans » en anglais ?",
            "I am twelve years old.",
            "college",
            "6e"
          ],
          [
            "Quelle est la forme du verbe be avec « they » ?",
            "They are.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · La famille, les nombres et l'heure",
        "cards": [
          [
            "Comment dire « Il est huit heures et demie » ?",
            "It's half past eight.",
            "college",
            "6e"
          ],
          [
            "Que signifie « sister » ?",
            "Sœur.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · L'école et la routine quotidienne",
        "cards": [
          [
            "Comment conjuguer le present simple avec « she » ?",
            "On ajoute -s au verbe : she plays, she works (he/she/it).",
            "college",
            "6e"
          ],
          [
            "Traduire « Je me lève à sept heures ».",
            "I get up at seven o'clock.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Décrire : couleurs, vêtements et physique",
        "cards": [
          [
            "Traduire « une voiture rouge ».",
            "A red car.",
            "college",
            "6e"
          ],
          [
            "Comment décrire les cheveux de quelqu'un ?",
            "He/She has got long curly hair, etc.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Les questions et there is / there are",
        "cards": [
          [
            "Quand utiliser there is et there are ?",
            "There is pour le singulier, there are pour le pluriel.",
            "college",
            "6e"
          ],
          [
            "Comment demander « Où habites-tu ? » en anglais ?",
            "Where do you live?",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "5e · Present simple et habitudes",
        "cards": [
          [
            "Quand utilise-t-on le present simple ?",
            "Pour les habitudes, les goûts et les vérités générales.",
            "college",
            "5e"
          ],
          [
            "Comment poser une question au present simple avec « she » ?",
            "Does + she + base verbale : Does she like tennis?",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Present continuous",
        "cards": [
          [
            "Comment forme-t-on le present continuous ?",
            "Avec be (am/is/are) + verbe + -ing.",
            "college",
            "5e"
          ],
          [
            "Traduire « Il pleut en ce moment ».",
            "It is raining now.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Past simple",
        "cards": [
          [
            "Comment forme-t-on le past simple des verbes réguliers ?",
            "On ajoute -ed à la base verbale.",
            "college",
            "5e"
          ],
          [
            "Mettre « Did you go to London? » à la forme affirmative.",
            "You went to London (ou I went to London).",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Comparatifs, superlatifs et modaux",
        "cards": [
          [
            "Quel est le comparatif de « good » ?",
            "Better.",
            "college",
            "5e"
          ],
          [
            "Que signifie « You mustn't smoke here » ?",
            "Tu ne dois pas fumer ici (interdiction).",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Parler de l'avenir",
        "cards": [
          [
            "Quelle est la différence entre « will » et « be going to » ?",
            "Will exprime une décision spontanée ou une prédiction ; be going to exprime une intention ou une prédiction basée sur un indice.",
            "college",
            "5e"
          ],
          [
            "Traduire « Je vais jouer au football demain ».",
            "I am going to play football tomorrow.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Maison, ville et directions",
        "cards": [
          [
            "Que signifie « Turn right » ?",
            "Tourner à droite.",
            "college",
            "5e"
          ],
          [
            "Comment dire « C'est en face de la banque » ?",
            "It's opposite the bank.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "4e · Present perfect",
        "cards": [
          [
            "Comment forme-t-on le present perfect ?",
            "have/has + participe passé.",
            "college",
            "4e"
          ],
          [
            "Choisir entre since et for : I have lived here ___ 2018.",
            "since 2018.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Past simple et present perfect",
        "cards": [
          [
            "Quel temps utiliser avec « yesterday » ?",
            "Le past simple.",
            "college",
            "4e"
          ],
          [
            "Traduire « Je n'ai jamais mangé de sushi ».",
            "I have never eaten sushi.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Parler du futur",
        "cards": [
          [
            "Quelle forme utilise-t-on pour une décision prise au moment où l'on parle ?",
            "Will + base verbale.",
            "college",
            "4e"
          ],
          [
            "Traduire « Regarde les nuages ! Il va pleuvoir ».",
            "Look at the clouds! It is going to rain.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Modaux et probabilité",
        "cards": [
          [
            "Que signifie « You mustn't park here » ?",
            "Tu ne dois pas stationner ici (interdiction).",
            "college",
            "4e"
          ],
          [
            "Quel modal exprime une possibilité incertaine ?",
            "Might, may ou could.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Comparatifs et superlatifs",
        "cards": [
          [
            "Quel est le comparatif et le superlatif de « good » ?",
            "Better ; the best.",
            "college",
            "4e"
          ],
          [
            "Comment dit-on « aussi grand que » ?",
            "As tall as.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Conditionnel et hypothèses",
        "cards": [
          [
            "Comment exprimer « Si j'avais de l'argent, je voyagerais » ?",
            "If I had money, I would travel.",
            "college",
            "4e"
          ],
          [
            "Que signifie « If I were you » ?",
            "À ta place.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "3e · Present perfect et for/since",
        "cards": [
          [
            "Quelle est la différence entre since et for ?",
            "Since indique le point de départ, for indique la durée.",
            "college",
            "3e"
          ],
          [
            "Traduire « J'habite ici depuis 3 ans ».",
            "I have lived here for three years.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Past simple, past perfect et récit",
        "cards": [
          [
            "Quel temps exprime une action antérieure à une autre action passée ?",
            "Le past perfect (had + participe passé).",
            "college",
            "3e"
          ],
          [
            "Traduire « Quand je suis arrivé, il était déjà parti ».",
            "When I arrived, he had already left.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · La voix passive",
        "cards": [
          [
            "Comment forme-t-on la voix passive ?",
            "Avec be conjugué au temps voulu + participe passé.",
            "college",
            "3e"
          ],
          [
            "Mettre « They built this bridge in 1950 » à la voix passive.",
            "This bridge was built in 1950.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Le discours indirect",
        "cards": [
          [
            "Transformer en discours indirect : He said: « I will come ».",
            "He said he would come.",
            "college",
            "3e"
          ],
          [
            "Comment rapporte-t-on une question directe ?",
            "On utilise l'ordre affirmatif : She asked where I lived.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Modaux et hypothèses",
        "cards": [
          [
            "Quel modal utilise-t-on pour donner un conseil ?",
            "Should.",
            "college",
            "3e"
          ],
          [
            "Traduire « Si j'étais toi, je partirais ».",
            "If I were you, I would leave.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Orientation et métiers",
        "cards": [
          [
            "Comment dire « Je voudrais devenir ingénieur » ?",
            "I would like to become an engineer.",
            "college",
            "3e"
          ],
          [
            "Que signifie « hard-working » ?",
            "Travailleur, travailleuse.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "2nde · Temps et aspects : present perfect et past perfect",
        "cards": [
          [
            "Quelle est la différence entre present perfect simple et continuous ?",
            "Le simple insiste sur le résultat ou l'expérience achevée ; le continuous sur la durée ou l'action en cours.",
            "lycee",
            "2nde"
          ],
          [
            "Traduire « J'apprends l'anglais depuis cinq ans ».",
            "I have been learning English for five years.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Futur et modaux",
        "cards": [
          [
            "Quelle est la nuance entre will et be going to ?",
            "Will exprime une décision spontanée ou une prédiction ; be going to exprime une intention ou une prédiction basée sur un indice.",
            "lycee",
            "2nde"
          ],
          [
            "Que signifie « You needn't come » ?",
            "Tu n'as pas besoin de venir.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Voix passive et discours indirect",
        "cards": [
          [
            "Comment forme-t-on le passif au past simple ?",
            "was/were + participe passé.",
            "lycee",
            "2nde"
          ],
          [
            "Transformer : She said: « I will call you ».",
            "She said that she would call me (ou you selon le contexte).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Propositions relatives et modalisation",
        "cards": [
          [
            "Quel pronom relatif utilise-t-on pour une personne ?",
            "Who (ou that).",
            "lycee",
            "2nde"
          ],
          [
            "Quelle est la différence entre defining et non-defining relative clause ?",
            "Defining : information essentielle sans virgules ; non-defining : information supplémentaire entre virgules.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Argumenter et connecteurs avancés",
        "cards": [
          [
            "Traduire « however » et « therefore ».",
            "Cependant / toutefois et donc / par conséquent.",
            "lycee",
            "2nde"
          ],
          [
            "Quel connecteur introduit une cause suivie d'un nom ?",
            "Because of / due to / owing to.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Société, médias et environnement",
        "cards": [
          [
            "Que signifie « sustainable development » ?",
            "Développement durable.",
            "lycee",
            "2nde"
          ],
          [
            "Comment dit-on « lutter contre le changement climatique » ?",
            "To fight (against) climate change.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "1re · Present perfect et past perfect approfondis",
        "cards": [
          [
            "Pourquoi utilise-t-on le past perfect continuous plutôt que le past perfect simple ?",
            "Pour insister sur la durée ou la continuité d'une action antérieure à une autre action passée.",
            "lycee",
            "1re"
          ],
          [
            "Traduire « Il pleuvait depuis deux heures quand je suis sorti ».",
            "It had been raining for two hours when I went out.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Modaux et modalisation",
        "cards": [
          [
            "Quelle est la différence entre « must be » et « might be » ?",
            "Must be exprime une forte probabilité ; might be exprime une possibilité plus incertaine.",
            "lycee",
            "1re"
          ],
          [
            "Que signifie « You should have called me » ?",
            "Tu aurais dû m'appeler (reproche).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Voix passive et discours indirect",
        "cards": [
          [
            "Transformer : « They are building a new hospital » (passif).",
            "A new hospital is being built.",
            "lycee",
            "1re"
          ],
          [
            "Comment rapporte-t-on un ordre au discours indirect ?",
            "Avec tell someone to + base verbale (ou not to + base verbale pour un ordre négatif).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Propositions relatives et phrase complexe",
        "cards": [
          [
            "Quel pronom relatif exprime l'appartenance ?",
            "Whose.",
            "lycee",
            "1re"
          ],
          [
            "Traduire « bien que ce soit difficile » (concession).",
            "Although it is difficult / even though it is difficult.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Argumenter et débattre",
        "cards": [
          [
            "Que signifie « on the other hand » ?",
            "D'autre part / en revanche.",
            "lycee",
            "1re"
          ],
          [
            "Quelle est la différence entre « despite » et « although » ?",
            "Despite est suivi d'un nom (ou -ing), although d'une proposition (sujet + verbe).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Société, environnement et technologies",
        "cards": [
          [
            "Que signifie « raise awareness » ?",
            "Sensibiliser / faire prendre conscience.",
            "lycee",
            "1re"
          ],
          [
            "Traduire « l'intelligence artificielle soulève des questions éthiques ».",
            "Artificial intelligence raises ethical questions.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "Terminale · Maîtriser les temps et la modalisation",
        "cards": [
          [
            "Quelle est la forme du future perfect ?",
            "will have + participe passé.",
            "lycee",
            "Terminale"
          ],
          [
            "Que signifie « be likely to » ?",
            "Être probable / susceptible de.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Argumenter et nuancer à l'écrit",
        "cards": [
          [
            "Quelles expressions introduisent un argument supplémentaire ?",
            "Moreover, furthermore, in addition, what is more.",
            "lycee",
            "Terminale"
          ],
          [
            "Comment dit-on « dans une certaine mesure » ?",
            "To some extent.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Compétences de compréhension et synthèse",
        "cards": [
          [
            "Que doit-on faire pour synthétiser plusieurs documents ?",
            "Dégager une problématique commune, confronter les points de vue et organiser la réponse.",
            "lycee",
            "Terminale"
          ],
          [
            "Pourquoi prendre des notes pendant une écoute ?",
            "Pour retenir les idées principales et les détails utiles.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Thèmes de société : mondialisation, environnement, droits",
        "cards": [
          [
            "Que signifie « to tackle climate change » ?",
            "Lutter contre le changement climatique.",
            "lycee",
            "Terminale"
          ],
          [
            "Traduire « la liberté d'expression est un droit fondamental ».",
            "Freedom of speech is a fundamental right.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Culture anglophone : littérature, histoire et arts",
        "cards": [
          [
            "Qui a écrit le roman dystopique « 1984 » ?",
            "George Orwell.",
            "lycee",
            "Terminale"
          ],
          [
            "Quel texte de 1215 limite le pouvoir du roi d'Angleterre ?",
            "La Magna Carta (Grande Charte).",
            "lycee",
            "Terminale"
          ]
        ]
      }
    ]
  },
  {
    "name": "SVT",
    "subject": "SVT",
    "subdecks": [
      {
        "name": "Biologie",
        "cards": [
          [
            "Cellule",
            "Plus petite unité vivante du vivant.",
            "college"
          ],
          [
            "ADN",
            "Molécule support de l'information génétique.",
            "college"
          ],
          [
            "Chromosome",
            "Structure qui contient l'ADN dans le noyau.",
            "college"
          ],
          [
            "Mitose",
            "Division cellulaire qui produit deux cellules filles identiques.",
            "college"
          ],
          [
            "Gène",
            "Portion d'ADN qui détermine un caractère.",
            "college"
          ],
          [
            "Vaccin",
            "Substance qui permet au corps de se protéger contre une maladie.",
            "college"
          ],
          [
            "Membrane plasmique",
            "Frontière de la cellule qui contrôle les échanges.",
            "college"
          ],
          [
            "Photosynthèse",
            "Production de matière organique par les végétaux grâce à la lumière, au CO₂ et à l'eau.",
            "college"
          ],
          [
            "Respiration cellulaire",
            "Consommation de dioxygène et de glucose pour produire de l'énergie.",
            "college"
          ],
          [
            "Système immunitaire",
            "Ensemble des défenses de l'organisme contre les agents infectieux.",
            "lycee"
          ],
          [
            "Digestion",
            "Décomposition des aliments en nutriments assimilables par l'organisme.",
            "college"
          ],
          [
            "Circulation sanguine",
            "Transport du sang par le cœur et les vaisseaux dans tout l'organisme.",
            "college"
          ],
          [
            "Neurone",
            "Cellule du système nerveux qui transmet des messages sous forme de signaux électriques.",
            "lycee"
          ],
          [
            "Hormone",
            "Substance produite par une glande et transportée par le sang pour agir sur un organe.",
            "lycee"
          ]
        ]
      },
      {
        "name": "Géologie",
        "cards": [
          [
            "Cycle de l'eau",
            "Mouvement continu de l'eau entre évaporation, condensation, précipitations et ruissellement.",
            "college"
          ],
          [
            "Roche magmatique",
            "Roche née du refroidissement du magma (ex. : granite, basalte).",
            "college"
          ],
          [
            "Roche sédimentaire",
            "Roche formée par l'accumulation et la compaction de sédiments (ex. : calcaire, grès).",
            "college"
          ],
          [
            "Roche métamorphique",
            "Roche transformée par une forte pression ou température (ex. : marbre).",
            "college"
          ],
          [
            "Séisme",
            "Secousse du sol due à la rupture de roches en profondeur.",
            "college"
          ],
          [
            "Volcan",
            "Relief formé par l'émission de magma, de cendres et de gaz.",
            "college"
          ],
          [
            "Tectonique des plaques",
            "Théorie selon laquelle la lithosphère est découpée en plaques mobiles.",
            "college"
          ],
          [
            "Érosion",
            "Usure et transport des roches par l'eau, le vent ou la glace.",
            "college"
          ],
          [
            "Cycle des roches",
            "Transformations successives entre roches magmatiques, sédimentaires et métamorphiques.",
            "lycee"
          ],
          [
            "Magma",
            "Roche fondue en profondeur.",
            "lycee"
          ],
          [
            "Faille",
            "Fracture de l'écorce terrestre avec déplacement des deux blocs.",
            "lycee"
          ],
          [
            "Nappe phréatique",
            "Réserve d'eau souterraine contenue dans les roches perméables.",
            "college"
          ]
        ]
      },
      {
        "name": "Écologie",
        "cards": [
          [
            "Écosystème",
            "Ensemble formé par un milieu et les êtres vivants qui l'habitent.",
            "college"
          ],
          [
            "Chaîne alimentaire",
            "Suite d'êtres vivants où chacun mange le précédent.",
            "college"
          ],
          [
            "Biodiversité",
            "Diversité des êtres vivants dans un milieu.",
            "college"
          ],
          [
            "Cycle du carbone",
            "Circulation du carbone entre l'atmosphère, les êtres vivants et le sol.",
            "lycee"
          ],
          [
            "Effet de serre",
            "Piégeage d'une partie du rayonnement infrarouge par certains gaz de l'atmosphère.",
            "lycee"
          ],
          [
            "Développement durable",
            "Développement qui concilie économie, société et environnement.",
            "lycee"
          ],
          [
            "Énergies renouvelables",
            "Énergies qui se reconstituent naturellement (solaire, éolien, hydraulique...).",
            "lycee"
          ],
          [
            "Pollution",
            "Introduction de substances nuisibles dans l'environnement.",
            "college"
          ],
          [
            "Producteur primaire",
            "Être vivant qui fabrique sa matière organique par photosynthèse (ex. : plantes).",
            "college"
          ],
          [
            "Consommateur",
            "Être vivant qui se nourrit d'autres êtres vivants.",
            "college"
          ],
          [
            "Décomposeur",
            "Être vivant qui recycle la matière morte (ex. : champignons, bactéries).",
            "college"
          ],
          [
            "Niche écologique",
            "Ensemble des conditions et ressources nécessaires à une espèce.",
            "lycee"
          ]
        ]
      },
      {
        "name": "6e · Le vivant et sa classification",
        "cards": [
          [
            "Quels sont les caractères communs à tous les êtres vivants ?",
            "Ils naissent, se nourrissent, respirent, grandissent, se reproduisent et meurent.",
            "college",
            "6e"
          ],
          [
            "Comment sont organisés les groupes de la classification ?",
            "En groupes emboîtés selon les caractères partagés.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · La cellule et l'organisation du vivant",
        "cards": [
          [
            "Quelle particularité possède une cellule végétale ?",
            "Elle possède une paroi, des chloroplastes et une grande vacuole.",
            "college",
            "6e"
          ],
          [
            "Où se trouve l'information génétique dans la cellule ?",
            "Dans le noyau, sous forme d'ADN.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Les milieux de vie et leur peuplement",
        "cards": [
          [
            "Qu'est-ce qu'un facteur abiotique ?",
            "Un élément non vivant du milieu : température, lumière, eau, sol...",
            "college",
            "6e"
          ],
          [
            "Cite un exemple d'adaptation d'un être vivant à son milieu.",
            "Les racines des plantes, le plumage des oiseaux, la forme des feuilles...",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Chaînes et réseaux alimentaires",
        "cards": [
          [
            "Qu'est-ce qu'un producteur primaire ?",
            "Un être vivant (souvent végétal) qui produit sa matière organique par photosynthèse.",
            "college",
            "6e"
          ],
          [
            "Que devient la matière morte dans un écosystème ?",
            "Elle est décomposée par les décomposeurs (bactéries, champignons).",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Reproduction et cycles de vie",
        "cards": [
          [
            "Quels sont les organes reproducteurs d'une fleur ?",
            "Les étamines (organe mâle) et le pistil (organe femelle).",
            "college",
            "6e"
          ],
          [
            "Quelle est la différence entre reproduction sexuée et asexuée ?",
            "La sexuée fait intervenir deux cellules reproductrices, l'asexuée un seul parent.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "5e · Respiration, circulation et digestion",
        "cards": [
          [
            "Où ont lieu les échanges gazeux dans les poumons ?",
            "Dans les alvéoles pulmonaires.",
            "college",
            "5e"
          ],
          [
            "Que deviennent les aliments au cours de la digestion ?",
            "Ils sont transformés en nutriments absorbés dans le sang.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Alimentation et santé",
        "cards": [
          [
            "Cite trois groupes d'aliments.",
            "Féculents, fruits et légumes, produits laitiers (ou viandes, poissons, œufs...).",
            "college",
            "5e"
          ],
          [
            "Pourquoi faut-il manger varié ?",
            "Pour apporter tous les nutriments nécessaires à l'organisme en bonnes proportions.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Puberté et reproduction humaine",
        "cards": [
          [
            "Quels sont les organes reproducteurs masculins et féminins ?",
            "Testicules, épididymes, pénis ; ovaires, trompes, utérus, vagin.",
            "college",
            "5e"
          ],
          [
            "Où a lieu la fécondation chez la femme ?",
            "Dans les trompes (utérines), à proximité de l'ovaire.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Séismes et volcans",
        "cards": [
          [
            "Qu'est-ce que l'épicentre d'un séisme ?",
            "Le point de la surface situé à la verticale du foyer.",
            "college",
            "5e"
          ],
          [
            "Quelle est la différence entre volcan effusif et volcan explosif ?",
            "L'effusif produit des coulées de lave fluide, l'explosif des nuées ardentes et des cendres.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Biodiversité et activité humaine",
        "cards": [
          [
            "Quelles sont les trois composantes de la biodiversité ?",
            "La diversité des espèces, des gènes et des écosystèmes.",
            "college",
            "5e"
          ],
          [
            "Cite deux actions de protection de la biodiversité.",
            "Créer des aires protégées et réduire les pollutions (ou lutter contre le changement climatique).",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "4e · Reproduction sexuée et maintien des espèces",
        "cards": [
          [
            "Qu'est-ce que la fécondation ?",
            "La rencontre et l'union d'une cellule reproductrice mâle et d'une cellule reproductrice femelle formant une cellule-œuf.",
            "college",
            "4e"
          ],
          [
            "Quelle est la différence entre fécondation externe et interne ?",
            "Externe : hors du corps des parents (dans l'eau) ; interne : à l'intérieur du corps de la femelle.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Diversification et évolution des êtres vivants",
        "cards": [
          [
            "Qu'est-ce qu'un fossile ?",
            "Une trace d'un être vivant du passé conservée dans les roches.",
            "college",
            "4e"
          ],
          [
            "Comment représente-t-on les liens de parenté entre espèces ?",
            "Par un arbre de parenté.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Le système nerveux et les réflexes",
        "cards": [
          [
            "Quelle est la cellule du système nerveux ?",
            "Le neurone.",
            "college",
            "4e"
          ],
          [
            "Décris le trajet d'un réflexe.",
            "Stimulus → récepteur → nerf sensitif → moelle épinière → nerf moteur → muscle effecteur.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Effort physique et système cardiovasculaire",
        "cards": [
          [
            "Que deviennent le rythme cardiaque et la respiration pendant un effort ?",
            "Ils augmentent pour apporter plus de dioxygène et de nutriments aux muscles.",
            "college",
            "4e"
          ],
          [
            "Quel organe propulse le sang dans le corps ?",
            "Le cœur.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · La Terre et les risques géologiques",
        "cards": [
          [
            "Pourquoi les séismes et volcans sont-ils concentrés à certains endroits ?",
            "Parce qu'ils se situent aux frontières des plaques tectoniques.",
            "college",
            "4e"
          ],
          [
            "Qu'est-ce qu'une construction parasismique ?",
            "Un bâtiment conçu pour résister aux secousses sismiques.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "3e · Diversité et stabilité génétique",
        "cards": [
          [
            "Qu'est-ce qu'un allèle ?",
            "Une version d'un gène.",
            "college",
            "3e"
          ],
          [
            "Quelle est l'origine de la diversité génétique des individus ?",
            "Le brassage génétique lors de la reproduction sexuée et les mutations.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Reproduction sexuée et hérédité",
        "cards": [
          [
            "Combien de chromosomes possède une cellule humaine ?",
            "46 chromosomes, soit 23 paires.",
            "college",
            "3e"
          ],
          [
            "Qu'est-ce que le phénotype ?",
            "L'ensemble des caractères observables d'un individu.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Le système immunitaire et les vaccins",
        "cards": [
          [
            "Quelle est la différence entre immunité innée et adaptative ?",
            "L'innée est rapide et non spécifique (phagocytose) ; l'adaptative est plus lente, spécifique et garde une mémoire.",
            "college",
            "3e"
          ],
          [
            "Comment agit un vaccin ?",
            "Il stimule le système immunitaire pour produire des anticorps et une mémoire immunitaire sans provoquer la maladie.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Nutrition des végétaux et photosynthèse",
        "cards": [
          [
            "Quels sont les besoins d'une plante chlorophyllienne pour fabriquer sa matière organique ?",
            "L'eau, les sels minéraux, le dioxyde de carbone et la lumière.",
            "college",
            "3e"
          ],
          [
            "Quels sont les produits de la photosynthèse ?",
            "De la matière organique (glucose, amidon) et du dioxygène.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Planète Terre et activités humaines",
        "cards": [
          [
            "Qu'est-ce que le développement durable ?",
            "Un développement qui répond aux besoins du présent sans compromettre ceux des générations futures.",
            "college",
            "3e"
          ],
          [
            "Cite trois actions pour réduire l'impact humain sur l'environnement.",
            "Économiser l'énergie, trier/recycler et utiliser les transports en commun ou doux.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "2nde · Biodiversité et organisation du vivant",
        "cards": [
          [
            "Quelles sont les trois échelles de la biodiversité ?",
            "La diversité des espèces, des gènes et des écosystèmes.",
            "lycee",
            "2nde"
          ],
          [
            "Qu'est-ce qu'un arbre de parenté ?",
            "Un schéma qui représente les relations de parenté entre êtres vivants.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Écosystèmes : flux de matière et d'énergie",
        "cards": [
          [
            "Qu'est-ce qu'un service écosystémique ?",
            "Un bénéfice que les humains retirent du fonctionnement des écosystèmes.",
            "lycee",
            "2nde"
          ],
          [
            "Quelle est la source principale d'énergie d'un écosystème ?",
            "L'énergie solaire.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Corps humain : nutrition et reproduction",
        "cards": [
          [
            "Quels sont les principaux nutriments nécessaires à l'organisme ?",
            "Glucides, lipides, protéines, vitamines et minéraux.",
            "lycee",
            "2nde"
          ],
          [
            "Où se produit la fécondation chez la femme ?",
            "Dans les trompes (utérines).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Information génétique et mutations",
        "cards": [
          [
            "Qu'est-ce qu'une mutation ?",
            "Une modification de la séquence de l'ADN.",
            "lycee",
            "2nde"
          ],
          [
            "Pourquoi les mutations sont-elles importantes pour l'évolution ?",
            "Elles créent de la diversité génétique sur laquelle peut agir la sélection naturelle.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · La Terre et les risques naturels",
        "cards": [
          [
            "Où se localisent principalement les séismes et les volcans ?",
            "Aux frontières des plaques tectoniques.",
            "lycee",
            "2nde"
          ],
          [
            "Que signifie « prévention des risques » ?",
            "L'ensemble des mesures pour réduire les conséquences des aléas naturels.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "1re · La Terre, les êtres vivants et l'énergie",
        "cards": [
          [
            "Quelle est la source d'énergie principale des écosystèmes ?",
            "L'énergie solaire.",
            "lycee",
            "1re"
          ],
          [
            "Quel est le rôle des décomposeurs dans un écosystème ?",
            "Ils recyclent la matière organique morte en matière minérale.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Reproduction sexuée et brassage génétique",
        "cards": [
          [
            "Quel est le résultat de la méiose ?",
            "Quatre cellules filles haploïdes (gamètes) avec la moitié des chromosomes.",
            "lycee",
            "1re"
          ],
          [
            "Quelles sont les deux sources principales de la diversité génétique lors de la reproduction sexuée ?",
            "Le brassage génétique (méiose) et la fécondation aléatoire.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Le système immunitaire",
        "cards": [
          [
            "Quelle est la différence entre immunité innée et immunité adaptative ?",
            "L'innée est rapide et non spécifique ; l'adaptative est plus lente, spécifique et possède une mémoire.",
            "lycee",
            "1re"
          ],
          [
            "Quel type de lymphocytes produit les anticorps ?",
            "Les lymphocytes B (différenciés en plasmocytes).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Géologie : une planète active",
        "cards": [
          [
            "Quelles sont les trois limites de plaques tectoniques ?",
            "Divergence, convergence et coulissage (faille transformante).",
            "lycee",
            "1re"
          ],
          [
            "Qu'est-ce que le métamorphisme ?",
            "La transformation à l'état solide de roches soumises à de fortes pressions et températures.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Écologie et développement durable",
        "cards": [
          [
            "Cite trois services rendus par les écosystèmes.",
            "Nourriture, eau potable et régulation du climat (ou pollinisation, matériaux).",
            "lycee",
            "1re"
          ],
          [
            "Cite deux menaces pesant sur la biodiversité.",
            "La destruction des habitats et le changement climatique (ou la pollution, la surexploitation).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "Terminale · Génétique et évolution",
        "cards": [
          [
            "Qu'est-ce que la sélection naturelle ?",
            "Le processus par lequel les individus les mieux adaptés à leur milieu se reproduisent davantage, modifiant les fréquences alléliques.",
            "lycee",
            "Terminale"
          ],
          [
            "Comment se forme une nouvelle espèce ?",
            "Par isolement reproducteur et accumulation de différences génétiques entre populations (spéciation).",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · La plante domestiquée et l'agroécologie",
        "cards": [
          [
            "Qu'est-ce que la sélection artificielle ?",
            "Le choix par l'homme des individus/plantes présentant des caractères jugés utiles pour la reproduction.",
            "lycee",
            "Terminale"
          ],
          [
            "Cite deux principes de l'agroécologie.",
            "Réduire les pesticides et diversifier les cultures (ou préserver les sols, la biodiversité).",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Climat et variations climatiques",
        "cards": [
          [
            "Quels sont les principaux facteurs naturels des variations climatiques ?",
            "Les paramètres astronomiques, l'effet de serre, les courants océaniques et l'activité volcanique.",
            "lycee",
            "Terminale"
          ],
          [
            "Quelle est la différence entre atténuation et adaptation ?",
            "Atténuer : réduire les causes du changement climatique ; s'adapter : limiter ses conséquences.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Système nerveux et cerveau",
        "cards": [
          [
            "Qu'est-ce qu'une synapse ?",
            "La zone de communication entre deux neurones où le signal est transmis par des neurotransmetteurs.",
            "lycee",
            "Terminale"
          ],
          [
            "Quelle est la particularité du cortex cérébral ?",
            "C'est le siège des fonctions supérieures : perception, mémoire, langage, décision.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Écosystèmes et changements globaux",
        "cards": [
          [
            "Qu'est-ce que la résilience d'un écosystème ?",
            "Sa capacité à résister aux perturbations et à retrouver son fonctionnement après un choc.",
            "lycee",
            "Terminale"
          ],
          [
            "Cite deux actions de conservation de la biodiversité.",
            "Créer des aires protégées et restaurer les habitats (ou réduire les pollutions).",
            "lycee",
            "Terminale"
          ]
        ]
      }
    ]
  },
  {
    "name": "Physique-Chimie",
    "subject": "Physique-Chimie",
    "subdecks": [
      {
        "name": "Physique",
        "cards": [
          [
            "Formule de la vitesse",
            "v = d ÷ t",
            "college"
          ],
          [
            "Poids d'un objet",
            "P = m × g",
            "college"
          ],
          [
            "Loi d'Ohm",
            "U = R × I",
            "college"
          ],
          [
            "Énergie cinétique",
            "Ec = 1/2 × m × v²",
            "college"
          ],
          [
            "Énergie potentielle de pesanteur",
            "Ep = m × g × h",
            "college"
          ],
          [
            "Puissance électrique",
            "P = U × I",
            "college"
          ],
          [
            "Loi des mailles",
            "La somme des tensions le long d'une maille est nulle.",
            "college"
          ],
          [
            "Loi des nœuds",
            "La somme des intensités qui arrivent à un nœud est égale à la somme de celles qui en repartent.",
            "college"
          ],
          [
            "Fréquence et période",
            "f = 1 ÷ T",
            "college"
          ],
          [
            "Vitesse de la lumière dans le vide",
            "Environ 300 000 km/s.",
            "college"
          ],
          [
            "Vitesse du son dans l'air",
            "Environ 340 m/s.",
            "college"
          ],
          [
            "Loi de la gravitation universelle",
            "F = G × (m₁ × m₂) ÷ d²",
            "lycee"
          ],
          [
            "Principe d'inertie",
            "Un objet immobile reste immobile et un objet en mouvement reste en mouvement si les forces qui s'exercent sur lui se compensent.",
            "lycee"
          ],
          [
            "Énergie et puissance",
            "E = P × t",
            "college"
          ]
        ]
      },
      {
        "name": "Chimie",
        "cards": [
          [
            "Molécule d'eau",
            "H₂O",
            "college"
          ],
          [
            "Symbole du fer",
            "Fe",
            "college"
          ],
          [
            "Symbole du sodium",
            "Na",
            "college"
          ],
          [
            "Atome",
            "Constitué d'un noyau (protons et neutrons) et d'électrons.",
            "college"
          ],
          [
            "Ion",
            "Atome ou groupe d'atomes qui a gagné ou perdu des électrons.",
            "college"
          ],
          [
            "Réaction chimique",
            "Transformation au cours de laquelle des réactifs deviennent des produits.",
            "lycee"
          ],
          [
            "Acide",
            "Espèce chimique qui libère des ions H⁺ dans l'eau.",
            "lycee"
          ],
          [
            "Base",
            "Espèce chimique qui capte des ions H⁺ dans l'eau.",
            "lycee"
          ],
          [
            "pH neutre",
            "pH = 7",
            "college"
          ],
          [
            "Conservation de la masse",
            "Lors d'une réaction chimique, la masse des réactifs consommés est égale à celle des produits formés.",
            "college"
          ],
          [
            "Tableau périodique",
            "Tableau qui classe les éléments chimiques par numéro atomique croissant.",
            "college"
          ],
          [
            "Mélange homogène",
            "Mélange dont on ne distingue pas les constituants à l'œil nu.",
            "college"
          ],
          [
            "Mélange hétérogène",
            "Mélange dont on distingue au moins deux constituants à l'œil nu.",
            "college"
          ],
          [
            "Dioxyde de carbone",
            "CO₂",
            "college"
          ],
          [
            "Chlorure de sodium",
            "NaCl",
            "college"
          ],
          [
            "Mole",
            "Quantité de matière contenant 6,02 × 10²³ entités (nombre d'Avogadro).",
            "lycee"
          ]
        ]
      },
      {
        "name": "Unités et grandeurs",
        "cards": [
          [
            "Unité de l'intensité électrique",
            "L'ampère (A)",
            "college"
          ],
          [
            "Unité de la tension électrique",
            "Le volt (V)",
            "college"
          ],
          [
            "Unité de la résistance électrique",
            "L'ohm (Ω)",
            "college"
          ],
          [
            "Unité de l'énergie",
            "Le joule (J)",
            "college"
          ],
          [
            "Unité de la puissance",
            "Le watt (W)",
            "college"
          ],
          [
            "Unité de la force",
            "Le newton (N)",
            "college"
          ],
          [
            "Unité de la masse",
            "Le kilogramme (kg)",
            "college"
          ],
          [
            "Unité du volume",
            "Le mètre cube (m³) ou le litre (L)",
            "college"
          ],
          [
            "Unité de la température",
            "Le kelvin (K) ou le degré Celsius (°C)",
            "college"
          ],
          [
            "Unité de la fréquence",
            "Le hertz (Hz)",
            "college"
          ],
          [
            "Unité de la masse volumique",
            "Le kilogramme par mètre cube (kg/m³)",
            "college"
          ]
        ]
      },
      {
        "name": "Atomes",
        "cards": [
          [
            "1",
            "H Hydrogène",
            "college"
          ],
          [
            "2",
            "He Hélium",
            "college"
          ],
          [
            "3",
            "Li Lithium",
            "college"
          ],
          [
            "4",
            "Be Béryllium",
            "college"
          ],
          [
            "5",
            "B Bore",
            "college"
          ],
          [
            "6",
            "C Carbone",
            "college"
          ],
          [
            "7",
            "N Azote",
            "college"
          ],
          [
            "8",
            "O Oxygène",
            "college"
          ],
          [
            "9",
            "F Fluor",
            "college"
          ],
          [
            "10",
            "Ne Néon",
            "college"
          ],
          [
            "11",
            "Na Sodium",
            "college"
          ],
          [
            "12",
            "Mg Magnésium",
            "college"
          ],
          [
            "13",
            "Al Aluminium",
            "college"
          ],
          [
            "14",
            "Si Silicium",
            "college"
          ],
          [
            "15",
            "P Phosphore",
            "college"
          ],
          [
            "16",
            "S Soufre",
            "college"
          ],
          [
            "17",
            "Cl Chlore",
            "college"
          ],
          [
            "18",
            "Ar Argon",
            "college"
          ],
          [
            "19",
            "K Potassium",
            "college"
          ],
          [
            "20",
            "Ca Calcium",
            "college"
          ],
          [
            "21",
            "Sc Scandium",
            "college"
          ],
          [
            "22",
            "Ti Titane",
            "college"
          ],
          [
            "23",
            "V Vanadium",
            "college"
          ],
          [
            "24",
            "Cr Chrome",
            "college"
          ],
          [
            "25",
            "Mn Manganèse",
            "college"
          ],
          [
            "26",
            "Fe Fer",
            "college"
          ],
          [
            "27",
            "Co Cobalt",
            "college"
          ],
          [
            "28",
            "Ni Nickel",
            "college"
          ],
          [
            "29",
            "Cu Cuivre",
            "college"
          ],
          [
            "30",
            "Zn Zinc",
            "college"
          ],
          [
            "31",
            "Ga Gallium",
            "college"
          ],
          [
            "32",
            "Ge Germanium",
            "college"
          ],
          [
            "33",
            "As Arsenic",
            "college"
          ],
          [
            "34",
            "Se Sélénium",
            "college"
          ],
          [
            "35",
            "Br Brome",
            "college"
          ],
          [
            "36",
            "Kr Krypton",
            "college"
          ],
          [
            "37",
            "Rb Rubidium",
            "lycee"
          ],
          [
            "38",
            "Sr Strontium",
            "lycee"
          ],
          [
            "39",
            "Y Yttrium",
            "lycee"
          ],
          [
            "40",
            "Zr Zirconium",
            "lycee"
          ],
          [
            "41",
            "Nb Niobium",
            "lycee"
          ],
          [
            "42",
            "Mo Molybdène",
            "lycee"
          ],
          [
            "43",
            "Tc Technétium",
            "lycee"
          ],
          [
            "44",
            "Ru Ruthénium",
            "lycee"
          ],
          [
            "45",
            "Rh Rhodium",
            "lycee"
          ],
          [
            "46",
            "Pd Palladium",
            "lycee"
          ],
          [
            "47",
            "Ag Argent",
            "lycee"
          ],
          [
            "48",
            "Cd Cadmium",
            "lycee"
          ],
          [
            "49",
            "In Indium",
            "lycee"
          ],
          [
            "50",
            "Sn Étain",
            "lycee"
          ],
          [
            "51",
            "Sb Antimoine",
            "lycee"
          ],
          [
            "52",
            "Te Tellure",
            "lycee"
          ],
          [
            "53",
            "I Iode",
            "lycee"
          ],
          [
            "54",
            "Xe Xénon",
            "lycee"
          ],
          [
            "55",
            "Cs Césium",
            "lycee"
          ],
          [
            "56",
            "Ba Baryum",
            "lycee"
          ],
          [
            "57",
            "La Lanthane",
            "lycee"
          ],
          [
            "58",
            "Ce Cérium",
            "lycee"
          ],
          [
            "59",
            "Pr Praséodyme",
            "lycee"
          ],
          [
            "60",
            "Nd Néodyme",
            "lycee"
          ],
          [
            "61",
            "Pm Prométhium",
            "lycee"
          ],
          [
            "62",
            "Sm Samarium",
            "lycee"
          ],
          [
            "63",
            "Eu Europium",
            "lycee"
          ],
          [
            "64",
            "Gd Gadolinium",
            "lycee"
          ],
          [
            "65",
            "Tb Terbium",
            "lycee"
          ],
          [
            "66",
            "Dy Dysprosium",
            "lycee"
          ],
          [
            "67",
            "Ho Holmium",
            "lycee"
          ],
          [
            "68",
            "Er Erbium",
            "lycee"
          ],
          [
            "69",
            "Tm Thulium",
            "lycee"
          ],
          [
            "70",
            "Yb Ytterbium",
            "lycee"
          ],
          [
            "71",
            "Lu Lutécium",
            "lycee"
          ],
          [
            "72",
            "Hf Hafnium",
            "lycee"
          ],
          [
            "73",
            "Ta Tantale",
            "lycee"
          ],
          [
            "74",
            "W Tungstène",
            "lycee"
          ],
          [
            "75",
            "Re Rhénium",
            "lycee"
          ],
          [
            "76",
            "Os Osmium",
            "lycee"
          ],
          [
            "77",
            "Ir Iridium",
            "lycee"
          ],
          [
            "78",
            "Pt Platine",
            "lycee"
          ],
          [
            "79",
            "Au Or",
            "lycee"
          ],
          [
            "80",
            "Hg Mercure",
            "lycee"
          ],
          [
            "81",
            "Tl Thallium",
            "lycee"
          ],
          [
            "82",
            "Pb Plomb",
            "lycee"
          ],
          [
            "83",
            "Bi Bismuth",
            "lycee"
          ],
          [
            "84",
            "Po Polonium",
            "lycee"
          ],
          [
            "85",
            "At Astate",
            "lycee"
          ],
          [
            "86",
            "Rn Radon",
            "lycee"
          ],
          [
            "87",
            "Fr Francium",
            "lycee"
          ],
          [
            "88",
            "Ra Radium",
            "lycee"
          ],
          [
            "89",
            "Ac Actinium",
            "lycee"
          ],
          [
            "90",
            "Th Thorium",
            "lycee"
          ],
          [
            "91",
            "Pa Protactinium",
            "lycee"
          ],
          [
            "92",
            "U Uranium",
            "lycee"
          ],
          [
            "93",
            "Np Neptunium",
            "lycee"
          ],
          [
            "94",
            "Pu Plutonium",
            "lycee"
          ],
          [
            "95",
            "Am Américium",
            "lycee"
          ],
          [
            "96",
            "Cm Curium",
            "lycee"
          ],
          [
            "97",
            "Bk Berkélium",
            "lycee"
          ],
          [
            "98",
            "Cf Californium",
            "lycee"
          ],
          [
            "99",
            "Es Einsteinium",
            "lycee"
          ],
          [
            "100",
            "Fm Fermium",
            "lycee"
          ],
          [
            "101",
            "Md Mendélévium",
            "lycee"
          ],
          [
            "102",
            "No Nobélium",
            "lycee"
          ],
          [
            "103",
            "Lr Lawrencium",
            "lycee"
          ],
          [
            "104",
            "Rf Rutherfordium",
            "lycee"
          ],
          [
            "105",
            "Db Dubnium",
            "lycee"
          ],
          [
            "106",
            "Sg Seaborgium",
            "lycee"
          ],
          [
            "107",
            "Bh Bohrium",
            "lycee"
          ],
          [
            "108",
            "Hs Hassium",
            "lycee"
          ],
          [
            "109",
            "Mt Meitnerium",
            "lycee"
          ],
          [
            "110",
            "Ds Darmstadtium",
            "lycee"
          ],
          [
            "111",
            "Rg Roentgenium",
            "lycee"
          ],
          [
            "112",
            "Cn Copernicium",
            "lycee"
          ],
          [
            "113",
            "Nh Nihonium",
            "lycee"
          ],
          [
            "114",
            "Fl Flérovium",
            "lycee"
          ],
          [
            "115",
            "Mc Moscovium",
            "lycee"
          ],
          [
            "116",
            "Lv Livermorium",
            "lycee"
          ],
          [
            "117",
            "Ts Tennesse",
            "lycee"
          ],
          [
            "118",
            "Og Oganesson",
            "lycee"
          ]
        ]
      },
      {
        "name": "6e · L'eau et les mélanges",
        "cards": [
          [
            "Quelle est la différence entre mélange homogène et hétérogène ?",
            "Dans un mélange homogène on ne distingue pas les constituants, dans un mélange hétérogène oui.",
            "college",
            "6e"
          ],
          [
            "Quelle technique permet de séparer l'eau et le sable ?",
            "La décantation puis la filtration.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Les changements d'état de l'eau",
        "cards": [
          [
            "À quelle température l'eau pure bout-elle ?",
            "À 100 °C (sous pression atmosphérique normale).",
            "college",
            "6e"
          ],
          [
            "Comment appelle-t-on le passage de liquide à solide ?",
            "La solidification.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Les circuits électriques",
        "cards": [
          [
            "Qu'est-ce qu'un circuit en série ?",
            "Un circuit où les composants sont reliés sur un seul chemin : le courant est le même partout.",
            "college",
            "6e"
          ],
          [
            "Cite deux matériaux isolants.",
            "Le plastique et le bois sec (ou le verre).",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Les énergies et leurs transformations",
        "cards": [
          [
            "Cite trois sources d'énergie renouvelables.",
            "Solaire, éolien et hydraulique (ou biomasse, géothermie).",
            "college",
            "6e"
          ],
          [
            "Quelle transformation a lieu dans un panneau solaire photovoltaïque ?",
            "L'énergie lumineuse est transformée en énergie électrique.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · La lumière et les ombres",
        "cards": [
          [
            "Comment la lumière se propage-t-elle ?",
            "En ligne droite dans un milieu homogène.",
            "college",
            "6e"
          ],
          [
            "Quelle est la différence entre ombre propre et ombre portée ?",
            "L'ombre propre est sur l'objet, l'ombre portée est projetée sur une surface derrière lui.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "5e · Masse, volume et masse volumique",
        "cards": [
          [
            "Quelle est la formule de la masse volumique ?",
            "ρ = m / V.",
            "college",
            "5e"
          ],
          [
            "Que vaut la masse volumique de l'eau en g/cm³ ?",
            "Environ 1 g/cm³.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Particules et états de la matière",
        "cards": [
          [
            "Comment sont disposées les particules dans un solide ?",
            "Elles sont rangées, compactes et peu mobiles.",
            "college",
            "5e"
          ],
          [
            "Pourquoi une odeur se diffuse-t-elle dans une pièce ?",
            "Parce que les particules du gaz sont très mobiles et se déplacent.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · L'air et ses propriétés",
        "cards": [
          [
            "Quels sont les deux principaux gaz de l'air ?",
            "Le diazote (environ 78 %) et le dioxygène (environ 21 %).",
            "college",
            "5e"
          ],
          [
            "Pourquoi l'air est-il pesant ?",
            "Parce qu'il est constitué de matière (gaz) et exerce une pression sur tout ce qui l'entoure.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Circuits en série et en dérivation",
        "cards": [
          [
            "Que se passe-t-il si une lampe grille dans un circuit en série ?",
            "Tout le circuit s'éteint car le circuit est ouvert.",
            "college",
            "5e"
          ],
          [
            "Quelle est la particularité d'un circuit en dérivation ?",
            "Plusieurs branches fonctionnent indépendamment et la tension est la même à leurs bornes.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Énergies : sources et conversions",
        "cards": [
          [
            "Cite trois sources d'énergie non renouvelables.",
            "Le charbon, le pétrole et le gaz naturel (ou l'uranium).",
            "college",
            "5e"
          ],
          [
            "Quelle conversion a lieu dans une lampe ?",
            "Énergie électrique → énergie lumineuse (et un peu de chaleur).",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "4e · L'air, les molécules et les atomes",
        "cards": [
          [
            "Quels sont les deux gaz principaux de l'air ?",
            "Le diazote (78 %) et le dioxygène (21 %).",
            "college",
            "4e"
          ],
          [
            "Que représente la formule H₂O ?",
            "Une molécule d'eau formée de 2 atomes d'hydrogène et 1 atome d'oxygène.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Transformations chimiques et conservation",
        "cards": [
          [
            "Quelle loi vérifie-t-on lors d'une transformation chimique ?",
            "La conservation de la masse (et des atomes).",
            "college",
            "4e"
          ],
          [
            "Quels sont les réactifs dans C + O₂ → CO₂ ?",
            "Le carbone (C) et le dioxygène (O₂).",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Électricité : tension et intensité",
        "cards": [
          [
            "Comment branche-t-on un ampèremètre ?",
            "En série dans le circuit.",
            "college",
            "4e"
          ],
          [
            "Dans un circuit en série, que vaut l'intensité dans les différentes branches ?",
            "Elle est la même partout (circuit à une seule branche).",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Mouvement, vitesse et sécurité routière",
        "cards": [
          [
            "Quelle est la formule de la vitesse ?",
            "v = d / t (distance divisée par durée).",
            "college",
            "4e"
          ],
          [
            "De quoi dépend la distance d'arrêt d'un véhicule ?",
            "De la vitesse, du temps de réaction et de l'efficacité du freinage (état de la route, des pneus...).",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Énergies et transformations",
        "cards": [
          [
            "Que signifie « l'énergie se conserve » ?",
            "L'énergie ne peut être ni créée ni détruite : elle se transforme ou se transfère.",
            "college",
            "4e"
          ],
          [
            "Cite deux sources d'énergie renouvelables.",
            "Le solaire et l'éolien (ou l'hydraulique, la biomasse).",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "3e · Atomes, ions et molécules",
        "cards": [
          [
            "Quelle est la charge d'un atome ?",
            "Nulle (neutre) : il possède autant de protons que d'électrons.",
            "college",
            "3e"
          ],
          [
            "Quelle est la différence entre un cation et un anion ?",
            "Le cation est chargé positivement (perte d'électrons), l'anion négativement (gain d'électrons).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Transformations chimiques et pH",
        "cards": [
          [
            "Que se passe-t-il lors d'une transformation chimique ?",
            "Les réactifs sont consommés et des produits sont formés, avec conservation de la masse et des atomes.",
            "college",
            "3e"
          ],
          [
            "Une solution de pH 3 est-elle acide ou basique ?",
            "Acide (pH < 7).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Tension, intensité, résistance et loi d'Ohm",
        "cards": [
          [
            "Que dit la loi d'Ohm ?",
            "U = R × I : la tension est égale à la résistance multipliée par l'intensité.",
            "college",
            "3e"
          ],
          [
            "Quelle est la puissance d'un appareil sous 230 V parcouru par 2 A ?",
            "P = U × I = 230 × 2 = 460 W.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Mouvement, vitesse et énergie",
        "cards": [
          [
            "Quelle est la formule de l'énergie cinétique ?",
            "Ec = ½ × m × v².",
            "college",
            "3e"
          ],
          [
            "Que se passe-t-il pour l'énergie cinétique si la vitesse double ?",
            "Elle est multipliée par 4 (car v est au carré).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Énergie électrique et économies",
        "cards": [
          [
            "Quelle énergie est transformée dans une centrale hydraulique ?",
            "L'énergie mécanique de l'eau en énergie électrique.",
            "college",
            "3e"
          ],
          [
            "Cite deux gestes pour économiser l'électricité.",
            "Éteindre les appareils en veille et utiliser des lampes basse consommation.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "2nde · Description du mouvement",
        "cards": [
          [
            "Qu'est-ce qu'un référentiel ?",
            "L'objet par rapport auquel on étudie le mouvement.",
            "lycee",
            "2nde"
          ],
          [
            "Convertir 72 km/h en m/s.",
            "72 ÷ 3,6 = 20 m/s.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Forces et principe d'inertie",
        "cards": [
          [
            "Énoncer le principe d'inertie.",
            "Si les forces exercées sur un objet se compensent, il est immobile ou en mouvement rectiligne uniforme.",
            "lycee",
            "2nde"
          ],
          [
            "Quel est le poids d'un objet de 2 kg sur Terre (g ≈ 9,8 N/kg) ?",
            "P = 2 × 9,8 = 19,6 N.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Lumière et lentilles minces",
        "cards": [
          [
            "Qu'est-ce que la réfraction ?",
            "Le changement de direction d'un rayon lumineux lorsqu'il passe d'un milieu à un autre.",
            "lycee",
            "2nde"
          ],
          [
            "Quelle lentille est utilisée pour corriger la myopie ?",
            "Une lentille divergente.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Solutions et concentration",
        "cards": [
          [
            "Quelle est la formule de la concentration massique ?",
            "C = m / V.",
            "lycee",
            "2nde"
          ],
          [
            "Que vaut C₂ si on dilue 10 mL de solution à 2 g/L dans 90 mL d'eau (V₂ = 100 mL) ?",
            "C₁V₁ = C₂V₂ → 2 × 10 = C₂ × 100 → C₂ = 0,2 g/L.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Transformations chimiques et réactif limitant",
        "cards": [
          [
            "Que fait-on pour équilibrer une équation chimique ?",
            "On ajuste les coefficients stœchiométriques pour avoir le même nombre d'atomes de chaque élément de part et d'autre.",
            "lycee",
            "2nde"
          ],
          [
            "Qu'est-ce que le réactif limitant ?",
            "Le réactif entièrement consommé en premier, qui limite la quantité de produit formé.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "1re · Mouvement et forces : deuxième loi de Newton",
        "cards": [
          [
            "Énoncer la deuxième loi de Newton.",
            "Σ F = m × a : la somme des forces exercées sur un objet est égale à sa masse fois son accélération.",
            "lycee",
            "1re"
          ],
          [
            "Quelle est l'accélération d'un objet en chute libre sans frottements ?",
            "g ≈ 9,8 m/s² vers le bas.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Travail, énergie et conservation",
        "cards": [
          [
            "Quelle est la formule du travail d'une force constante ?",
            "W = F × d × cos(α).",
            "lycee",
            "1re"
          ],
          [
            "Que se passe-t-il pour l'énergie mécanique en présence de frottements ?",
            "Elle diminue et se dissipe en chaleur.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Lumière et spectroscopie",
        "cards": [
          [
            "Qu'est-ce qu'un spectre de raies d'émission ?",
            "Un spectre composé de raies colorées caractéristiques des éléments chimiques présents dans la source.",
            "lycee",
            "1re"
          ],
          [
            "Que dit la loi de Snell-Descartes pour la réfraction ?",
            "n₁ sin(i₁) = n₂ sin(i₂).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Structure et propriétés des molécules",
        "cards": [
          [
            "Qu'est-ce qu'une liaison covalente ?",
            "La mise en commun d'électrons entre deux atomes.",
            "lycee",
            "1re"
          ],
          [
            "Pourquoi la molécule d'eau est-elle polaire ?",
            "Parce que la molécule est coudée et que l'oxygène attire davantage les électrons (différence d'électronégativité).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Transformations chimiques et avancement",
        "cards": [
          [
            "Comment identifie-t-on le réactif limitant ?",
            "C'est le réactif dont la quantité de matière s'annule en premier dans le tableau d'avancement.",
            "lycee",
            "1re"
          ],
          [
            "Quelle est la formule du rendement ?",
            "Rendement = quantité obtenue / quantité maximale théorique (souvent en %).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "Terminale · Thermodynamique et énergie chimique",
        "cards": [
          [
            "Comment reconnaît-on une réaction exothermique ?",
            "Elle libère de l'énergie : ΔH < 0 (la température du milieu augmente).",
            "lycee",
            "Terminale"
          ],
          [
            "Quelle est la formule de la chaleur échangée Q ?",
            "Q = m × c × ΔT.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Cinétique et équilibre chimique",
        "cards": [
          [
            "Quels facteurs augmentent la vitesse d'une réaction chimique ?",
            "La température, la concentration des réactifs, un catalyseur, la surface de contact.",
            "lycee",
            "Terminale"
          ],
          [
            "Que dit le principe de Le Chatelier ?",
            "Lorsqu'on perturbe un équilibre chimique, le système se déplace dans le sens qui s'oppose à la perturbation.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Ondes et signaux",
        "cards": [
          [
            "Quelle relation lie célérité, longueur d'onde et fréquence ?",
            "v = λ × f.",
            "lycee",
            "Terminale"
          ],
          [
            "Qu'est-ce que la diffraction ?",
            "Le changement de direction d'une onde lorsqu'elle rencontre un obstacle ou une ouverture de taille comparable à sa longueur d'onde.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Mécanique : mouvements et Newton",
        "cards": [
          [
            "Énoncer la deuxième loi de Newton.",
            "ΣF = m × a : la somme des forces est égale à la masse multipliée par l'accélération.",
            "lycee",
            "Terminale"
          ],
          [
            "Quelle est l'accélération d'un projectile en chute libre sans frottements ?",
            "g ≈ 9,8 m/s² vers le bas.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Chimie organique et synthèses",
        "cards": [
          [
            "Quel groupe caractéristique définit un acide carboxylique ?",
            "Le groupe carboxyle −COOH.",
            "lycee",
            "Terminale"
          ],
          [
            "Quels réactifs permettent de synthétiser un ester ?",
            "Un acide carboxylique et un alcool (estérification).",
            "lycee",
            "Terminale"
          ]
        ]
      }
    ]
  },
  {
    "name": "Capitales",
    "subject": "Culture générale",
    "category": "culture",
    "subdecks": [
      {
        "name": "Afrique",
        "cards": [
          [
            "Afrique du Sud",
            "Pretoria (administrative), Le Cap (législative), Bloemfontein (judiciaire)",
            "both"
          ],
          [
            "Algérie",
            "Alger",
            "both"
          ],
          [
            "Angola",
            "Luanda",
            "both"
          ],
          [
            "Bénin",
            "Porto-Novo",
            "both"
          ],
          [
            "Botswana",
            "Gaborone",
            "both"
          ],
          [
            "Burkina Faso",
            "Ouagadougou",
            "both"
          ],
          [
            "Burundi",
            "Gitega",
            "both"
          ],
          [
            "Cabo Verde",
            "Praia",
            "both"
          ],
          [
            "Cameroun",
            "Yaoundé",
            "both"
          ],
          [
            "République centrafricaine",
            "Bangui",
            "both"
          ],
          [
            "Comores",
            "Moroni",
            "both"
          ],
          [
            "Congo",
            "Brazzaville",
            "both"
          ],
          [
            "République démocratique du Congo",
            "Kinshasa",
            "both"
          ],
          [
            "Côte d'Ivoire",
            "Yamoussoukro",
            "both"
          ],
          [
            "Djibouti",
            "Djibouti",
            "both"
          ],
          [
            "Égypte",
            "Le Caire",
            "both"
          ],
          [
            "Érythrée",
            "Asmara",
            "both"
          ],
          [
            "Eswatini",
            "Mbabane (administrative), Lobamba (royale et législative)",
            "both"
          ],
          [
            "Éthiopie",
            "Addis-Abeba",
            "both"
          ],
          [
            "Gabon",
            "Libreville",
            "both"
          ],
          [
            "Gambie",
            "Banjul",
            "both"
          ],
          [
            "Ghana",
            "Accra",
            "both"
          ],
          [
            "Guinée",
            "Conakry",
            "both"
          ],
          [
            "Guinée-Bissau",
            "Bissau",
            "both"
          ],
          [
            "Guinée équatoriale",
            "Malabo",
            "both"
          ],
          [
            "Kenya",
            "Nairobi",
            "both"
          ],
          [
            "Lesotho",
            "Maseru",
            "both"
          ],
          [
            "Libéria",
            "Monrovia",
            "both"
          ],
          [
            "Libye",
            "Tripoli",
            "both"
          ],
          [
            "Madagascar",
            "Antananarivo",
            "both"
          ],
          [
            "Malawi",
            "Lilongwe",
            "both"
          ],
          [
            "Mali",
            "Bamako",
            "both"
          ],
          [
            "Maroc",
            "Rabat",
            "both"
          ],
          [
            "Maurice",
            "Port-Louis",
            "both"
          ],
          [
            "Mauritanie",
            "Nouakchott",
            "both"
          ],
          [
            "Mozambique",
            "Maputo",
            "both"
          ],
          [
            "Namibie",
            "Windhoek",
            "both"
          ],
          [
            "Niger",
            "Niamey",
            "both"
          ],
          [
            "Nigéria",
            "Abuja",
            "both"
          ],
          [
            "Ouganda",
            "Kampala",
            "both"
          ],
          [
            "Rwanda",
            "Kigali",
            "both"
          ],
          [
            "Sao Tomé-et-Principe",
            "São Tomé",
            "both"
          ],
          [
            "Sénégal",
            "Dakar",
            "both"
          ],
          [
            "Seychelles",
            "Victoria",
            "both"
          ],
          [
            "Sierra Leone",
            "Freetown",
            "both"
          ],
          [
            "Somalie",
            "Mogadiscio",
            "both"
          ],
          [
            "Soudan",
            "Khartoum",
            "both"
          ],
          [
            "Soudan du Sud",
            "Djouba",
            "both"
          ],
          [
            "République-Unie de Tanzanie",
            "Dodoma",
            "both"
          ],
          [
            "Tchad",
            "N'Djaména",
            "both"
          ],
          [
            "Togo",
            "Lomé",
            "both"
          ],
          [
            "Tunisie",
            "Tunis",
            "both"
          ],
          [
            "Zambie",
            "Lusaka",
            "both"
          ],
          [
            "Zimbabwe",
            "Harare",
            "both"
          ]
        ]
      },
      {
        "name": "Amérique du Nord",
        "cards": [
          [
            "Antigua-et-Barbuda",
            "Saint John's",
            "both"
          ],
          [
            "Bahamas",
            "Nassau",
            "both"
          ],
          [
            "Barbade",
            "Bridgetown",
            "both"
          ],
          [
            "Belize",
            "Belmopan",
            "both"
          ],
          [
            "Canada",
            "Ottawa",
            "both"
          ],
          [
            "Costa Rica",
            "San José",
            "both"
          ],
          [
            "Cuba",
            "La Havane",
            "both"
          ],
          [
            "Dominique",
            "Roseau",
            "both"
          ],
          [
            "El Salvador",
            "San Salvador",
            "both"
          ],
          [
            "États-Unis d'Amérique",
            "Washington",
            "both"
          ],
          [
            "Grenade",
            "Saint-Georges",
            "both"
          ],
          [
            "Guatemala",
            "Guatemala",
            "both"
          ],
          [
            "Haïti",
            "Port-au-Prince",
            "both"
          ],
          [
            "Honduras",
            "Tegucigalpa",
            "both"
          ],
          [
            "Jamaïque",
            "Kingston",
            "both"
          ],
          [
            "Mexique",
            "Mexico",
            "both"
          ],
          [
            "Nicaragua",
            "Managua",
            "both"
          ],
          [
            "Panama",
            "Panama",
            "both"
          ],
          [
            "République dominicaine",
            "Saint-Domingue",
            "both"
          ],
          [
            "Saint-Kitts-et-Nevis",
            "Basseterre",
            "both"
          ],
          [
            "Sainte-Lucie",
            "Castries",
            "both"
          ],
          [
            "Saint-Vincent-et-les Grenadines",
            "Kingstown",
            "both"
          ],
          [
            "Trinité-et-Tobago",
            "Port-d'Espagne",
            "both"
          ]
        ]
      },
      {
        "name": "Amérique du Sud",
        "cards": [
          [
            "Argentine",
            "Buenos Aires",
            "both"
          ],
          [
            "Bolivie",
            "Sucre (constitutionnelle), La Paz (siège du gouvernement)",
            "both"
          ],
          [
            "Brésil",
            "Brasilia",
            "both"
          ],
          [
            "Chili",
            "Santiago",
            "both"
          ],
          [
            "Colombie",
            "Bogota",
            "both"
          ],
          [
            "Équateur",
            "Quito",
            "both"
          ],
          [
            "Guyana",
            "Georgetown",
            "both"
          ],
          [
            "Paraguay",
            "Asunción",
            "both"
          ],
          [
            "Pérou",
            "Lima",
            "both"
          ],
          [
            "Suriname",
            "Paramaribo",
            "both"
          ],
          [
            "Uruguay",
            "Montevideo",
            "both"
          ],
          [
            "Venezuela",
            "Caracas",
            "both"
          ]
        ]
      },
      {
        "name": "Asie",
        "cards": [
          [
            "Afghanistan",
            "Kaboul",
            "both"
          ],
          [
            "Arabie saoudite",
            "Riyad",
            "both"
          ],
          [
            "Arménie",
            "Erevan",
            "both"
          ],
          [
            "Azerbaïdjan",
            "Bakou",
            "both"
          ],
          [
            "Bahreïn",
            "Manama",
            "both"
          ],
          [
            "Bangladesh",
            "Dacca",
            "both"
          ],
          [
            "Bhoutan",
            "Thimphou",
            "both"
          ],
          [
            "Myanmar",
            "Naypyidaw",
            "both"
          ],
          [
            "Brunéi Darussalam",
            "Bandar Seri Begawan",
            "both"
          ],
          [
            "Cambodge",
            "Phnom Penh",
            "both"
          ],
          [
            "Chine",
            "Pékin",
            "both"
          ],
          [
            "République de Corée",
            "Séoul",
            "both"
          ],
          [
            "République populaire démocratique de Corée",
            "Pyongyang",
            "both"
          ],
          [
            "Émirats arabes unis",
            "Abou Dabi",
            "both"
          ],
          [
            "Géorgie",
            "Tbilissi",
            "both"
          ],
          [
            "Inde",
            "New Delhi",
            "both"
          ],
          [
            "Indonésie",
            "Jakarta",
            "both"
          ],
          [
            "Iran",
            "Téhéran",
            "both"
          ],
          [
            "Iraq",
            "Bagdad",
            "both"
          ],
          [
            "Israël",
            "Jérusalem",
            "both"
          ],
          [
            "Japon",
            "Tokyo",
            "both"
          ],
          [
            "Jordanie",
            "Amman",
            "both"
          ],
          [
            "Kazakhstan",
            "Astana",
            "both"
          ],
          [
            "Kirghizistan",
            "Bichkek",
            "both"
          ],
          [
            "Koweït",
            "Koweït",
            "both"
          ],
          [
            "Liban",
            "Beyrouth",
            "both"
          ],
          [
            "Malaisie",
            "Kuala Lumpur",
            "both"
          ],
          [
            "Maldives",
            "Malé",
            "both"
          ],
          [
            "Mongolie",
            "Oulan-Bator",
            "both"
          ],
          [
            "Népal",
            "Katmandou",
            "both"
          ],
          [
            "Oman",
            "Mascate",
            "both"
          ],
          [
            "Ouzbékistan",
            "Tachkent",
            "both"
          ],
          [
            "Pakistan",
            "Islamabad",
            "both"
          ],
          [
            "Philippines",
            "Manille",
            "both"
          ],
          [
            "Qatar",
            "Doha",
            "both"
          ],
          [
            "République arabe syrienne",
            "Damas",
            "both"
          ],
          [
            "République démocratique populaire lao",
            "Vientiane",
            "both"
          ],
          [
            "Singapour",
            "Singapour",
            "both"
          ],
          [
            "Sri Lanka",
            "Sri Jayawardenepura Kotte (officielle), Colombo (économique)",
            "both"
          ],
          [
            "Tadjikistan",
            "Douchanbé",
            "both"
          ],
          [
            "Thaïlande",
            "Bangkok",
            "both"
          ],
          [
            "Timor-Leste",
            "Dili",
            "both"
          ],
          [
            "Turkménistan",
            "Achgabat",
            "both"
          ],
          [
            "Türkiye",
            "Ankara",
            "both"
          ],
          [
            "Viet Nam",
            "Hanoï",
            "both"
          ],
          [
            "Yémen",
            "Sanaa",
            "both"
          ]
        ]
      },
      {
        "name": "Europe",
        "cards": [
          [
            "Albanie",
            "Tirana",
            "both"
          ],
          [
            "Allemagne",
            "Berlin",
            "both"
          ],
          [
            "Andorre",
            "Andorre-la-Vieille",
            "both"
          ],
          [
            "Autriche",
            "Vienne",
            "both"
          ],
          [
            "Bélarus",
            "Minsk",
            "both"
          ],
          [
            "Belgique",
            "Bruxelles",
            "both"
          ],
          [
            "Bosnie-Herzégovine",
            "Sarajevo",
            "both"
          ],
          [
            "Bulgarie",
            "Sofia",
            "both"
          ],
          [
            "Chypre",
            "Nicosie",
            "both"
          ],
          [
            "Croatie",
            "Zagreb",
            "both"
          ],
          [
            "Danemark",
            "Copenhague",
            "both"
          ],
          [
            "Espagne",
            "Madrid",
            "both"
          ],
          [
            "Estonie",
            "Tallinn",
            "both"
          ],
          [
            "Finlande",
            "Helsinki",
            "both"
          ],
          [
            "France",
            "Paris",
            "both"
          ],
          [
            "Grèce",
            "Athènes",
            "both"
          ],
          [
            "Hongrie",
            "Budapest",
            "both"
          ],
          [
            "Irlande",
            "Dublin",
            "both"
          ],
          [
            "Islande",
            "Reykjavik",
            "both"
          ],
          [
            "Italie",
            "Rome",
            "both"
          ],
          [
            "Lettonie",
            "Riga",
            "both"
          ],
          [
            "Liechtenstein",
            "Vaduz",
            "both"
          ],
          [
            "Lituanie",
            "Vilnius",
            "both"
          ],
          [
            "Luxembourg",
            "Luxembourg",
            "both"
          ],
          [
            "Macédoine du Nord",
            "Skopje",
            "both"
          ],
          [
            "Malte",
            "La Valette",
            "both"
          ],
          [
            "République de Moldova",
            "Chișinău",
            "both"
          ],
          [
            "Monaco",
            "Monaco",
            "both"
          ],
          [
            "Monténégro",
            "Podgorica",
            "both"
          ],
          [
            "Norvège",
            "Oslo",
            "both"
          ],
          [
            "Pays-Bas",
            "Amsterdam (capitale), La Haye (siège du gouvernement)",
            "both"
          ],
          [
            "Pologne",
            "Varsovie",
            "both"
          ],
          [
            "Portugal",
            "Lisbonne",
            "both"
          ],
          [
            "Tchéquie",
            "Prague",
            "both"
          ],
          [
            "Roumanie",
            "Bucarest",
            "both"
          ],
          [
            "Royaume-Uni de Grande-Bretagne et d'Irlande du Nord",
            "Londres",
            "both"
          ],
          [
            "Fédération de Russie",
            "Moscou",
            "both"
          ],
          [
            "Saint-Marin",
            "Saint-Marin",
            "both"
          ],
          [
            "Serbie",
            "Belgrade",
            "both"
          ],
          [
            "Slovaquie",
            "Bratislava",
            "both"
          ],
          [
            "Slovénie",
            "Ljubljana",
            "both"
          ],
          [
            "Suède",
            "Stockholm",
            "both"
          ],
          [
            "Suisse",
            "Berne",
            "both"
          ],
          [
            "Ukraine",
            "Kiev",
            "both"
          ]
        ]
      },
      {
        "name": "Océanie",
        "cards": [
          [
            "Australie",
            "Canberra",
            "both"
          ],
          [
            "Fidji",
            "Suva",
            "both"
          ],
          [
            "Îles Marshall",
            "Majuro",
            "both"
          ],
          [
            "Îles Salomon",
            "Honiara",
            "both"
          ],
          [
            "Kiribati",
            "Tarawa",
            "both"
          ],
          [
            "Micronésie (États fédérés de)",
            "Palikir",
            "both"
          ],
          [
            "Naoero",
            "Yaren (de facto)",
            "both"
          ],
          [
            "Nouvelle-Zélande",
            "Wellington",
            "both"
          ],
          [
            "Palaos",
            "Ngerulmud",
            "both"
          ],
          [
            "Papouasie-Nouvelle-Guinée",
            "Port-Moresby",
            "both"
          ],
          [
            "Samoa",
            "Apia",
            "both"
          ],
          [
            "Tonga",
            "Nuku'alofa",
            "both"
          ],
          [
            "Tuvalu",
            "Funafuti",
            "both"
          ],
          [
            "Vanuatu",
            "Port-Vila",
            "both"
          ]
        ]
      }
    ]
  },
  {
    "name": "Atomes du tableau périodique des éléments",
    "subject": "Culture générale",
    "category": "culture",
    "cards": [
      [
        "H",
        "Hydrogène (Z = 1)",
        "both"
      ],
      [
        "He",
        "Hélium (Z = 2)",
        "both"
      ],
      [
        "Li",
        "Lithium (Z = 3)",
        "both"
      ],
      [
        "Be",
        "Béryllium (Z = 4)",
        "both"
      ],
      [
        "B",
        "Bore (Z = 5)",
        "both"
      ],
      [
        "C",
        "Carbone (Z = 6)",
        "both"
      ],
      [
        "N",
        "Azote (Z = 7)",
        "both"
      ],
      [
        "O",
        "Oxygène (Z = 8)",
        "both"
      ],
      [
        "F",
        "Fluor (Z = 9)",
        "both"
      ],
      [
        "Ne",
        "Néon (Z = 10)",
        "both"
      ],
      [
        "Na",
        "Sodium (Z = 11)",
        "both"
      ],
      [
        "Mg",
        "Magnésium (Z = 12)",
        "both"
      ],
      [
        "Al",
        "Aluminium (Z = 13)",
        "both"
      ],
      [
        "Si",
        "Silicium (Z = 14)",
        "both"
      ],
      [
        "P",
        "Phosphore (Z = 15)",
        "both"
      ],
      [
        "S",
        "Soufre (Z = 16)",
        "both"
      ],
      [
        "Cl",
        "Chlore (Z = 17)",
        "both"
      ],
      [
        "Ar",
        "Argon (Z = 18)",
        "both"
      ],
      [
        "K",
        "Potassium (Z = 19)",
        "both"
      ],
      [
        "Ca",
        "Calcium (Z = 20)",
        "both"
      ],
      [
        "Sc",
        "Scandium (Z = 21)",
        "both"
      ],
      [
        "Ti",
        "Titane (Z = 22)",
        "both"
      ],
      [
        "V",
        "Vanadium (Z = 23)",
        "both"
      ],
      [
        "Cr",
        "Chrome (Z = 24)",
        "both"
      ],
      [
        "Mn",
        "Manganèse (Z = 25)",
        "both"
      ],
      [
        "Fe",
        "Fer (Z = 26)",
        "both"
      ],
      [
        "Co",
        "Cobalt (Z = 27)",
        "both"
      ],
      [
        "Ni",
        "Nickel (Z = 28)",
        "both"
      ],
      [
        "Cu",
        "Cuivre (Z = 29)",
        "both"
      ],
      [
        "Zn",
        "Zinc (Z = 30)",
        "both"
      ],
      [
        "Ga",
        "Gallium (Z = 31)",
        "both"
      ],
      [
        "Ge",
        "Germanium (Z = 32)",
        "both"
      ],
      [
        "As",
        "Arsenic (Z = 33)",
        "both"
      ],
      [
        "Se",
        "Sélénium (Z = 34)",
        "both"
      ],
      [
        "Br",
        "Brome (Z = 35)",
        "both"
      ],
      [
        "Kr",
        "Krypton (Z = 36)",
        "both"
      ],
      [
        "Rb",
        "Rubidium (Z = 37)",
        "both"
      ],
      [
        "Sr",
        "Strontium (Z = 38)",
        "both"
      ],
      [
        "Y",
        "Yttrium (Z = 39)",
        "both"
      ],
      [
        "Zr",
        "Zirconium (Z = 40)",
        "both"
      ],
      [
        "Nb",
        "Niobium (Z = 41)",
        "both"
      ],
      [
        "Mo",
        "Molybdène (Z = 42)",
        "both"
      ],
      [
        "Tc",
        "Technétium (Z = 43)",
        "both"
      ],
      [
        "Ru",
        "Ruthénium (Z = 44)",
        "both"
      ],
      [
        "Rh",
        "Rhodium (Z = 45)",
        "both"
      ],
      [
        "Pd",
        "Palladium (Z = 46)",
        "both"
      ],
      [
        "Ag",
        "Argent (Z = 47)",
        "both"
      ],
      [
        "Cd",
        "Cadmium (Z = 48)",
        "both"
      ],
      [
        "In",
        "Indium (Z = 49)",
        "both"
      ],
      [
        "Sn",
        "Étain (Z = 50)",
        "both"
      ],
      [
        "Sb",
        "Antimoine (Z = 51)",
        "both"
      ],
      [
        "Te",
        "Tellure (Z = 52)",
        "both"
      ],
      [
        "I",
        "Iode (Z = 53)",
        "both"
      ],
      [
        "Xe",
        "Xénon (Z = 54)",
        "both"
      ],
      [
        "Cs",
        "Césium (Z = 55)",
        "both"
      ],
      [
        "Ba",
        "Baryum (Z = 56)",
        "both"
      ],
      [
        "La",
        "Lanthane (Z = 57)",
        "both"
      ],
      [
        "Ce",
        "Cérium (Z = 58)",
        "both"
      ],
      [
        "Pr",
        "Praséodyme (Z = 59)",
        "both"
      ],
      [
        "Nd",
        "Néodyme (Z = 60)",
        "both"
      ],
      [
        "Pm",
        "Prométhium (Z = 61)",
        "both"
      ],
      [
        "Sm",
        "Samarium (Z = 62)",
        "both"
      ],
      [
        "Eu",
        "Europium (Z = 63)",
        "both"
      ],
      [
        "Gd",
        "Gadolinium (Z = 64)",
        "both"
      ],
      [
        "Tb",
        "Terbium (Z = 65)",
        "both"
      ],
      [
        "Dy",
        "Dysprosium (Z = 66)",
        "both"
      ],
      [
        "Ho",
        "Holmium (Z = 67)",
        "both"
      ],
      [
        "Er",
        "Erbium (Z = 68)",
        "both"
      ],
      [
        "Tm",
        "Thulium (Z = 69)",
        "both"
      ],
      [
        "Yb",
        "Ytterbium (Z = 70)",
        "both"
      ],
      [
        "Lu",
        "Lutécium (Z = 71)",
        "both"
      ],
      [
        "Hf",
        "Hafnium (Z = 72)",
        "both"
      ],
      [
        "Ta",
        "Tantale (Z = 73)",
        "both"
      ],
      [
        "W",
        "Tungstène (Z = 74)",
        "both"
      ],
      [
        "Re",
        "Rhénium (Z = 75)",
        "both"
      ],
      [
        "Os",
        "Osmium (Z = 76)",
        "both"
      ],
      [
        "Ir",
        "Iridium (Z = 77)",
        "both"
      ],
      [
        "Pt",
        "Platine (Z = 78)",
        "both"
      ],
      [
        "Au",
        "Or (Z = 79)",
        "both"
      ],
      [
        "Hg",
        "Mercure (Z = 80)",
        "both"
      ],
      [
        "Tl",
        "Thallium (Z = 81)",
        "both"
      ],
      [
        "Pb",
        "Plomb (Z = 82)",
        "both"
      ],
      [
        "Bi",
        "Bismuth (Z = 83)",
        "both"
      ],
      [
        "Po",
        "Polonium (Z = 84)",
        "both"
      ],
      [
        "At",
        "Astate (Z = 85)",
        "both"
      ],
      [
        "Rn",
        "Radon (Z = 86)",
        "both"
      ],
      [
        "Fr",
        "Francium (Z = 87)",
        "both"
      ],
      [
        "Ra",
        "Radium (Z = 88)",
        "both"
      ],
      [
        "Ac",
        "Actinium (Z = 89)",
        "both"
      ],
      [
        "Th",
        "Thorium (Z = 90)",
        "both"
      ],
      [
        "Pa",
        "Protactinium (Z = 91)",
        "both"
      ],
      [
        "U",
        "Uranium (Z = 92)",
        "both"
      ],
      [
        "Np",
        "Neptunium (Z = 93)",
        "both"
      ],
      [
        "Pu",
        "Plutonium (Z = 94)",
        "both"
      ],
      [
        "Am",
        "Américium (Z = 95)",
        "both"
      ],
      [
        "Cm",
        "Curium (Z = 96)",
        "both"
      ],
      [
        "Bk",
        "Berkélium (Z = 97)",
        "both"
      ],
      [
        "Cf",
        "Californium (Z = 98)",
        "both"
      ],
      [
        "Es",
        "Einsteinium (Z = 99)",
        "both"
      ],
      [
        "Fm",
        "Fermium (Z = 100)",
        "both"
      ],
      [
        "Md",
        "Mendélévium (Z = 101)",
        "both"
      ],
      [
        "No",
        "Nobélium (Z = 102)",
        "both"
      ],
      [
        "Lr",
        "Lawrencium (Z = 103)",
        "both"
      ],
      [
        "Rf",
        "Rutherfordium (Z = 104)",
        "both"
      ],
      [
        "Db",
        "Dubnium (Z = 105)",
        "both"
      ],
      [
        "Sg",
        "Seaborgium (Z = 106)",
        "both"
      ],
      [
        "Bh",
        "Bohrium (Z = 107)",
        "both"
      ],
      [
        "Hs",
        "Hassium (Z = 108)",
        "both"
      ],
      [
        "Mt",
        "Meitnerium (Z = 109)",
        "both"
      ],
      [
        "Ds",
        "Darmstadtium (Z = 110)",
        "both"
      ],
      [
        "Rg",
        "Roentgenium (Z = 111)",
        "both"
      ],
      [
        "Cn",
        "Copernicium (Z = 112)",
        "both"
      ],
      [
        "Nh",
        "Nihonium (Z = 113)",
        "both"
      ],
      [
        "Fl",
        "Flérovium (Z = 114)",
        "both"
      ],
      [
        "Mc",
        "Moscovium (Z = 115)",
        "both"
      ],
      [
        "Lv",
        "Livermorium (Z = 116)",
        "both"
      ],
      [
        "Ts",
        "Tennesse (Z = 117)",
        "both"
      ],
      [
        "Og",
        "Oganesson (Z = 118)",
        "both"
      ]
    ]
  },
  {
    "name": "Départements de France",
    "subject": "Culture générale",
    "category": "culture",
    "subdecks": [
      {
        "name": "Auvergne-Rhône-Alpes",
        "cards": [
          [
            "1",
            "ain",
            "both"
          ],
          [
            "3",
            "allier",
            "both"
          ],
          [
            "7",
            "ardèche",
            "both"
          ],
          [
            "15",
            "cantal",
            "both"
          ],
          [
            "26",
            "drôme",
            "both"
          ],
          [
            "38",
            "isère",
            "both"
          ],
          [
            "42",
            "loire",
            "both"
          ],
          [
            "43",
            "haute-loire",
            "both"
          ],
          [
            "63",
            "puy-de-dôme",
            "both"
          ],
          [
            "69",
            "rhône",
            "both"
          ],
          [
            "73",
            "savoie",
            "both"
          ],
          [
            "74",
            "haute-savoie",
            "both"
          ]
        ]
      },
      {
        "name": "Bourgogne-Franche-Comté",
        "cards": [
          [
            "21",
            "côte-d'or",
            "both"
          ],
          [
            "25",
            "doubs",
            "both"
          ],
          [
            "39",
            "jura",
            "both"
          ],
          [
            "58",
            "nièvre",
            "both"
          ],
          [
            "70",
            "haute-saône",
            "both"
          ],
          [
            "71",
            "saône-et-loire",
            "both"
          ],
          [
            "89",
            "yonne",
            "both"
          ],
          [
            "90",
            "territoire de belfort",
            "both"
          ]
        ]
      },
      {
        "name": "Bretagne",
        "cards": [
          [
            "22",
            "côtes-d'armor",
            "both"
          ],
          [
            "29",
            "finistère",
            "both"
          ],
          [
            "35",
            "ille-et-vilaine",
            "both"
          ],
          [
            "56",
            "morbihan",
            "both"
          ]
        ]
      },
      {
        "name": "Centre-Val de Loire",
        "cards": [
          [
            "18",
            "cher",
            "both"
          ],
          [
            "28",
            "eure-et-loir",
            "both"
          ],
          [
            "36",
            "indre",
            "both"
          ],
          [
            "37",
            "indre-et-loire",
            "both"
          ],
          [
            "41",
            "loir-et-cher",
            "both"
          ],
          [
            "45",
            "loiret",
            "both"
          ]
        ]
      },
      {
        "name": "Corse",
        "cards": [
          [
            "2A",
            "corse-du-sud",
            "both"
          ],
          [
            "2B",
            "haute-corse",
            "both"
          ]
        ]
      },
      {
        "name": "Grand Est",
        "cards": [
          [
            "8",
            "ardennes",
            "both"
          ],
          [
            "10",
            "aube",
            "both"
          ],
          [
            "51",
            "marne",
            "both"
          ],
          [
            "52",
            "haute-marne",
            "both"
          ],
          [
            "54",
            "meurthe-et-moselle",
            "both"
          ],
          [
            "55",
            "meuse",
            "both"
          ],
          [
            "57",
            "moselle",
            "both"
          ],
          [
            "67",
            "bas-rhin",
            "both"
          ],
          [
            "68",
            "haut-rhin",
            "both"
          ],
          [
            "88",
            "vosges",
            "both"
          ]
        ]
      },
      {
        "name": "Hauts-de-France",
        "cards": [
          [
            "2",
            "aisne",
            "both"
          ],
          [
            "59",
            "nord",
            "both"
          ],
          [
            "60",
            "oise",
            "both"
          ],
          [
            "62",
            "pas-de-calais",
            "both"
          ],
          [
            "80",
            "somme",
            "both"
          ]
        ]
      },
      {
        "name": "Île-de-France",
        "cards": [
          [
            "75",
            "paris",
            "both"
          ],
          [
            "77",
            "seine-et-marne",
            "both"
          ],
          [
            "78",
            "yvelines",
            "both"
          ],
          [
            "91",
            "essonne",
            "both"
          ],
          [
            "92",
            "hauts-de-seine",
            "both"
          ],
          [
            "93",
            "seine-saint-denis",
            "both"
          ],
          [
            "94",
            "val-de-marne",
            "both"
          ],
          [
            "95",
            "val-d'oise",
            "both"
          ]
        ]
      },
      {
        "name": "Normandie",
        "cards": [
          [
            "14",
            "calvados",
            "both"
          ],
          [
            "27",
            "eure",
            "both"
          ],
          [
            "50",
            "manche",
            "both"
          ],
          [
            "61",
            "orne",
            "both"
          ],
          [
            "76",
            "seine-maritime",
            "both"
          ]
        ]
      },
      {
        "name": "Nouvelle-Aquitaine",
        "cards": [
          [
            "16",
            "charente",
            "both"
          ],
          [
            "17",
            "charente-maritime",
            "both"
          ],
          [
            "19",
            "corrèze",
            "both"
          ],
          [
            "23",
            "creuse",
            "both"
          ],
          [
            "24",
            "dordogne",
            "both"
          ],
          [
            "33",
            "gironde",
            "both"
          ],
          [
            "40",
            "landes",
            "both"
          ],
          [
            "47",
            "lot-et-garonne",
            "both"
          ],
          [
            "64",
            "pyrénées-atlantiques",
            "both"
          ],
          [
            "79",
            "deux-sèvres",
            "both"
          ],
          [
            "86",
            "vienne",
            "both"
          ],
          [
            "87",
            "haute-vienne",
            "both"
          ]
        ]
      },
      {
        "name": "Occitanie",
        "cards": [
          [
            "9",
            "ariège",
            "both"
          ],
          [
            "11",
            "aude",
            "both"
          ],
          [
            "12",
            "aveyron",
            "both"
          ],
          [
            "30",
            "gard",
            "both"
          ],
          [
            "31",
            "haute-garonne",
            "both"
          ],
          [
            "32",
            "gers",
            "both"
          ],
          [
            "34",
            "hérault",
            "both"
          ],
          [
            "46",
            "lot",
            "both"
          ],
          [
            "48",
            "lozère",
            "both"
          ],
          [
            "65",
            "hautes-pyrénées",
            "both"
          ],
          [
            "66",
            "pyrénées-orientales",
            "both"
          ],
          [
            "81",
            "tarn",
            "both"
          ],
          [
            "82",
            "tarn-et-garonne",
            "both"
          ]
        ]
      },
      {
        "name": "Pays de la Loire",
        "cards": [
          [
            "44",
            "loire-atlantique",
            "both"
          ],
          [
            "49",
            "maine-et-loire",
            "both"
          ],
          [
            "53",
            "mayenne",
            "both"
          ],
          [
            "72",
            "sarthe",
            "both"
          ],
          [
            "85",
            "vendée",
            "both"
          ]
        ]
      },
      {
        "name": "Provence-Alpes-Côte d'Azur",
        "cards": [
          [
            "4",
            "alpes-de-haute-provence",
            "both"
          ],
          [
            "5",
            "hautes-alpes",
            "both"
          ],
          [
            "6",
            "alpes-maritimes",
            "both"
          ],
          [
            "13",
            "bouches-du-rhône",
            "both"
          ],
          [
            "83",
            "var",
            "both"
          ],
          [
            "84",
            "vaucluse",
            "both"
          ]
        ]
      },
      {
        "name": "Guadeloupe",
        "cards": [
          [
            "971",
            "guadeloupe",
            "both"
          ]
        ]
      },
      {
        "name": "Guyane",
        "cards": [
          [
            "973",
            "guyane",
            "both"
          ]
        ]
      },
      {
        "name": "La Réunion",
        "cards": [
          [
            "974",
            "la réunion",
            "both"
          ]
        ]
      },
      {
        "name": "Martinique",
        "cards": [
          [
            "972",
            "martinique",
            "both"
          ]
        ]
      },
      {
        "name": "Mayotte",
        "cards": [
          [
            "976",
            "mayotte",
            "both"
          ]
        ]
      }
    ]
  },
  {
    "name": "Préfectures des départements",
    "subject": "Culture générale",
    "category": "culture",
    "subdecks": [
      {
        "name": "Auvergne-Rhône-Alpes",
        "cards": [
          [
            "1 ain",
            "Bourg-en-bresse",
            "both"
          ],
          [
            "3 allier",
            "Moulins",
            "both"
          ],
          [
            "7 ardèche",
            "Privas",
            "both"
          ],
          [
            "15 cantal",
            "Aurillac",
            "both"
          ],
          [
            "26 drôme",
            "Valence",
            "both"
          ],
          [
            "38 isère",
            "Grenoble",
            "both"
          ],
          [
            "42 loire",
            "Saint-Étienne",
            "both"
          ],
          [
            "43 haute-loire",
            "Le Puy-en-Velay",
            "both"
          ],
          [
            "63 puy-de-dôme",
            "Clermont-Ferrand",
            "both"
          ],
          [
            "69 rhône",
            "Lyon",
            "both"
          ],
          [
            "73 savoie",
            "Chambéry",
            "both"
          ],
          [
            "74 haute-savoie",
            "Annecy",
            "both"
          ]
        ]
      },
      {
        "name": "Bourgogne-Franche-Comté",
        "cards": [
          [
            "21 côte-d'or",
            "Dijon",
            "both"
          ],
          [
            "25 doubs",
            "Besançon",
            "both"
          ],
          [
            "39 jura",
            "Lons-le-Saunier",
            "both"
          ],
          [
            "58 nièvre",
            "Nevers",
            "both"
          ],
          [
            "70 haute-saône",
            "Vesoul",
            "both"
          ],
          [
            "71 saône-et-loire",
            "Mâcon",
            "both"
          ],
          [
            "89 yonne",
            "Auxerre",
            "both"
          ],
          [
            "90 territoire de belfort",
            "Belfort",
            "both"
          ]
        ]
      },
      {
        "name": "Bretagne",
        "cards": [
          [
            "22 côtes-d'armor",
            "Saint-Brieuc",
            "both"
          ],
          [
            "29 finistère",
            "Quimper",
            "both"
          ],
          [
            "35 ille-et-vilaine",
            "Rennes",
            "both"
          ],
          [
            "56 morbihan",
            "Vannes",
            "both"
          ]
        ]
      },
      {
        "name": "Centre-Val de Loire",
        "cards": [
          [
            "18 cher",
            "Bourges",
            "both"
          ],
          [
            "28 eure-et-loir",
            "Chartres",
            "both"
          ],
          [
            "36 indre",
            "Châteauroux",
            "both"
          ],
          [
            "37 indre-et-loire",
            "Tours",
            "both"
          ],
          [
            "41 loir-et-cher",
            "Blois",
            "both"
          ],
          [
            "45 loiret",
            "Orléans",
            "both"
          ]
        ]
      },
      {
        "name": "Corse",
        "cards": [
          [
            "2A corse-du-sud",
            "Ajaccio",
            "both"
          ],
          [
            "2B haute-corse",
            "Bastia",
            "both"
          ]
        ]
      },
      {
        "name": "Grand Est",
        "cards": [
          [
            "8 ardennes",
            "Charleville-Mézières",
            "both"
          ],
          [
            "10 aube",
            "Troyes",
            "both"
          ],
          [
            "51 marne",
            "Châlons-en-Champagne",
            "both"
          ],
          [
            "52 haute-marne",
            "Chaumont",
            "both"
          ],
          [
            "54 meurthe-et-moselle",
            "Nancy",
            "both"
          ],
          [
            "55 meuse",
            "Bar-le-Duc",
            "both"
          ],
          [
            "57 moselle",
            "Metz",
            "both"
          ],
          [
            "67 bas-rhin",
            "Strasbourg",
            "both"
          ],
          [
            "68 haut-rhin",
            "Colmar",
            "both"
          ],
          [
            "88 vosges",
            "Épinal",
            "both"
          ]
        ]
      },
      {
        "name": "Hauts-de-France",
        "cards": [
          [
            "2 aisne",
            "Laon",
            "both"
          ],
          [
            "59 nord",
            "Lille",
            "both"
          ],
          [
            "60 oise",
            "Beauvais",
            "both"
          ],
          [
            "62 pas-de-calais",
            "Arras",
            "both"
          ],
          [
            "80 somme",
            "Amiens",
            "both"
          ]
        ]
      },
      {
        "name": "Île-de-France",
        "cards": [
          [
            "75 paris",
            "Paris",
            "both"
          ],
          [
            "77 seine-et-marne",
            "Melun",
            "both"
          ],
          [
            "78 yvelines",
            "Versailles",
            "both"
          ],
          [
            "91 essonne",
            "Évry-Courcouronnes",
            "both"
          ],
          [
            "92 hauts-de-seine",
            "Nanterre",
            "both"
          ],
          [
            "93 seine-saint-denis",
            "Bobigny",
            "both"
          ],
          [
            "94 val-de-marne",
            "Créteil",
            "both"
          ],
          [
            "95 val-d'oise",
            "Cergy",
            "both"
          ]
        ]
      },
      {
        "name": "Normandie",
        "cards": [
          [
            "14 calvados",
            "Caen",
            "both"
          ],
          [
            "27 eure",
            "Évreux",
            "both"
          ],
          [
            "50 manche",
            "Saint-Lô",
            "both"
          ],
          [
            "61 orne",
            "Alençon",
            "both"
          ],
          [
            "76 seine-maritime",
            "Rouen",
            "both"
          ]
        ]
      },
      {
        "name": "Nouvelle-Aquitaine",
        "cards": [
          [
            "16 charente",
            "Angoulême",
            "both"
          ],
          [
            "17 charente-maritime",
            "La Rochelle",
            "both"
          ],
          [
            "19 corrèze",
            "Tulle",
            "both"
          ],
          [
            "23 creuse",
            "Guéret",
            "both"
          ],
          [
            "24 dordogne",
            "Périgueux",
            "both"
          ],
          [
            "33 gironde",
            "Bordeaux",
            "both"
          ],
          [
            "40 landes",
            "Mont-de-Marsan",
            "both"
          ],
          [
            "47 lot-et-garonne",
            "Agen",
            "both"
          ],
          [
            "64 pyrénées-atlantiques",
            "Pau",
            "both"
          ],
          [
            "79 deux-sèvres",
            "Niort",
            "both"
          ],
          [
            "86 vienne",
            "Poitiers",
            "both"
          ],
          [
            "87 haute-vienne",
            "Limoges",
            "both"
          ]
        ]
      },
      {
        "name": "Occitanie",
        "cards": [
          [
            "9 ariège",
            "Foix",
            "both"
          ],
          [
            "11 aude",
            "Carcassonne",
            "both"
          ],
          [
            "12 aveyron",
            "Rodez",
            "both"
          ],
          [
            "30 gard",
            "Nîmes",
            "both"
          ],
          [
            "31 haute-garonne",
            "Toulouse",
            "both"
          ],
          [
            "32 gers",
            "Auch",
            "both"
          ],
          [
            "34 hérault",
            "Montpellier",
            "both"
          ],
          [
            "46 lot",
            "Cahors",
            "both"
          ],
          [
            "48 lozère",
            "Mende",
            "both"
          ],
          [
            "65 hautes-pyrénées",
            "Tarbes",
            "both"
          ],
          [
            "66 pyrénées-orientales",
            "Perpignan",
            "both"
          ],
          [
            "81 tarn",
            "Albi",
            "both"
          ],
          [
            "82 tarn-et-garonne",
            "Montauban",
            "both"
          ]
        ]
      },
      {
        "name": "Pays de la Loire",
        "cards": [
          [
            "44 loire-atlantique",
            "Nantes",
            "both"
          ],
          [
            "49 maine-et-loire",
            "Angers",
            "both"
          ],
          [
            "53 mayenne",
            "Laval",
            "both"
          ],
          [
            "72 sarthe",
            "Le Mans",
            "both"
          ],
          [
            "85 vendée",
            "La Roche-sur-Yon",
            "both"
          ]
        ]
      },
      {
        "name": "Provence-Alpes-Côte d'Azur",
        "cards": [
          [
            "4 alpes-de-haute-provence",
            "Digne-les-Bains",
            "both"
          ],
          [
            "5 hautes-alpes",
            "Gap",
            "both"
          ],
          [
            "6 alpes-maritimes",
            "Nice",
            "both"
          ],
          [
            "13 bouches-du-rhône",
            "Marseille",
            "both"
          ],
          [
            "83 var",
            "Toulon",
            "both"
          ],
          [
            "84 vaucluse",
            "Avignon",
            "both"
          ]
        ]
      },
      {
        "name": "Guadeloupe",
        "cards": [
          [
            "971 guadeloupe",
            "Basse-Terre",
            "both"
          ]
        ]
      },
      {
        "name": "Guyane",
        "cards": [
          [
            "973 guyane",
            "Cayenne",
            "both"
          ]
        ]
      },
      {
        "name": "La Réunion",
        "cards": [
          [
            "974 la réunion",
            "Saint-Denis",
            "both"
          ]
        ]
      },
      {
        "name": "Martinique",
        "cards": [
          [
            "972 martinique",
            "Fort-de-France",
            "both"
          ]
        ]
      },
      {
        "name": "Mayotte",
        "cards": [
          [
            "976 mayotte",
            "Mamoudzou",
            "both"
          ]
        ]
      }
    ]
  },
  {
    "name": "EMC",
    "subject": "EMC",
    "subdecks": [
      {
        "name": "6e · Le collège : droits et devoirs",
        "cards": [
          [
            "Quel document fixe les règles de vie au collège ?",
            "Le règlement intérieur.",
            "college",
            "6e"
          ],
          [
            "Cite trois devoirs de l'élève au collège.",
            "Assiduité, ponctualité et respect des personnes et des biens.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · La laïcité et les valeurs de la République",
        "cards": [
          [
            "Quelle est la devise de la République française ?",
            "Liberté, Égalité, Fraternité.",
            "college",
            "6e"
          ],
          [
            "Que garantit la laïcité ?",
            "La liberté de conscience et l'égalité de tous devant la loi, sans religion officielle.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Égalité et respect des différences",
        "cards": [
          [
            "Qu'est-ce qu'une discrimination ?",
            "Traiter une personne différemment et défavorablement en raison d'un critère interdit par la loi.",
            "college",
            "6e"
          ],
          [
            "Que faire en cas de harcèlement ?",
            "En parler rapidement à un adulte de confiance, au collège ou en famille.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Le délégué et la vie démocratique au collège",
        "cards": [
          [
            "Quel est le rôle des délégués de classe ?",
            "Représenter les élèves et participer au dialogue avec les adultes, notamment au conseil de classe.",
            "college",
            "6e"
          ],
          [
            "Qui participe au conseil de classe ?",
            "Les professeurs, les délégués élèves, les délégués parents et l'équipe éducative.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "5e · Identité et droit à la vie privée",
        "cards": [
          [
            "Quelles informations figurent dans l'état civil ?",
            "Nom, prénom, date et lieu de naissance, sexe, nationalité, filiation.",
            "college",
            "5e"
          ],
          [
            "Que protège le droit à la vie privée ?",
            "Le domicile, la correspondance, les images et les données personnelles.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · La solidarité et la protection sociale",
        "cards": [
          [
            "Qu'est-ce que la Sécurité sociale ?",
            "Un système public de protection contre les risques de la vie (maladie, vieillesse, accidents...).",
            "college",
            "5e"
          ],
          [
            "Cite deux formes de solidarité.",
            "La cotisation sociale et le bénévolat associatif.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Sécurité routière et prévention des risques",
        "cards": [
          [
            "Quels numéros appeler en cas d'urgence ?",
            "Le 15 (SAMU), le 18 (pompiers) ou le 112 (numéro d'urgence européen).",
            "college",
            "5e"
          ],
          [
            "Pourquoi la ceinture de sécurité est-elle obligatoire ?",
            "Parce qu'elle réduit fortement les risques de blessures graves en cas d'accident.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Liberté d'expression et ses limites",
        "cards": [
          [
            "Quelle est la limite principale à la liberté d'expression ?",
            "Ne pas porter atteinte aux droits et à la réputation d'autrui (injures, diffamation, haine).",
            "college",
            "5e"
          ],
          [
            "Comment vérifier une information en ligne ?",
            "Croiser plusieurs sources fiables et vérifier l'auteur et la date.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "4e · Liberté, loi et citoyenneté",
        "cards": [
          [
            "Quelle est la limite de la liberté individuelle ?",
            "La liberté des autres et l'ordre public ; on ne peut pas nuire à autrui.",
            "college",
            "4e"
          ],
          [
            "Cite deux devoirs du citoyen.",
            "Respecter la loi et payer ses impôts (ou participer à la défense, respecter les droits d'autrui).",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Démocratie et droit de vote",
        "cards": [
          [
            "Quelles sont les conditions pour voter en France ?",
            "Avoir la nationalité française, 18 ans et jouir de ses droits civils et politiques.",
            "college",
            "4e"
          ],
          [
            "Que signifie le suffrage universel ?",
            "Le droit de vote accordé à tous les citoyens majeurs sans condition de revenu ou de sexe.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Médias, information et esprit critique",
        "cards": [
          [
            "Qu'est-ce qu'une fausse information (fake news) ?",
            "Une information fausse ou trompeuse diffusée volontairement ou non.",
            "college",
            "4e"
          ],
          [
            "Cite deux réflexes pour vérifier une information.",
            "Croiser plusieurs sources fiables et vérifier l'auteur et la date.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Engagement citoyen et solidarité",
        "cards": [
          [
            "Qu'est-ce que le bénévolat ?",
            "Un engagement volontaire et non rémunéré au service d'une association ou d'une cause.",
            "college",
            "4e"
          ],
          [
            "Cite deux formes d'engagement citoyen.",
            "Le bénévolat associatif et le service civique (ou les syndicats, partis, actions écologiques).",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "3e · Droits et devoirs du citoyen",
        "cards": [
          [
            "Quels sont les modes d'acquisition de la nationalité française ?",
            "La filiation, la naissance en France (sous conditions), la naturalisation.",
            "college",
            "3e"
          ],
          [
            "Cite trois devoirs du citoyen.",
            "Respecter la loi, payer ses impôts et participer à la défense (ou respecter autrui).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Institutions de la Ve République",
        "cards": [
          [
            "Qui détient le pouvoir législatif en France ?",
            "Le Parlement : l'Assemblée nationale et le Sénat.",
            "college",
            "3e"
          ],
          [
            "Quel est le rôle du Conseil constitutionnel ?",
            "Vérifier que les lois respectent la Constitution.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Défense nationale et sécurité collective",
        "cards": [
          [
            "Quelle est la mission principale de la défense nationale ?",
            "Protéger le territoire, la population et les intérêts de la France.",
            "college",
            "3e"
          ],
          [
            "Cite deux organisations de sécurité collective.",
            "L'ONU et l'OTAN.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Lutte contre les discriminations et le racisme",
        "cards": [
          [
            "Qu'est-ce qu'une discrimination ?",
            "Un traitement inégal et défavorable fondé sur un critère interdit par la loi.",
            "college",
            "3e"
          ],
          [
            "Quel organisme indépendant lutte contre les discriminations en France ?",
            "Le Défenseur des droits.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "2nde · Liberté et droit",
        "cards": [
          [
            "Pourquoi la liberté a-t-elle besoin de la loi ?",
            "Parce que la loi fixe les limites pour que la liberté de chacun soit respectée.",
            "lycee",
            "2nde"
          ],
          [
            "Que signifie la présomption d'innocence ?",
            "Toute personne est considérée innocente tant que sa culpabilité n'a pas été prouvée.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · L'État de droit et la justice",
        "cards": [
          [
            "Qu'est-ce que l'État de droit ?",
            "Un État dans lequel la puissance publique est soumise au droit et respecte les libertés.",
            "lycee",
            "2nde"
          ],
          [
            "Quelle est la différence entre justice civile et justice pénale ?",
            "La justice civile règle les litiges entre particuliers, la justice pénale sanctionne les infractions.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Libertés individuelles et données personnelles",
        "cards": [
          [
            "Qu'est-ce que le RGPD ?",
            "Le règlement européen qui protège les données personnelles des citoyens.",
            "lycee",
            "2nde"
          ],
          [
            "Cite deux droits garantis par le RGPD.",
            "Droit d'accès à ses données et droit de les faire effacer (ou rectifier).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Pluralisme et démocratie",
        "cards": [
          [
            "Qu'est-ce que le pluralisme politique ?",
            "La coexistence de plusieurs partis et courants d'opinion dans une démocratie.",
            "lycee",
            "2nde"
          ],
          [
            "Pourquoi le pluralisme des médias est-il important ?",
            "Il permet de croiser les points de vue et garantit une information diversifiée.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "1re · La bioéthique et le progrès scientifique",
        "cards": [
          [
            "Qu'est-ce que la bioéthique ?",
            "La réflexion sur les questions morales et les limites liées aux progrès de la médecine et de la biologie.",
            "lycee",
            "1re"
          ],
          [
            "Quel organisme donne des avis sur les questions d'éthique en France ?",
            "Le Comité consultatif national d'éthique (CCNE).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Égalité entre les femmes et les hommes",
        "cards": [
          [
            "En quelle année les femmes obtiennent-elles le droit de vote en France ?",
            "En 1944.",
            "lycee",
            "1re"
          ],
          [
            "Qu'est-ce que le plafond de verre ?",
            "Les obstacles invisibles qui freinent l'accès des femmes aux postes de responsabilité.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Protection de l'environnement et citoyenneté",
        "cards": [
          [
            "Qu'est-ce que le principe pollueur-payeur ?",
            "Le principe selon lequel celui qui pollue doit supporter le coût de la prévention et de la réparation.",
            "lycee",
            "1re"
          ],
          [
            "Cite deux gestes citoyens pour l'environnement.",
            "Trier ses déchets et limiter sa consommation d'énergie (ou consommer local, réduire ses déplacements).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Droits humains et solidarité internationale",
        "cards": [
          [
            "En quelle année la Déclaration universelle des droits de l'homme est-elle adoptée ?",
            "En 1948.",
            "lycee",
            "1re"
          ],
          [
            "Quel est le rôle de la Cour européenne des droits de l'homme ?",
            "Veiller au respect des droits garantis par la Convention européenne des droits de l'homme.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "Terminale · Démocratie et défiance citoyenne",
        "cards": [
          [
            "Qu'est-ce que l'abstention ?",
            "Le fait de ne pas voter lors d'une élection.",
            "lycee",
            "Terminale"
          ],
          [
            "Cite deux remèdes possibles à la défiance démocratique.",
            "La participation citoyenne et la transparence de l'action publique.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Bioéthique et progrès scientifiques",
        "cards": [
          [
            "Quel est l'objectif de la bioéthique ?",
            "Encadrer les progrès scientifiques et médicaux pour respecter la dignité et les droits des personnes.",
            "lycee",
            "Terminale"
          ],
          [
            "Quel est le rôle du CCNE ?",
            "Donner des avis sur les questions éthiques liées aux sciences de la vie et de la santé.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Laïcité et libertés",
        "cards": [
          [
            "Quelle loi sépare les Églises et l'État en France ?",
            "La loi de 1905.",
            "lycee",
            "Terminale"
          ],
          [
            "Que garantit la laïcité ?",
            "La liberté de conscience et l'égalité de tous devant la loi, sans religion officielle.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Solidarité et droits humains dans le monde",
        "cards": [
          [
            "Quelle déclaration proclame les droits humains universels ?",
            "La Déclaration universelle des droits de l'homme (1948).",
            "lycee",
            "Terminale"
          ],
          [
            "Quel organisme protège les réfugiés dans le monde ?",
            "Le HCR (Haut-Commissariat des Nations unies pour les réfugiés).",
            "lycee",
            "Terminale"
          ]
        ]
      }
    ]
  },
  {
    "name": "Technologie",
    "subject": "Technologie",
    "subdecks": [
      {
        "name": "6e · Les objets techniques et leurs fonctions",
        "cards": [
          [
            "Quelle est la différence entre fonction d'usage et fonction d'estime ?",
            "La fonction d'usage indique à quoi sert l'objet, la fonction d'estime ce qui plaît à l'utilisateur.",
            "college",
            "6e"
          ],
          [
            "Pourquoi les objets techniques évoluent-ils ?",
            "Pour répondre à de nouveaux besoins, aux progrès techniques et aux contraintes environnementales.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Représenter et concevoir un objet",
        "cards": [
          [
            "Qu'est-ce qu'un cahier des charges ?",
            "Un document qui fixe les contraintes et les fonctions que doit respecter un objet technique.",
            "college",
            "6e"
          ],
          [
            "Quelles sont les étapes de la démarche de projet ?",
            "Identifier le besoin, rechercher des solutions, choisir, fabriquer, tester et améliorer.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Matériaux et énergies",
        "cards": [
          [
            "Cite trois familles de matériaux.",
            "Les métaux, les plastiques et le bois.",
            "college",
            "6e"
          ],
          [
            "Pourquoi le recyclage est-il important ?",
            "Il économise les ressources et réduit les déchets et l'impact environnemental.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Programmer un objet ou un système",
        "cards": [
          [
            "Qu'est-ce qu'une boucle en programmation ?",
            "Une instruction qui répète plusieurs fois des actions.",
            "college",
            "6e"
          ],
          [
            "Quelle est la différence entre capteur et actionneur ?",
            "Le capteur mesure une information, l'actionneur réalise une action.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "5e · L'habitat et l'architecture",
        "cards": [
          [
            "Cite trois contraintes qui influencent la construction d'un habitat.",
            "Le climat, le terrain et le budget (ou la sécurité, l'environnement).",
            "college",
            "5e"
          ],
          [
            "À quoi sert une maquette en architecture ?",
            "À représenter et tester un projet avant sa construction réelle.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Réseaux informatiques et Internet",
        "cards": [
          [
            "Quelle est la différence entre Internet et le Web ?",
            "Internet est le réseau mondial ; le Web est un service de pages reliées par des liens qui utilise Internet.",
            "college",
            "5e"
          ],
          [
            "À quoi sert une adresse IP ?",
            "À identifier une machine sur un réseau pour lui envoyer des données.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Automatismes et programmation",
        "cards": [
          [
            "Quels sont les trois éléments d'un système automatisé ?",
            "Les capteurs, la partie commande (programme) et les actionneurs.",
            "college",
            "5e"
          ],
          [
            "Que fait une condition « si... alors... » en programmation ?",
            "Elle exécute une instruction seulement si une condition est vraie.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Objets connectés et évolution des solutions",
        "cards": [
          [
            "Qu'est-ce qu'un objet connecté ?",
            "Un objet capable de communiquer avec d'autres objets ou Internet pour échanger des données.",
            "college",
            "5e"
          ],
          [
            "Cite deux critères pour choisir une solution technique.",
            "Le coût et l'impact environnemental (ou la performance, la durabilité).",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "4e · Cahier des charges et conception",
        "cards": [
          [
            "Quel est le rôle d'un cahier des charges ?",
            "Définir les fonctions, contraintes et critères que doit respecter un objet technique.",
            "college",
            "4e"
          ],
          [
            "Cite trois contraintes courantes d'un projet technique.",
            "Le coût, la sécurité et l'impact environnemental (ou les délais, l'ergonomie).",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Matériaux et procédés de fabrication",
        "cards": [
          [
            "Quels critères guident le choix d'un matériau ?",
            "Ses propriétés, son coût, sa mise en forme, sa recyclabilité et son impact environnemental.",
            "college",
            "4e"
          ],
          [
            "Qu'est-ce que l'éco-conception ?",
            "Concevoir un produit en limitant son impact environnemental pendant tout son cycle de vie.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Automatismes et programmation avancée",
        "cards": [
          [
            "Qu'est-ce qu'une variable en programmation ?",
            "Un espace mémoire qui stocke une valeur pouvant changer pendant l'exécution.",
            "college",
            "4e"
          ],
          [
            "Quelle est la différence entre « si » et « tant que » ?",
            "« Si » exécute une action conditionnelle une fois ; « tant que » répète l'action tant que la condition est vraie.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Réseaux et objets connectés",
        "cards": [
          [
            "Qu'est-ce qu'un objet connecté ?",
            "Un objet capable de communiquer via un réseau pour échanger des données.",
            "college",
            "4e"
          ],
          [
            "Cite deux bonnes pratiques pour sécuriser ses données en ligne.",
            "Utiliser des mots de passe forts et mettre à jour ses appareils/logiciels.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "3e · Cycle de vie d'un produit et éco-conception",
        "cards": [
          [
            "Quelles sont les étapes du cycle de vie d'un produit ?",
            "Matières premières, fabrication, distribution, utilisation, fin de vie.",
            "college",
            "3e"
          ],
          [
            "Qu'est-ce que l'éco-conception ?",
            "Concevoir un produit en limitant son impact environnemental sur tout son cycle de vie.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Systèmes automatisés et programmation",
        "cards": [
          [
            "Quels sont les trois éléments principaux d'un système automatisé ?",
            "Les capteurs, la partie commande et les actionneurs.",
            "college",
            "3e"
          ],
          [
            "Quelle structure permet de répéter des instructions tant qu'une condition est vraie ?",
            "La boucle « tant que ».",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Réseaux, Internet et cybersécurité",
        "cards": [
          [
            "Qu'est-ce que le phishing (hameçonnage) ?",
            "Une technique frauduleuse qui pousse à donner ses informations personnelles en se faisant passer pour un organisme de confiance.",
            "college",
            "3e"
          ],
          [
            "Cite deux mesures pour protéger ses comptes en ligne.",
            "Un mot de passe fort et la double authentification (ou les mises à jour).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Projet technique et innovation",
        "cards": [
          [
            "Quelles sont les étapes de la démarche de projet ?",
            "Besoin, contraintes, solutions, conception, réalisation/tests, amélioration/présentation.",
            "college",
            "3e"
          ],
          [
            "Qu'est-ce qu'un brevet ?",
            "Un titre de propriété industrielle qui protège une invention technique.",
            "college",
            "3e"
          ]
        ]
      }
    ]
  },
  {
    "name": "Arts plastiques",
    "subject": "Arts plastiques",
    "subdecks": [
      {
        "name": "6e · La couleur",
        "cards": [
          [
            "Quelles sont les trois couleurs primaires ?",
            "Le rouge, le jaune et le bleu.",
            "college",
            "6e"
          ],
          [
            "Quelle couleur obtient-on en mélangeant bleu et jaune ?",
            "Du vert.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Le dessin et l'observation",
        "cards": [
          [
            "Qu'est-ce que le modelé en dessin ?",
            "L'ensemble des zones claires et sombres qui donnent du volume à une forme.",
            "college",
            "6e"
          ],
          [
            "Comment représenter la profondeur en dessin ?",
            "En utilisant la perspective, la taille des objets et la superposition.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · L'image et le cadrage",
        "cards": [
          [
            "Qu'est-ce qu'un gros plan ?",
            "Un cadrage qui montre en détail une partie du sujet (visage, objet).",
            "college",
            "6e"
          ],
          [
            "Que change un point de vue en contre-plongée ?",
            "Il donne une impression de grandeur, de puissance au sujet filmé ou photographié.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · La matière, le volume et l'espace",
        "cards": [
          [
            "Qu'est-ce qu'une installation en art ?",
            "Une œuvre qui occupe et transforme un espace, souvent avec des objets et la participation du spectateur.",
            "college",
            "6e"
          ],
          [
            "Cite deux techniques pour créer une œuvre en volume.",
            "Le modelage et l'assemblage (ou la sculpture, la maquette).",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "5e · La composition et l'espace",
        "cards": [
          [
            "Qu'est-ce que la composition d'une image ?",
            "L'organisation des éléments visuels dans l'espace de l'image.",
            "college",
            "5e"
          ],
          [
            "Comment crée-t-on un équilibre asymétrique ?",
            "En répartissant des éléments de tailles et de poids visuels différents de part et d'autre de l'image.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Couleur, lumière et matière",
        "cards": [
          [
            "Comment la lumière influence-t-elle une image ?",
            "Elle crée des ombres, des reflets et des contrastes qui donnent du volume et de l'ambiance.",
            "college",
            "5e"
          ],
          [
            "Qu'est-ce que la texture en art ?",
            "L'aspect de surface d'une matière (lisse, rugueuse, brillante...).",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Le portrait et la représentation de soi",
        "cards": [
          [
            "Qu'est-ce qu'un autoportrait ?",
            "La représentation d'un artiste par lui-même.",
            "college",
            "5e"
          ],
          [
            "Comment peut-on représenter quelqu'un de façon symbolique ?",
            "Avec des objets, des couleurs ou des formes qui évoquent sa personnalité ou son histoire.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · L'œuvre in situ et l'espace public",
        "cards": [
          [
            "Que signifie « in situ » pour une œuvre d'art ?",
            "Qu'elle est créée spécialement pour un lieu précis.",
            "college",
            "5e"
          ],
          [
            "Quelle est la particularité de l'art dans l'espace public ?",
            "Il s'adresse à tous les passants et s'intègre dans un lieu de vie partagé.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "4e · Le corps et l'espace",
        "cards": [
          [
            "Qu'est-ce qu'une performance artistique ?",
            "Une œuvre réalisée par une action du corps de l'artiste devant un public, souvent éphémère.",
            "college",
            "4e"
          ],
          [
            "Comment peut-on conserver la trace d'une performance ?",
            "Par la photographie, la vidéo ou des objets laissés par l'artiste.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · La narration visuelle",
        "cards": [
          [
            "Qu'est-ce qu'une ellipse narrative ?",
            "Un saut dans le temps ou dans l'espace que le spectateur doit deviner entre deux images.",
            "college",
            "4e"
          ],
          [
            "Cite deux moyens de raconter une histoire en images.",
            "La bande dessinée et le storyboard (ou le photoroman, la vidéo).",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Lumière et ombre dans l'espace",
        "cards": [
          [
            "Comment la lumière peut-elle devenir un matériau de l'œuvre ?",
            "En créant des formes, des ombres, des ambiances ou des projections dans l'espace.",
            "college",
            "4e"
          ],
          [
            "Qu'est-ce qu'une installation lumineuse ?",
            "Une œuvre en trois dimensions qui utilise la lumière comme élément principal.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Déformation, stylisation et abstraction",
        "cards": [
          [
            "Qu'est-ce que styliser une forme ?",
            "La simplifier pour la rendre plus expressive ou décorative.",
            "college",
            "4e"
          ],
          [
            "Qu'est-ce que l'art abstrait ?",
            "Un art qui ne représente pas la réalité visible mais utilise formes, couleurs et matières.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "3e · Image, réel et fiction",
        "cards": [
          [
            "Qu'est-ce qu'un trompe-l'œil ?",
            "Une représentation qui crée l'illusion d'un objet ou d'un espace réel en trois dimensions.",
            "college",
            "3e"
          ],
          [
            "Comment une image peut-elle mêler réel et fiction ?",
            "Par le montage, la mise en scène, le trucage ou la retouche.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Art urbain et œuvre engagée",
        "cards": [
          [
            "Qu'est-ce que le street art ?",
            "Un art urbain réalisé dans l'espace public (graffiti, pochoir, fresque...).",
            "college",
            "3e"
          ],
          [
            "Pourquoi dit-on qu'une œuvre in situ est liée à son lieu ?",
            "Parce qu'elle est conçue en fonction de l'espace, de l'architecture et du contexte où elle est placée.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Couleur et émotion",
        "cards": [
          [
            "Quelles sont les couleurs complémentaires du rouge et du bleu ?",
            "Le vert est complémentaire du rouge, l'orange du bleu.",
            "college",
            "3e"
          ],
          [
            "Qu'est-ce qu'un contraste chaud/froid ?",
            "L'opposition entre des couleurs chaudes (rouge, orange, jaune) et froides (bleu, vert, violet).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Portrait et figure humaine",
        "cards": [
          [
            "Quelle est la différence entre un portrait réaliste et un portrait stylisé ?",
            "Le portrait réaliste cherche la ressemblance, le portrait stylisé simplifie ou déforme pour exprimer une idée.",
            "college",
            "3e"
          ],
          [
            "Pourquoi un artiste fait-il un autoportrait ?",
            "Pour interroger son identité, exprimer ses émotions ou parler de sa condition d'artiste.",
            "college",
            "3e"
          ]
        ]
      }
    ]
  },
  {
    "name": "Éducation musicale",
    "subject": "Éducation musicale",
    "subdecks": [
      {
        "name": "6e · La voix et le chant choral",
        "cards": [
          [
            "Classe les voix de la plus aiguë à la plus grave.",
            "Soprano, alto, ténor, basse.",
            "college",
            "6e"
          ],
          [
            "Qu'est-ce que chanter en polyphonie ?",
            "Chanter plusieurs voix différentes en même temps.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Les instruments de l'orchestre",
        "cards": [
          [
            "Cite trois grandes familles d'instruments de l'orchestre.",
            "Les cordes, les vents et les percussions.",
            "college",
            "6e"
          ],
          [
            "À quelle famille appartient la clarinette ?",
            "Aux vents (bois).",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Le rythme et la pulsation",
        "cards": [
          [
            "Qu'est-ce que la pulsation ?",
            "Le battement régulier qui sert de repère rythmique dans la musique.",
            "college",
            "6e"
          ],
          [
            "Que signifie « crescendo » ?",
            "Augmenter progressivement l'intensité du son.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Écouter une œuvre",
        "cards": [
          [
            "Quels sont les quatre paramètres du son ?",
            "La hauteur, la durée, l'intensité et le timbre.",
            "college",
            "6e"
          ],
          [
            "Qu'est-ce que le timbre d'un instrument ?",
            "La couleur sonore qui permet de reconnaître un instrument.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "5e · La forme musicale",
        "cards": [
          [
            "Qu'est-ce que la forme ABA ?",
            "Une forme ternaire : partie A, puis partie B contrastante, puis retour de A.",
            "college",
            "5e"
          ],
          [
            "Quel est le rôle d'un refrain dans une chanson ?",
            "Il est répété et structure la chanson ; il est souvent mémorisable.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Harmonie et accompagnement",
        "cards": [
          [
            "Qu'est-ce qu'un accord ?",
            "Un ensemble d'au moins trois notes jouées en même temps.",
            "college",
            "5e"
          ],
          [
            "Quel est le rôle de la basse ?",
            "Elle assure le fondement harmonique et rythmique en jouant les notes graves.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Les musiques du monde",
        "cards": [
          [
            "Qu'est-ce qu'une polyrythmie ?",
            "La superposition de plusieurs rythmes différents joués en même temps.",
            "college",
            "5e"
          ],
          [
            "Cite un exemple de métissage musical.",
            "Le jazz, le blues ou la world music, nés de rencontres entre cultures.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Musique, son et image",
        "cards": [
          [
            "Quel est le rôle de la musique dans un film ?",
            "Créer une atmosphère et renforcer les émotions ou le sens des images.",
            "college",
            "5e"
          ],
          [
            "Qu'est-ce qu'un bruitage ?",
            "Un son ajouté ou recréé pour accompagner une action à l'image.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "4e · Le jazz et le blues",
        "cards": [
          [
            "Quelle est la caractéristique principale du jazz ?",
            "L'improvisation, avec le swing et les syncopes.",
            "college",
            "4e"
          ],
          [
            "D'où viennent le blues et le jazz ?",
            "Des traditions afro-américaines du sud des États-Unis.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Musique classique et orchestre",
        "cards": [
          [
            "Qu'est-ce qu'un concerto ?",
            "Une œuvre pour un instrument soliste accompagné par un orchestre.",
            "college",
            "4e"
          ],
          [
            "Cite trois compositeurs classiques.",
            "Bach, Mozart et Beethoven.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Le rock et la chanson engagée",
        "cards": [
          [
            "Quels instruments caractérisent le rock ?",
            "La guitare électrique, la basse et la batterie.",
            "college",
            "4e"
          ],
          [
            "Qu'est-ce qu'une chanson engagée ?",
            "Une chanson qui défend une cause politique, sociale ou écologique.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Paysage sonore et création numérique",
        "cards": [
          [
            "Qu'est-ce qu'un paysage sonore ?",
            "L'ensemble des sons présents dans un environnement donné.",
            "college",
            "4e"
          ],
          [
            "Que permet la MAO ?",
            "La musique assistée par ordinateur : enregistrer, monter, mixer et créer des sons.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "3e · Musiques savantes et populaires",
        "cards": [
          [
            "Quelle est la différence entre musique savante et musique populaire ?",
            "La savante est écrite et transmise par partition ; la populaire se transmet oralement ou par enregistrement.",
            "college",
            "3e"
          ],
          [
            "Cite deux exemples de métissage musical.",
            "Le jazz et la world music (ou le rock, le rap...).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · La chanson engagée",
        "cards": [
          [
            "Qu'est-ce qui caractérise une chanson engagée ?",
            "Un texte qui défend une cause et cherche à faire réagir l'auditeur.",
            "college",
            "3e"
          ],
          [
            "Pourquoi le refrain est-il important dans une chanson engagée ?",
            "Il est facile à retenir et diffuse le message auprès du public.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Musique, médias et publicité",
        "cards": [
          [
            "Quel est le rôle de la musique dans une publicité ?",
            "Rendre le message mémorable et associer le produit à une émotion ou un univers.",
            "college",
            "3e"
          ],
          [
            "Qu'est-ce qu'un jingle ?",
            "Un court motif musical utilisé pour identifier une marque, une émission ou un média.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Création, improvisation et interprétation",
        "cards": [
          [
            "Qu'est-ce que l'improvisation musicale ?",
            "Créer une musique sur le moment, souvent à partir de règles ou d'un thème.",
            "college",
            "3e"
          ],
          [
            "Que signifie interpréter une œuvre musicale ?",
            "La jouer ou la chanter en respectant la partition tout en y apportant sa sensibilité.",
            "college",
            "3e"
          ]
        ]
      }
    ]
  },
  {
    "name": "EPS",
    "subject": "EPS",
    "subdecks": [
      {
        "name": "6e · Sécurité et échauffement",
        "cards": [
          [
            "Pourquoi faut-il s'échauffer avant un effort physique ?",
            "Pour préparer le corps, augmenter le rythme cardiaque et réduire le risque de blessure.",
            "college",
            "6e"
          ],
          [
            "Que fait-on après l'effort ?",
            "Un retour au calme avec respiration et étirements doux.",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · L'athlétisme : courir, sauter, lancer",
        "cards": [
          [
            "Quelles sont les quatre phases du saut en longueur ?",
            "Course d'élan, impulsion, suspension (vol), réception.",
            "college",
            "6e"
          ],
          [
            "Comment mesure-t-on la performance en course ?",
            "Par le temps réalisé (chronomètre).",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "6e · Sports collectifs et esprit d'équipe",
        "cards": [
          [
            "Qu'est-ce que le fair-play ?",
            "Le respect des règles, de l'adversaire et de l'arbitre, avec un esprit sportif.",
            "college",
            "6e"
          ],
          [
            "Cite trois sports collectifs.",
            "Football, basketball et handball (ou rugby, volley...).",
            "college",
            "6e"
          ]
        ]
      },
      {
        "name": "5e · Endurance et gestion de l'effort",
        "cards": [
          [
            "Pourquoi faut-il courir à une allure régulière en endurance ?",
            "Pour économiser son énergie et tenir la distance sans s'épuiser.",
            "college",
            "5e"
          ],
          [
            "Comment savoir si l'on court à une allure modérée ?",
            "On peut encore parler en courant.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Activités de raquette et d'opposition",
        "cards": [
          [
            "Quel est l'objectif au badminton ?",
            "Faire tomber le volant dans le camp adverse.",
            "college",
            "5e"
          ],
          [
            "Cite deux qualités utiles dans un sport de raquette.",
            "La rapidité et la précision (ou l'anticipation, la concentration).",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "5e · Natation et sécurité aquatique",
        "cards": [
          [
            "Que faire pour flotter en cas de fatigue dans l'eau ?",
            "Se mettre sur le dos et respirer calmement.",
            "college",
            "5e"
          ],
          [
            "Cite trois nages.",
            "La brasse, le crawl et le dos crawlé.",
            "college",
            "5e"
          ]
        ]
      },
      {
        "name": "4e · Sports collectifs : tactique et placement",
        "cards": [
          [
            "Quel est le but d'une équipe qui attaque ?",
            "Progresser vers la cible et marquer un point (but, panier...).",
            "college",
            "4e"
          ],
          [
            "Cite deux principes de défense collective.",
            "Gêner l'adversaire et protéger la zone/cible (ou récupérer le ballon).",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Course d'orientation",
        "cards": [
          [
            "Comment oriente-t-on une carte avec une boussole ?",
            "En tournant la carte pour que le Nord de la carte coïncide avec l'aiguille de la boussole.",
            "college",
            "4e"
          ],
          [
            "Quel est l'objectif d'une course d'orientation ?",
            "Trouver les balises indiquées sur la carte dans le bon ordre et le plus rapidement possible.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "4e · Acrosport et expression corporelle",
        "cards": [
          [
            "Quels sont les trois rôles principaux en acrosport ?",
            "Porteur, voltigeur et pareur.",
            "college",
            "4e"
          ],
          [
            "Pourquoi le rôle de pareur est-il essentiel ?",
            "Il assure la sécurité en aidant et en rattrapant le voltigeur en cas de déséquilibre.",
            "college",
            "4e"
          ]
        ]
      },
      {
        "name": "3e · Demi-fond et gestion de l'effort",
        "cards": [
          [
            "Quel est l'objectif du demi-fond en EPS ?",
            "Courir le plus longtemps possible à une allure régulière en gérant son effort.",
            "college",
            "3e"
          ],
          [
            "Cite deux indicateurs pour gérer son effort.",
            "L'allure de course et la fréquence cardiaque (ou la respiration).",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Sports collectifs et arbitrage",
        "cards": [
          [
            "Quel est le rôle de l'arbitre ?",
            "Faire respecter les règles du jeu et prendre les décisions nécessaires.",
            "college",
            "3e"
          ],
          [
            "Pourquoi la communication est-elle importante dans un sport collectif ?",
            "Elle permet de se coordonner, d'anticiper et d'agir ensemble efficacement.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "3e · Santé, effort et épreuves du brevet",
        "cards": [
          [
            "Cite trois éléments pour bien récupérer après un effort.",
            "L'hydratation, une alimentation équilibrée et le sommeil.",
            "college",
            "3e"
          ],
          [
            "Pourquoi l'activité physique régulière est-elle bénéfique ?",
            "Elle améliore la condition physique, la santé et le bien-être.",
            "college",
            "3e"
          ]
        ]
      },
      {
        "name": "2nde · Endurance et planification de l'entraînement",
        "cards": [
          [
            "Pourquoi faut-il progresser progressivement à l'entraînement ?",
            "Pour permettre au corps de s'adapter et éviter les blessures et le surentraînement.",
            "lycee",
            "2nde"
          ],
          [
            "Quelle est la fréquence cardiaque maximale approximative d'un élève de 15 ans ?",
            "220 − 15 = 205 battements par minute environ.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Sports collectifs : projet de jeu et arbitrage",
        "cards": [
          [
            "Qu'est-ce qu'un projet de jeu dans un sport collectif ?",
            "Une organisation collective des actions en attaque et en défense, définie par l'équipe.",
            "lycee",
            "2nde"
          ],
          [
            "Cite trois qualités d'un bon arbitre.",
            "Impartialité, connaissance des règles et sang-froid (prise de décision).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Expression corporelle et activités artistiques",
        "cards": [
          [
            "Qu'est-ce que l'expression corporelle ?",
            "L'utilisation du corps et du mouvement pour exprimer une idée ou une émotion.",
            "lycee",
            "2nde"
          ],
          [
            "Cite deux qualités de mouvement en expression corporelle.",
            "Lent/rapide, ample/sec, fluide/saccadé...",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "1re · Planifier et gérer un entraînement",
        "cards": [
          [
            "Cite trois principes de l'entraînement.",
            "Surcharge progressive, récupération, régularité (ou spécificité).",
            "lycee",
            "1re"
          ],
          [
            "Quelles sont les trois parties d'une séance d'EPS ?",
            "L'échauffement, le corps de séance et le retour au calme.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Stratégie collective et arbitrage",
        "cards": [
          [
            "Qu'est-ce qu'un projet de jeu collectif ?",
            "L'organisation prévue par l'équipe pour attaquer et défendre ensemble.",
            "lycee",
            "1re"
          ],
          [
            "Comment réagir face à une décision de l'arbitre contestée ?",
            "Accepter la décision avec respect et poursuivre le jeu sans violence.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Activités physiques et santé",
        "cards": [
          [
            "Cite trois bénéfices de l'activité physique régulière.",
            "Amélioration de la condition physique, de la santé cardiovasculaire et du bien-être mental.",
            "lycee",
            "1re"
          ],
          [
            "Que faire en cas de douleur pendant un effort ?",
            "Arrêter l'effort et prévenir un adulte ou un secouriste.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "Terminale · Concevoir et conduire un projet d'entraînement",
        "cards": [
          [
            "Que signifie un objectif SMARTER ?",
            "Un objectif spécifique, mesurable, atteignable, réaliste et temporisé.",
            "lycee",
            "Terminale"
          ],
          [
            "Pourquoi alterner intensité et récupération ?",
            "Pour permettre au corps de progresser sans se blesser ni se surentraîner.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Évaluation, arbitrage et fair-play",
        "cards": [
          [
            "Cite trois valeurs du fair-play.",
            "Le respect, la loyauté et la maîtrise de soi.",
            "lycee",
            "Terminale"
          ],
          [
            "Pourquoi l'arbitrage est-il une compétence citoyenne ?",
            "Il demande de connaître les règles, d'être impartial et de gérer les conflits.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Santé, bien-être et activité physique durable",
        "cards": [
          [
            "Quelles sont les recommandations minimales d'activité physique quotidienne ?",
            "Environ 30 minutes d'activité physique modérée par jour.",
            "lycee",
            "Terminale"
          ],
          [
            "Cite deux bienfaits de l'activité physique sur la santé mentale.",
            "Réduction du stress et amélioration de l'humeur (ou du sommeil, de la confiance en soi).",
            "lycee",
            "Terminale"
          ]
        ]
      }
    ]
  },
  {
    "name": "SES",
    "subject": "SES",
    "subdecks": [
      {
        "name": "2nde · La science économique et ses méthodes",
        "cards": [
          [
            "Quel est le problème économique fondamental ?",
            "La rareté : des ressources limitées face à des besoins illimités.",
            "lycee",
            "2nde"
          ],
          [
            "Cite trois acteurs économiques.",
            "Les ménages, les entreprises et l'État (ou les banques, le reste du monde).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · La production et les facteurs de production",
        "cards": [
          [
            "Quelle est la formule de la valeur ajoutée ?",
            "Valeur ajoutée = chiffre d'affaires − consommations intermédiaires.",
            "lycee",
            "2nde"
          ],
          [
            "Cite les deux principaux facteurs de production.",
            "Le travail et le capital.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Les marchés et les prix",
        "cards": [
          [
            "Que se passe-t-il si l'offre est supérieure à la demande ?",
            "Les prix baissent (excès d'offre).",
            "lycee",
            "2nde"
          ],
          [
            "Qu'est-ce qu'une externalité ?",
            "Un effet positif ou négatif d'une activité économique sur un tiers, sans compensation monétaire.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Monnaie et échanges",
        "cards": [
          [
            "Cite les trois fonctions de la monnaie.",
            "Unité de compte, intermédiaire des échanges et réserve de valeur.",
            "lycee",
            "2nde"
          ],
          [
            "Qu'est-ce que l'inflation ?",
            "La hausse générale et durable des prix.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Sociologie, groupes et socialisation",
        "cards": [
          [
            "Quelle est la différence entre normes et valeurs ?",
            "Les valeurs sont des principes généraux ; les normes sont des règles de comportement concrètes.",
            "lycee",
            "2nde"
          ],
          [
            "Cite deux instances de socialisation.",
            "La famille et l'école (ou les amis, les médias).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "1re · Marchés et défaillances du marché",
        "cards": [
          [
            "Qu'est-ce qu'une externalité négative ?",
            "Un effet négatif d'une activité économique sur un tiers sans compensation monétaire (ex. : pollution).",
            "lycee",
            "1re"
          ],
          [
            "Cite deux défaillances du marché.",
            "Les monopoles et les externalités (ou les biens communs, l'asymétrie d'information).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Le financement de l'économie",
        "cards": [
          [
            "Quelle est la différence entre financement direct et indirect ?",
            "Direct : l'agent emprunte sur les marchés financiers ; indirect : il passe par une banque.",
            "lycee",
            "1re"
          ],
          [
            "Qu'est-ce qu'une action ?",
            "Un titre de propriété d'une part d'une entreprise donnant droit à des dividendes et à un vote.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Monnaie et politique monétaire",
        "cards": [
          [
            "Quel est le rôle principal de la BCE ?",
            "Conduire la politique monétaire de la zone euro pour assurer la stabilité des prix.",
            "lycee",
            "1re"
          ],
          [
            "Comment les banques commerciales créent-elles de la monnaie ?",
            "En accordant des crédits aux agents économiques.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Socialisation, normes et rôles",
        "cards": [
          [
            "Qu'est-ce qu'un rôle social ?",
            "L'ensemble des comportements attendus d'un individu selon son statut.",
            "lycee",
            "1re"
          ],
          [
            "Cite deux agents de socialisation.",
            "La famille et l'école (ou les pairs, les médias, le travail).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Inégalités et justice sociale",
        "cards": [
          [
            "Quelle est la différence entre égalité et équité ?",
            "L'égalité traite tous de la même façon ; l'équité adapte les moyens aux besoins pour réduire les inégalités.",
            "lycee",
            "1re"
          ],
          [
            "Quel impôt est un instrument de redistribution ?",
            "L'impôt progressif sur le revenu.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "Terminale · Croissance et développement",
        "cards": [
          [
            "Quelles sont les sources de la croissance économique ?",
            "L'accumulation du capital, le travail et le progrès technique.",
            "lycee",
            "Terminale"
          ],
          [
            "Que mesure l'IDH ?",
            "L'indice de développement humain : espérance de vie, éducation et revenu.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Commerce international et protectionnisme",
        "cards": [
          [
            "Qu'est-ce qu'un avantage comparatif ?",
            "La capacité d'un pays à produire un bien à un coût relatif plus faible que ses partenaires.",
            "lycee",
            "Terminale"
          ],
          [
            "Cite deux instruments du protectionnisme.",
            "Les droits de douane et les quotas (ou les normes, les subventions).",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Emploi et chômage",
        "cards": [
          [
            "Quelle est la différence entre chômage conjoncturel et structurel ?",
            "Conjoncturel : lié à une mauvaise situation économique ; structurel : dû à des inadéquations durables entre offres et demandes d'emploi.",
            "lycee",
            "Terminale"
          ],
          [
            "Cite deux politiques de l'emploi.",
            "La formation professionnelle et les aides à l'embauche (ou l'indemnisation du chômage).",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Politiques économiques et sociales",
        "cards": [
          [
            "Quels sont les deux leviers de la politique budgétaire ?",
            "Les dépenses publiques et les recettes (impôts, prélèvements).",
            "lycee",
            "Terminale"
          ],
          [
            "Quel est l'objectif principal de la politique monétaire ?",
            "La stabilité des prix (maîtrise de l'inflation) et le soutien à l'activité.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Changements sociaux et inégalités",
        "cards": [
          [
            "Qu'est-ce que la mobilité sociale ?",
            "Le changement de position sociale d'un individu par rapport à celle de ses parents (ou au cours de sa vie).",
            "lycee",
            "Terminale"
          ],
          [
            "Cite deux formes d'inégalités sociales.",
            "Les inégalités de revenus et les inégalités d'éducation (ou de santé, de genre).",
            "lycee",
            "Terminale"
          ]
        ]
      }
    ]
  },
  {
    "name": "SNT",
    "subject": "SNT",
    "subdecks": [
      {
        "name": "2nde · Internet : réseaux et protocoles",
        "cards": [
          [
            "Quel est le rôle du protocole IP ?",
            "Adresser les machines et acheminer les paquets de données sur le réseau.",
            "lycee",
            "2nde"
          ],
          [
            "À quoi sert le DNS ?",
            "À traduire un nom de domaine en adresse IP.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Le Web : HTML, CSS et JavaScript",
        "cards": [
          [
            "Quel est le rôle du HTML, du CSS et du JavaScript dans une page web ?",
            "HTML : structure et contenu ; CSS : mise en forme ; JavaScript : interactivité.",
            "lycee",
            "2nde"
          ],
          [
            "Quels sont les éléments d'une URL ?",
            "Le protocole, le nom de domaine, le chemin et éventuellement des paramètres.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Données : collecte, stockage et traitement",
        "cards": [
          [
            "Qu'est-ce qu'une base de données ?",
            "Un ensemble organisé de données permettant de les stocker, les rechercher et les modifier.",
            "lycee",
            "2nde"
          ],
          [
            "Pourquoi faut-il vérifier les données ?",
            "Parce que des données erronées ou incomplètes faussent les résultats et les décisions.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Vie privée et cybersécurité",
        "cards": [
          [
            "Qu'est-ce qu'un rançongiciel (ransomware) ?",
            "Un logiciel malveillant qui bloque les données et demande une rançon pour les libérer.",
            "lycee",
            "2nde"
          ],
          [
            "Cite trois bonnes pratiques de cybersécurité.",
            "Mot de passe fort, double authentification et mises à jour régulières.",
            "lycee",
            "2nde"
          ]
        ]
      }
    ]
  },
  {
    "name": "Espagnol",
    "subject": "Espagnol",
    "subdecks": [
      {
        "name": "2nde · Conjugaison : présent, futurs et conditionnel",
        "cards": [
          [
            "Conjuguer « tener » au futur simple (yo, tú, él).",
            "Tendré, tendrás, tendrá.",
            "lycee",
            "2nde"
          ],
          [
            "Quelles sont les terminaisons du futur simple ?",
            "-é, -ás, -á, -emos, -éis, -án.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Subjonctif présent",
        "cards": [
          [
            "Comment forme-t-on le subjonctif présent ?",
            "À partir de la 1re personne du présent + terminaisons inversées (-e pour -ar, -a pour -er/-ir).",
            "lycee",
            "2nde"
          ],
          [
            "Traduire « Je veux que tu viennes ».",
            "Quiero que vengas.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Passé simple et imparfait",
        "cards": [
          [
            "Quels sont les deux emplois principaux du passé simple et de l'imparfait en espagnol ?",
            "Passé simple : actions ponctuelles achevées ; imparfait : descriptions et habitudes.",
            "lycee",
            "2nde"
          ],
          [
            "Conjuguer « ir » au passé simple (yo, tú, él).",
            "Fui, fuiste, fue.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Vocabulaire : société, voyages et médias",
        "cards": [
          [
            "Que signifie « sin embargo » ?",
            "Cependant / toutefois.",
            "lycee",
            "2nde"
          ],
          [
            "Comment dire « Je pense que c'est important » ?",
            "Creo que es importante.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "1re · Subjonctif et expressions de volonté",
        "cards": [
          [
            "Traduire « Je veux que tu fasses tes devoirs ».",
            "Quiero que hagas tus deberes.",
            "lycee",
            "1re"
          ],
          [
            "Quelle est la terminaison du subjonctif imparfait pour « hablar » (yo) ?",
            "Hablara.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Temps du passé et récit",
        "cards": [
          [
            "Conjuguer « tener » au passé simple (yo, tú, él).",
            "Tuve, tuviste, tuvo.",
            "lycee",
            "1re"
          ],
          [
            "Quand utilise-t-on l'imparfait dans un récit ?",
            "Pour les descriptions, les habitudes et l'arrière-plan.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Phrases hypothétiques",
        "cards": [
          [
            "Traduire « Si j'avais le temps, je voyagerais ».",
            "Si tuviera tiempo, viajaría.",
            "lycee",
            "1re"
          ],
          [
            "Quel temps utilise-t-on après « si » pour une hypothèse irréelle dans le présent ?",
            "L'imparfait de l'indicatif.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Argumenter et débattre",
        "cards": [
          [
            "Que signifie « sin embargo » ?",
            "Cependant / toutefois.",
            "lycee",
            "1re"
          ],
          [
            "Comment dire « Je suis pour l'égalité » ?",
            "Estoy a favor de la igualdad.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "Terminale · Maîtriser le subjonctif et les temps du passé",
        "cards": [
          [
            "Conjuguer « tener » au subjonctif imparfait (yo, tú).",
            "Tuviera, tuvieras.",
            "lycee",
            "Terminale"
          ],
          [
            "Quelle est la différence entre « querer que vengas » et « querer que vinieras » ?",
            "Le premier exprime un souhait présent, le second un souhait passé/hypothétique.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Exprimer l'opinion et le débat",
        "cards": [
          [
            "Que signifie « por un lado... por otro lado... » ?",
            "D'une part... d'autre part....",
            "lycee",
            "Terminale"
          ],
          [
            "Comment dire « À mon avis » ?",
            "En mi opinión / a mi juicio / desde mi punto de vista.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Littérature et arts hispaniques",
        "cards": [
          [
            "Qui a écrit Don Quichotte ?",
            "Miguel de Cervantès.",
            "lycee",
            "Terminale"
          ],
          [
            "Cite deux peintres espagnols célèbres.",
            "Picasso et Dalí (ou Goya, Vélasquez).",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Société et actualité hispaniques",
        "cards": [
          [
            "Que signifie « debido a » ?",
            "En raison de / à cause de.",
            "lycee",
            "Terminale"
          ],
          [
            "Quel événement de 1975 marque le début de la transition démocratique en Espagne ?",
            "La mort de Franco.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Traduction et reformulation",
        "cards": [
          [
            "Comment traduire « Je viens de finir » ?",
            "Acabo de terminar.",
            "lycee",
            "Terminale"
          ],
          [
            "Que signifie « estar + gérondif » ?",
            "Être en train de faire quelque chose.",
            "lycee",
            "Terminale"
          ]
        ]
      }
    ]
  },
  {
    "name": "Allemand",
    "subject": "Allemand",
    "subdecks": [
      {
        "name": "2nde · Déclinaisons et articles",
        "cards": [
          [
            "Quels sont les articles définis allemands au nominatif singulier et pluriel ?",
            "der (masculin), die (féminin), das (neutre), die (pluriel).",
            "lycee",
            "2nde"
          ],
          [
            "Comment dit-on « je vois l'homme » ?",
            "Ich sehe den Mann. (accusatif masculin : den)",
            "lycee",
            "2nde"
          ],
          [
            "Quels sont les articles définis au datif ?",
            "dem (masculin et neutre), der (féminin), den + -n au pluriel.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Conjugaison : présent et parfait",
        "cards": [
          [
            "Quelles terminaisons prennent les verbes réguliers au présent ?",
            "-e, -st, -t, -en, -t, -en (ich, du, er/sie/es, wir, ihr, sie/Sie).",
            "lycee",
            "2nde"
          ],
          [
            "Conjuguer « sein » au présent (ich, du, er, wir, ihr, sie).",
            "ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.",
            "lycee",
            "2nde"
          ],
          [
            "Comment forme-t-on le parfait (Perfekt) ?",
            "Auxiliaire haben ou sein au présent + participe passé en fin de proposition (ex. Ich habe gelernt ; ich bin gegangen).",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Verbes de modalité et verbes séparables",
        "cards": [
          [
            "Quels sont les six verbes de modalité en allemand ?",
            "können, müssen, wollen, sollen, dürfen, mögen.",
            "lycee",
            "2nde"
          ],
          [
            "Où se place l'infinitif avec un verbe de modalité ?",
            "En fin de proposition : Ich muss meine Hausaufgaben machen.",
            "lycee",
            "2nde"
          ],
          [
            "Comment utilise-t-on un verbe séparable au présent ?",
            "Le préfixe se détache et se place en fin de proposition : aufstehen → Ich stehe um 7 Uhr auf.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Syntaxe et subordonnées",
        "cards": [
          [
            "Quelle est la règle de la place du verbe dans une proposition principale ?",
            "Le verbe conjugué est en deuxième position : Heute gehe ich ins Kino.",
            "lycee",
            "2nde"
          ],
          [
            "Où se place le verbe après weil, dass ou wenn ?",
            "En fin de subordonnée : Ich bleibe zu Hause, weil ich krank bin.",
            "lycee",
            "2nde"
          ],
          [
            "Quelle est la différence entre denn et weil ?",
            "denn (car) est un connecteur coordonnant, le verbe reste en position 2 ; weil introduit une subordonnée, le verbe va en fin : Ich bleibe zu Hause, denn ich bin krank / weil ich krank bin.",
            "lycee",
            "2nde"
          ]
        ]
      },
      {
        "name": "2nde · Vocabulaire : école, ville et société",
        "cards": [
          [
            "Traduire : « le lycée » et « la matière scolaire ».",
            "das Gymnasium ; das Schulfach (pluriel : die Schulfächer).",
            "lycee",
            "2nde"
          ],
          [
            "Traduire : « Je participe à un échange scolaire ».",
            "Ich nehme an einem Schüleraustausch teil.",
            "lycee",
            "2nde"
          ],
          [
            "Traduire : « protéger l'environnement » et « les transports en commun ».",
            "die Umwelt schützen ; die öffentlichen Verkehrsmittel.",
            "lycee",
            "2nde"
          ]
        ]
      }
    ]
  },
  {
    "name": "NSI / Informatique",
    "subject": "NSI / Informatique",
    "subdecks": [
      {
        "name": "1re · Représentation des données",
        "cards": [
          [
            "Que vaut 1011 en binaire en décimal ?",
            "11 (8 + 2 + 1).",
            "lycee",
            "1re"
          ],
          [
            "Pourquoi 0.1 + 0.2 n'est-il pas exactement 0.3 en Python ?",
            "À cause de l'approximation binaire des nombres flottants (limites de précision).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Python : conditions et boucles",
        "cards": [
          [
            "Quelle boucle utilise-t-on quand on connaît le nombre de répétitions ?",
            "La boucle for.",
            "lycee",
            "1re"
          ],
          [
            "Que fait range(1, 5) ?",
            "Il génère les entiers 1, 2, 3, 4 (5 exclu).",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Listes et dictionnaires",
        "cards": [
          [
            "Comment ajouter un élément à la fin d'une liste ?",
            "Avec liste.append(element).",
            "lycee",
            "1re"
          ],
          [
            "Quelle structure associe une clé à une valeur ?",
            "Le dictionnaire.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "1re · Recherche et tri",
        "cards": [
          [
            "Quelle est la complexité de la recherche dichotomique ?",
            "O(log n) sur une liste triée.",
            "lycee",
            "1re"
          ],
          [
            "Quelle condition faut-il pour utiliser la recherche dichotomique ?",
            "La liste doit être triée.",
            "lycee",
            "1re"
          ]
        ]
      },
      {
        "name": "Terminale · Structures de données : arbres et graphes",
        "cards": [
          [
            "Qu'est-ce qu'un arbre binaire ?",
            "Un arbre où chaque nœud a au plus deux enfants.",
            "lycee",
            "Terminale"
          ],
          [
            "Quelle structure représente les relations entre sommets d'un graphe ?",
            "Une matrice d'adjacence ou des listes d'adjacence.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Programmation orientée objet",
        "cards": [
          [
            "Quelle est la différence entre une classe et un objet ?",
            "La classe est le modèle ; l'objet est une instance créée à partir de ce modèle.",
            "lycee",
            "Terminale"
          ],
          [
            "Qu'est-ce que l'héritage en POO ?",
            "Le mécanisme par lequel une classe fille réutilise et étend les attributs et méthodes d'une classe mère.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Bases de données et SQL",
        "cards": [
          [
            "Qu'est-ce qu'une clé primaire dans une table ?",
            "Un attribut (ou ensemble d'attributs) qui identifie de manière unique chaque enregistrement.",
            "lycee",
            "Terminale"
          ],
          [
            "Quel mot-clé SQL permet de relier deux tables ?",
            "JOIN.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Algorithmes et complexité",
        "cards": [
          [
            "Que signifie une complexité O(n) ?",
            "Le temps d'exécution augmente proportionnellement à la taille des données.",
            "lycee",
            "Terminale"
          ],
          [
            "Qu'est-ce que la récursivité ?",
            "Une fonction qui s'appelle elle-même et s'arrête grâce à un cas de base.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Réseaux, architecture et sécurité",
        "cards": [
          [
            "Quel est le rôle d'un routeur dans un réseau ?",
            "Acheminer les paquets de données entre différents réseaux.",
            "lycee",
            "Terminale"
          ],
          [
            "Cite deux moyens de protéger un système informatique.",
            "Le chiffrement et l'authentification forte (ou les sauvegardes, le pare-feu).",
            "lycee",
            "Terminale"
          ]
        ]
      }
    ]
  },
  {
    "name": "Philosophie",
    "subject": "Philosophie",
    "subdecks": [
      {
        "name": "Terminale · La conscience et l'inconscient",
        "cards": [
          [
            "Que signifie le cogito de Descartes ?",
            "« Je pense donc je suis » : la pensée est la première certitude indubitable.",
            "lycee",
            "Terminale"
          ],
          [
            "Quelle est la thèse freudienne sur l'inconscient ?",
            "Une partie de notre vie psychique échappe à la conscience (désirs refoulés, rêves, lapsus).",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · La liberté et le déterminisme",
        "cards": [
          [
            "Quelle est la formule de Sartre sur la liberté ?",
            "« L'homme est condamné à être libre ».",
            "lycee",
            "Terminale"
          ],
          [
            "Comment Spinoza conçoit-il la liberté ?",
            "Comme la connaissance des causes qui nous déterminent, plutôt que comme l'absence de détermination.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · La vérité et la science",
        "cards": [
          [
            "Qu'est-ce qu'une théorie falsifiable selon Popper ?",
            "Une théorie qui peut être contredite par l'expérience.",
            "lycee",
            "Terminale"
          ],
          [
            "Quelle est la différence entre opinion et vérité ?",
            "L'opinion est une croyance non vérifiée, la vérité est établie par la raison et/ou l'expérience.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Morale, devoir et justice",
        "cards": [
          [
            "Qu'est-ce que l'impératif catégorique de Kant ?",
            "Agir selon une maxime que l'on pourrait vouloir voir devenir une loi universelle.",
            "lycee",
            "Terminale"
          ],
          [
            "Quel est le critère de l'utilitarisme ?",
            "Une action est bonne si elle maximise le bonheur ou le bien-être du plus grand nombre.",
            "lycee",
            "Terminale"
          ]
        ]
      },
      {
        "name": "Terminale · Art, bonheur et sens de l'existence",
        "cards": [
          [
            "Qu'est-ce que l'ataraxie selon Épicure ?",
            "L'absence de trouble de l'âme, la tranquillité obtenue par la modération des désirs.",
            "lycee",
            "Terminale"
          ],
          [
            "Pourquoi le jugement de goût est-il désintéressé selon Kant ?",
            "Parce qu'il ne dépend pas de l'intérêt ou de l'utilité de l'objet, mais d'un plaisir esthétique.",
            "lycee",
            "Terminale"
          ]
        ]
      }
    ]
  }
]
