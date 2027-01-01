// Decks préremplis, réservés à la version payante.
const PRELOADED_DECKS = [
  {
    name: 'Mathématiques',
    subdecks: [
      {
        name: 'Théorèmes',
        cards: [
          ['Théorème de Pythagore', 'Dans un triangle rectangle : hypoténuse² = somme des carrés des deux autres côtés.'],
          ['Théorème de Thalès', 'Si deux droites parallèles coupent deux droites sécantes, alors les triangles formés ont des côtés proportionnels.'],
          ['Somme des angles d\'un triangle', 'La somme des angles d\'un triangle vaut 180°.'],
          ['Théorème de l\'angle inscrit', 'Un angle inscrit vaut la moitié de l\'angle au centre qui intercepte le même arc.']
        ]
      },
      {
        name: 'Formules',
        cards: [
          ['Aire d\'un triangle', 'Base × hauteur ÷ 2'],
          ['Périmètre d\'un cercle', '2 × π × rayon'],
          ['Aire d\'un disque', 'π × rayon²'],
          ['Volume d\'un cube', 'côté³'],
          ['Volume d\'un pavé droit', 'longueur × largeur × hauteur'],
          ['Aire d\'un rectangle', 'longueur × largeur'],
          ['Périmètre d\'un rectangle', '2 × (longueur + largeur)']
        ]
      },
      {
        name: 'Définitions',
        cards: [
          ['Nombre premier', 'Entier positif qui a exactement deux diviseurs : 1 et lui-même.'],
          ['PGCD', 'Plus grand commun diviseur de deux nombres.'],
          ['Fraction irréductible', 'Fraction qu\'on ne peut plus simplifier.'],
          ['Médiatrice d\'un segment', 'Droite perpendiculaire au segment en son milieu.'],
          ['Bissectrice d\'un angle', 'Demi-droite qui partage un angle en deux angles égaux.']
        ]
      }
    ]
  },
  {
    name: 'Français',
    cards: [
      ['Comparaison', 'Figure de style qui rapproche deux éléments avec un outil de comparaison (comme, tel que...).'],
      ['Métaphore', 'Figure de style qui rapproche deux éléments sans outil de comparaison.'],
      ['Personnification', 'Figure de style qui attribue des traits humains à une chose ou à un animal.'],
      ['Hyperbole', 'Figure de style qui exagère fortement.'],
      ['Allitération', 'Répétition d\'un même son consonantique.'],
      ['Assonance', 'Répétition d\'un même son vocalique.'],
      ['COD', 'Complément d\'objet direct : répond à qui ? quoi ? sans préposition.'],
      ['COI', 'Complément d\'objet indirect : répond à à qui ? de qui ? à quoi ? de quoi ?'],
      ['Passé simple de « être »', 'Je fus, tu fus, il fut, nous fûmes, vous fûtes, ils furent.'],
      ['Subjonctif présent de « faire »', 'Que je fasse, que tu fasses, qu\'il fasse, que nous fassions, que vous fassiez, qu\'ils fassent.']
    ]
  },
  {
    name: 'Histoire',
    cards: [
      ['1492', 'Christophe Colomb atteint l\'Amérique.'],
      ['1515', 'Bataille de Marignan.'],
      ['1789', 'Début de la Révolution française (prise de la Bastille le 14 juillet).'],
      ['1914-1918', 'Première Guerre mondiale.'],
      ['1939-1945', 'Seconde Guerre mondiale.'],
      ['18 juin 1940', 'Appel du général de Gaulle depuis Londres.'],
      ['1962', 'Fin de la guerre d\'Algérie (accords d\'Évian).'],
      ['1989', 'Chute du mur de Berlin.'],
      ['Traité de Versailles', 'Signé en 1919, il met fin à la Première Guerre mondiale.'],
      ['Mai 68', 'Mouvement de protestation sociale et étudiant en France.']
    ]
  },
  {
    name: 'Anglais',
    cards: [
      ['be', 'was / were – been'],
      ['go', 'went – gone'],
      ['have', 'had – had'],
      ['do', 'did – done'],
      ['see', 'saw – seen'],
      ['take', 'took – taken'],
      ['write', 'wrote – written'],
      ['eat', 'ate – eaten'],
      ['buy', 'bought – bought'],
      ['think', 'thought – thought']
    ]
  },
  {
    name: 'SVT',
    cards: [
      ['Cellule', 'Plus petite unité vivante du vivant.'],
      ['ADN', 'Molécule support de l\'information génétique.'],
      ['Chromosome', 'Structure qui contient l\'ADN dans le noyau.'],
      ['Mitose', 'Division cellulaire qui produit deux cellules filles identiques.'],
      ['Photosynthèse', 'Production de matière organique par les végétaux grâce à la lumière, au CO₂ et à l\'eau.'],
      ['Écosystème', 'Ensemble formé par un milieu et les êtres vivants qui l\'habitent.'],
      ['Gène', 'Portion d\'ADN qui détermine un caractère.'],
      ['Vaccin', 'Substance qui permet au corps de se protéger contre une maladie.'],
      ['Membrane plasmique', 'Frontière de la cellule qui contrôle les échanges.'],
      ['Biodiversité', 'Diversité des êtres vivants dans un milieu.']
    ]
  },
  {
    name: 'Physique-Chimie',
    cards: [
      ['Formule de la vitesse', 'v = d ÷ t'],
      ['Loi d\'Ohm', 'U = R × I'],
      ['Formule de la masse volumique', 'ρ = m ÷ V'],
      ['Molécule d\'eau', 'H₂O'],
      ['Symbole du fer', 'Fe'],
      ['Symbole du sodium', 'Na'],
      ['Unité de l\'intensité électrique', 'L\'ampère (A)'],
      ['Unité de la tension électrique', 'Le volt (V)'],
      ['pH neutre', 'pH = 7'],
      ['Poids d\'un objet', 'P = m × g']
    ]
  }
]
