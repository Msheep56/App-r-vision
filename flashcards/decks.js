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
      }
    ]
  },
  {
    "name": "Capitales",
    "subject": "Histoire-Géographie",
    "subdecks": [
      {
        "name": "Afrique",
        "cards": [
          [
            "Afrique du Sud",
            "Pretoria (administrative), Le Cap (législative), Bloemfontein (judiciaire)",
            "college"
          ],
          [
            "Algérie",
            "Alger",
            "college"
          ],
          [
            "Angola",
            "Luanda",
            "college"
          ],
          [
            "Bénin",
            "Porto-Novo",
            "college"
          ],
          [
            "Botswana",
            "Gaborone",
            "college"
          ],
          [
            "Burkina Faso",
            "Ouagadougou",
            "college"
          ],
          [
            "Burundi",
            "Gitega",
            "college"
          ],
          [
            "Cabo Verde",
            "Praia",
            "college"
          ],
          [
            "Cameroun",
            "Yaoundé",
            "college"
          ],
          [
            "République centrafricaine",
            "Bangui",
            "college"
          ],
          [
            "Comores",
            "Moroni",
            "college"
          ],
          [
            "Congo",
            "Brazzaville",
            "college"
          ],
          [
            "République démocratique du Congo",
            "Kinshasa",
            "college"
          ],
          [
            "Côte d'Ivoire",
            "Yamoussoukro",
            "college"
          ],
          [
            "Djibouti",
            "Djibouti",
            "college"
          ],
          [
            "Égypte",
            "Le Caire",
            "college"
          ],
          [
            "Érythrée",
            "Asmara",
            "college"
          ],
          [
            "Eswatini",
            "Mbabane (administrative), Lobamba (royale et législative)",
            "college"
          ],
          [
            "Éthiopie",
            "Addis-Abeba",
            "college"
          ],
          [
            "Gabon",
            "Libreville",
            "college"
          ],
          [
            "Gambie",
            "Banjul",
            "college"
          ],
          [
            "Ghana",
            "Accra",
            "college"
          ],
          [
            "Guinée",
            "Conakry",
            "college"
          ],
          [
            "Guinée-Bissau",
            "Bissau",
            "college"
          ],
          [
            "Guinée équatoriale",
            "Malabo",
            "college"
          ],
          [
            "Kenya",
            "Nairobi",
            "college"
          ],
          [
            "Lesotho",
            "Maseru",
            "college"
          ],
          [
            "Libéria",
            "Monrovia",
            "college"
          ],
          [
            "Libye",
            "Tripoli",
            "college"
          ],
          [
            "Madagascar",
            "Antananarivo",
            "college"
          ],
          [
            "Malawi",
            "Lilongwe",
            "college"
          ],
          [
            "Mali",
            "Bamako",
            "college"
          ],
          [
            "Maroc",
            "Rabat",
            "college"
          ],
          [
            "Maurice",
            "Port-Louis",
            "college"
          ],
          [
            "Mauritanie",
            "Nouakchott",
            "college"
          ],
          [
            "Mozambique",
            "Maputo",
            "college"
          ],
          [
            "Namibie",
            "Windhoek",
            "college"
          ],
          [
            "Niger",
            "Niamey",
            "college"
          ],
          [
            "Nigéria",
            "Abuja",
            "college"
          ],
          [
            "Ouganda",
            "Kampala",
            "college"
          ],
          [
            "Rwanda",
            "Kigali",
            "college"
          ],
          [
            "Sao Tomé-et-Principe",
            "São Tomé",
            "college"
          ],
          [
            "Sénégal",
            "Dakar",
            "college"
          ],
          [
            "Seychelles",
            "Victoria",
            "college"
          ],
          [
            "Sierra Leone",
            "Freetown",
            "college"
          ],
          [
            "Somalie",
            "Mogadiscio",
            "college"
          ],
          [
            "Soudan",
            "Khartoum",
            "college"
          ],
          [
            "Soudan du Sud",
            "Djouba",
            "college"
          ],
          [
            "République-Unie de Tanzanie",
            "Dodoma",
            "college"
          ],
          [
            "Tchad",
            "N'Djaména",
            "college"
          ],
          [
            "Togo",
            "Lomé",
            "college"
          ],
          [
            "Tunisie",
            "Tunis",
            "college"
          ],
          [
            "Zambie",
            "Lusaka",
            "college"
          ],
          [
            "Zimbabwe",
            "Harare",
            "college"
          ]
        ]
      },
      {
        "name": "Amérique du Nord",
        "cards": [
          [
            "Antigua-et-Barbuda",
            "Saint John's",
            "college"
          ],
          [
            "Bahamas",
            "Nassau",
            "college"
          ],
          [
            "Barbade",
            "Bridgetown",
            "college"
          ],
          [
            "Belize",
            "Belmopan",
            "college"
          ],
          [
            "Canada",
            "Ottawa",
            "college"
          ],
          [
            "Costa Rica",
            "San José",
            "college"
          ],
          [
            "Cuba",
            "La Havane",
            "college"
          ],
          [
            "Dominique",
            "Roseau",
            "college"
          ],
          [
            "El Salvador",
            "San Salvador",
            "college"
          ],
          [
            "États-Unis d'Amérique",
            "Washington",
            "college"
          ],
          [
            "Grenade",
            "Saint-Georges",
            "college"
          ],
          [
            "Guatemala",
            "Guatemala",
            "college"
          ],
          [
            "Haïti",
            "Port-au-Prince",
            "college"
          ],
          [
            "Honduras",
            "Tegucigalpa",
            "college"
          ],
          [
            "Jamaïque",
            "Kingston",
            "college"
          ],
          [
            "Mexique",
            "Mexico",
            "college"
          ],
          [
            "Nicaragua",
            "Managua",
            "college"
          ],
          [
            "Panama",
            "Panama",
            "college"
          ],
          [
            "République dominicaine",
            "Saint-Domingue",
            "college"
          ],
          [
            "Saint-Kitts-et-Nevis",
            "Basseterre",
            "college"
          ],
          [
            "Sainte-Lucie",
            "Castries",
            "college"
          ],
          [
            "Saint-Vincent-et-les Grenadines",
            "Kingstown",
            "college"
          ],
          [
            "Trinité-et-Tobago",
            "Port-d'Espagne",
            "college"
          ]
        ]
      },
      {
        "name": "Amérique du Sud",
        "cards": [
          [
            "Argentine",
            "Buenos Aires",
            "lycee"
          ],
          [
            "Bolivie",
            "Sucre (constitutionnelle), La Paz (siège du gouvernement)",
            "lycee"
          ],
          [
            "Brésil",
            "Brasilia",
            "lycee"
          ],
          [
            "Chili",
            "Santiago",
            "lycee"
          ],
          [
            "Colombie",
            "Bogota",
            "lycee"
          ],
          [
            "Équateur",
            "Quito",
            "lycee"
          ],
          [
            "Guyana",
            "Georgetown",
            "lycee"
          ],
          [
            "Paraguay",
            "Asunción",
            "lycee"
          ],
          [
            "Pérou",
            "Lima",
            "lycee"
          ],
          [
            "Suriname",
            "Paramaribo",
            "lycee"
          ],
          [
            "Uruguay",
            "Montevideo",
            "lycee"
          ],
          [
            "Venezuela",
            "Caracas",
            "lycee"
          ]
        ]
      },
      {
        "name": "Asie",
        "cards": [
          [
            "Afghanistan",
            "Kaboul",
            "lycee"
          ],
          [
            "Arabie saoudite",
            "Riyad",
            "lycee"
          ],
          [
            "Arménie",
            "Erevan",
            "lycee"
          ],
          [
            "Azerbaïdjan",
            "Bakou",
            "lycee"
          ],
          [
            "Bahreïn",
            "Manama",
            "lycee"
          ],
          [
            "Bangladesh",
            "Dacca",
            "lycee"
          ],
          [
            "Bhoutan",
            "Thimphou",
            "lycee"
          ],
          [
            "Myanmar",
            "Naypyidaw",
            "lycee"
          ],
          [
            "Brunéi Darussalam",
            "Bandar Seri Begawan",
            "lycee"
          ],
          [
            "Cambodge",
            "Phnom Penh",
            "lycee"
          ],
          [
            "Chine",
            "Pékin",
            "lycee"
          ],
          [
            "République de Corée",
            "Séoul",
            "lycee"
          ],
          [
            "République populaire démocratique de Corée",
            "Pyongyang",
            "lycee"
          ],
          [
            "Émirats arabes unis",
            "Abou Dabi",
            "lycee"
          ],
          [
            "Géorgie",
            "Tbilissi",
            "lycee"
          ],
          [
            "Inde",
            "New Delhi",
            "lycee"
          ],
          [
            "Indonésie",
            "Jakarta",
            "lycee"
          ],
          [
            "Iran",
            "Téhéran",
            "lycee"
          ],
          [
            "Iraq",
            "Bagdad",
            "lycee"
          ],
          [
            "Israël",
            "Jérusalem",
            "lycee"
          ],
          [
            "Japon",
            "Tokyo",
            "lycee"
          ],
          [
            "Jordanie",
            "Amman",
            "lycee"
          ],
          [
            "Kazakhstan",
            "Astana",
            "lycee"
          ],
          [
            "Kirghizistan",
            "Bichkek",
            "lycee"
          ],
          [
            "Koweït",
            "Koweït",
            "lycee"
          ],
          [
            "Liban",
            "Beyrouth",
            "lycee"
          ],
          [
            "Malaisie",
            "Kuala Lumpur",
            "lycee"
          ],
          [
            "Maldives",
            "Malé",
            "lycee"
          ],
          [
            "Mongolie",
            "Oulan-Bator",
            "lycee"
          ],
          [
            "Népal",
            "Katmandou",
            "lycee"
          ],
          [
            "Oman",
            "Mascate",
            "lycee"
          ],
          [
            "Ouzbékistan",
            "Tachkent",
            "lycee"
          ],
          [
            "Pakistan",
            "Islamabad",
            "lycee"
          ],
          [
            "Philippines",
            "Manille",
            "lycee"
          ],
          [
            "Qatar",
            "Doha",
            "lycee"
          ],
          [
            "République arabe syrienne",
            "Damas",
            "lycee"
          ],
          [
            "République démocratique populaire lao",
            "Vientiane",
            "lycee"
          ],
          [
            "Singapour",
            "Singapour",
            "lycee"
          ],
          [
            "Sri Lanka",
            "Sri Jayawardenepura Kotte (officielle), Colombo (économique)",
            "lycee"
          ],
          [
            "Tadjikistan",
            "Douchanbé",
            "lycee"
          ],
          [
            "Thaïlande",
            "Bangkok",
            "lycee"
          ],
          [
            "Timor-Leste",
            "Dili",
            "lycee"
          ],
          [
            "Turkménistan",
            "Achgabat",
            "lycee"
          ],
          [
            "Türkiye",
            "Ankara",
            "lycee"
          ],
          [
            "Viet Nam",
            "Hanoï",
            "lycee"
          ],
          [
            "Yémen",
            "Sanaa",
            "lycee"
          ]
        ]
      },
      {
        "name": "Europe",
        "cards": [
          [
            "Albanie",
            "Tirana",
            "college"
          ],
          [
            "Allemagne",
            "Berlin",
            "college"
          ],
          [
            "Andorre",
            "Andorre-la-Vieille",
            "college"
          ],
          [
            "Autriche",
            "Vienne",
            "college"
          ],
          [
            "Bélarus",
            "Minsk",
            "college"
          ],
          [
            "Belgique",
            "Bruxelles",
            "college"
          ],
          [
            "Bosnie-Herzégovine",
            "Sarajevo",
            "college"
          ],
          [
            "Bulgarie",
            "Sofia",
            "college"
          ],
          [
            "Chypre",
            "Nicosie",
            "college"
          ],
          [
            "Croatie",
            "Zagreb",
            "college"
          ],
          [
            "Danemark",
            "Copenhague",
            "college"
          ],
          [
            "Espagne",
            "Madrid",
            "college"
          ],
          [
            "Estonie",
            "Tallinn",
            "college"
          ],
          [
            "Finlande",
            "Helsinki",
            "college"
          ],
          [
            "France",
            "Paris",
            "college"
          ],
          [
            "Grèce",
            "Athènes",
            "college"
          ],
          [
            "Hongrie",
            "Budapest",
            "college"
          ],
          [
            "Irlande",
            "Dublin",
            "college"
          ],
          [
            "Islande",
            "Reykjavik",
            "college"
          ],
          [
            "Italie",
            "Rome",
            "college"
          ],
          [
            "Lettonie",
            "Riga",
            "college"
          ],
          [
            "Liechtenstein",
            "Vaduz",
            "college"
          ],
          [
            "Lituanie",
            "Vilnius",
            "college"
          ],
          [
            "Luxembourg",
            "Luxembourg",
            "college"
          ],
          [
            "Macédoine du Nord",
            "Skopje",
            "college"
          ],
          [
            "Malte",
            "La Valette",
            "college"
          ],
          [
            "République de Moldova",
            "Chișinău",
            "college"
          ],
          [
            "Monaco",
            "Monaco",
            "college"
          ],
          [
            "Monténégro",
            "Podgorica",
            "college"
          ],
          [
            "Norvège",
            "Oslo",
            "college"
          ],
          [
            "Pays-Bas",
            "Amsterdam (capitale), La Haye (siège du gouvernement)",
            "college"
          ],
          [
            "Pologne",
            "Varsovie",
            "college"
          ],
          [
            "Portugal",
            "Lisbonne",
            "college"
          ],
          [
            "Tchéquie",
            "Prague",
            "college"
          ],
          [
            "Roumanie",
            "Bucarest",
            "college"
          ],
          [
            "Royaume-Uni de Grande-Bretagne et d'Irlande du Nord",
            "Londres",
            "college"
          ],
          [
            "Fédération de Russie",
            "Moscou",
            "college"
          ],
          [
            "Saint-Marin",
            "Saint-Marin",
            "college"
          ],
          [
            "Serbie",
            "Belgrade",
            "college"
          ],
          [
            "Slovaquie",
            "Bratislava",
            "college"
          ],
          [
            "Slovénie",
            "Ljubljana",
            "college"
          ],
          [
            "Suède",
            "Stockholm",
            "college"
          ],
          [
            "Suisse",
            "Berne",
            "college"
          ],
          [
            "Ukraine",
            "Kiev",
            "college"
          ]
        ]
      },
      {
        "name": "Océanie",
        "cards": [
          [
            "Australie",
            "Canberra",
            "lycee"
          ],
          [
            "Fidji",
            "Suva",
            "lycee"
          ],
          [
            "Îles Marshall",
            "Majuro",
            "lycee"
          ],
          [
            "Îles Salomon",
            "Honiara",
            "lycee"
          ],
          [
            "Kiribati",
            "Tarawa",
            "lycee"
          ],
          [
            "Micronésie (États fédérés de)",
            "Palikir",
            "lycee"
          ],
          [
            "Naoero",
            "Yaren (de facto)",
            "lycee"
          ],
          [
            "Nouvelle-Zélande",
            "Wellington",
            "lycee"
          ],
          [
            "Palaos",
            "Ngerulmud",
            "lycee"
          ],
          [
            "Papouasie-Nouvelle-Guinée",
            "Port-Moresby",
            "lycee"
          ],
          [
            "Samoa",
            "Apia",
            "lycee"
          ],
          [
            "Tonga",
            "Nuku'alofa",
            "lycee"
          ],
          [
            "Tuvalu",
            "Funafuti",
            "lycee"
          ],
          [
            "Vanuatu",
            "Port-Vila",
            "lycee"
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
      }
    ]
  }
]
