// Decks préremplis, réservés à la version payante.
// Contenus inspirés des programmes du collège et du lycée.
const PRELOADED_DECKS = [
  {
    name: "Mathématiques",
    subdecks: [
      {
        name: "Théorèmes",
        cards: [
          ["Théorème de Pythagore", "Dans un triangle rectangle : hypoténuse² = somme des carrés des deux autres côtés."],
          ["Réciproque du théorème de Pythagore", "Si le carré du plus grand côté est égal à la somme des carrés des deux autres côtés, alors le triangle est rectangle."],
          ["Théorème de Thalès", "Si deux droites parallèles coupent deux droites sécantes, alors les triangles formés ont des côtés proportionnels."],
          ["Somme des angles d'un triangle", "La somme des angles d'un triangle vaut 180°."],
          ["Théorème de l'angle inscrit", "Un angle inscrit vaut la moitié de l'angle au centre qui intercepte le même arc."],
          ["Théorème de la droite des milieux", "Dans un triangle, la droite qui passe par les milieux de deux côtés est parallèle au troisième côté et mesure la moitié de sa longueur."],
          ["Théorème de la médiane", "Dans un triangle rectangle, la médiane issue de l'angle droit a pour longueur la moitié de l'hypoténuse."],
          ["Théorème des valeurs intermédiaires", "Si f est continue sur [a ; b] et si f(a) et f(b) sont de signes opposés, alors l'équation f(x) = 0 admet au moins une solution dans ]a ; b[."]
        ]
      },
      {
        name: "Formules",
        cards: [
          ["Aire d'un triangle", "Base × hauteur ÷ 2"],
          ["Aire d'un rectangle", "longueur × largeur"],
          ["Périmètre d'un rectangle", "2 × (longueur + largeur)"],
          ["Périmètre d'un cercle", "2 × π × rayon"],
          ["Aire d'un disque", "π × rayon²"],
          ["Volume d'un cube", "côté³"],
          ["Volume d'un pavé droit", "longueur × largeur × hauteur"],
          ["Volume d'une pyramide", "aire de base × hauteur ÷ 3"],
          ["Volume d'un cône", "π × rayon² × hauteur ÷ 3"],
          ["Volume d'une sphère", "4/3 × π × rayon³"],
          ["Aire d'un trapèze", "(petite base + grande base) × hauteur ÷ 2"],
          ["Longueur d'un arc de cercle", "2 × π × rayon × angle ÷ 360"],
          ["Identité remarquable (a + b)²", "a² + 2ab + b²"],
          ["Identité remarquable (a − b)²", "a² − 2ab + b²"],
          ["Identité remarquable (a + b)(a − b)", "a² − b²"],
          ["Discriminant du trinôme ax² + bx + c", "Δ = b² − 4ac"],
          ["Racines du trinôme ax² + bx + c (si Δ ≥ 0)", "x = (−b ± √Δ) ÷ (2a)"],
          ["Fonction affine", "f(x) = ax + b"],
          ["Dérivée de x²", "2x"],
          ["Probabilité d'un événement", "nombre de cas favorables ÷ nombre de cas possibles"]
        ]
      },
      {
        name: "Définitions",
        cards: [
          ["Nombre premier", "Entier positif qui a exactement deux diviseurs : 1 et lui-même."],
          ["PGCD", "Plus grand commun diviseur de deux nombres."],
          ["Fraction irréductible", "Fraction qu'on ne peut plus simplifier."],
          ["Médiatrice d'un segment", "Droite perpendiculaire au segment en son milieu."],
          ["Bissectrice d'un angle", "Demi-droite qui partage un angle en deux angles égaux."],
          ["Nombre rationnel", "Nombre qui peut s'écrire sous la forme d'une fraction a/b avec b ≠ 0."],
          ["Nombre irrationnel", "Nombre qui ne peut pas s'écrire sous la forme d'une fraction."],
          ["Fonction affine", "Fonction de la forme f(x) = ax + b, représentée par une droite."],
          ["Fonction linéaire", "Fonction de la forme f(x) = ax, qui passe par l'origine."],
          ["Vecteur", "Objet mathématique défini par une direction, un sens et une longueur."],
          ["Vecteurs colinéaires", "Vecteurs qui ont la même direction."],
          ["Suite arithmétique", "Suite où l'on passe d'un terme au suivant en ajoutant toujours le même nombre (la raison)."],
          ["Suite géométrique", "Suite où l'on passe d'un terme au suivant en multipliant toujours par le même nombre (la raison)."],
          ["Dérivée", "Nombre qui mesure la variation d'une fonction en un point ; c'est le coefficient directeur de la tangente."],
          ["Médiane (statistiques)", "Valeur qui sépare la série en deux parties de même effectif."],
          ["Étendue", "Différence entre la plus grande et la plus petite valeur d'une série."]
        ]
      }
    ]
  },
  {
    name: "Français",
    subdecks: [
      {
        name: "Figures de style",
        cards: [
          ["Comparaison", "Figure de style qui rapproche deux éléments avec un outil de comparaison (comme, tel que...)."],
          ["Métaphore", "Figure de style qui rapproche deux éléments sans outil de comparaison."],
          ["Personnification", "Figure de style qui attribue des traits humains à une chose ou à un animal."],
          ["Hyperbole", "Figure de style qui exagère fortement."],
          ["Allitération", "Répétition d'un même son consonantique."],
          ["Assonance", "Répétition d'un même son vocalique."],
          ["Litote", "Figure de style qui dit moins pour faire entendre plus (ex. : « Va, je ne te hais point »)."],
          ["Oxymore", "Figure de style qui rapproche deux mots de sens contraire (ex. : « une obscure clarté »)."],
          ["Antithèse", "Figure de style qui oppose deux idées ou deux mots dans une même phrase."],
          ["Euphémisme", "Figure de style qui atténue une idée désagréable ou choquante."]
        ]
      },
      {
        name: "Grammaire",
        cards: [
          ["COD", "Complément d'objet direct : répond à qui ? quoi ? sans préposition."],
          ["COI", "Complément d'objet indirect : répond à à qui ? de qui ? à quoi ? de quoi ?"],
          ["Proposition subordonnée relative", "Introduite par un pronom relatif (qui, que, dont, où...), elle complète un nom."],
          ["Proposition subordonnée complétive", "Introduite par « que », elle complète un verbe (ex. : Je pense que tu réussiras)."],
          ["Proposition subordonnée circonstancielle", "Elle exprime une circonstance : temps, cause, conséquence, but, condition, concession..."],
          ["Attribut du sujet", "Mot ou groupe de mots relié au sujet par un verbe d'état (être, sembler, devenir...)."],
          ["Complément du nom", "Mot ou groupe de mots qui complète un nom, souvent introduit par une préposition."],
          ["Voix passive", "Le sujet subit l'action exprimée par le verbe (ex. : Le gâteau est mangé par Léa)."],
          ["Phrase simple / phrase complexe", "Simple : un seul verbe conjugué. Complexe : plusieurs verbes conjugués."],
          ["Discours direct / indirect", "Direct : paroles rapportées telles quelles entre guillemets. Indirect : paroles reformulées après un verbe de parole."]
        ]
      },
      {
        name: "Conjugaison",
        cards: [
          ["Passé simple de « être »", "Je fus, tu fus, il fut, nous fûmes, vous fûtes, ils furent."],
          ["Subjonctif présent de « faire »", "Que je fasse, que tu fasses, qu'il fasse, que nous fassions, que vous fassiez, qu'ils fassent."],
          ["Plus-que-parfait de « aller »", "J'étais allé(e), tu étais allé(e), il était allé, nous étions allés..."],
          ["Futur antérieur de « finir »", "J'aurai fini, tu auras fini, il aura fini, nous aurons fini..."],
          ["Impératif présent de « prendre »", "Prends, prenons, prenez."],
          ["Participe présent de « faire »", "Faisant."],
          ["Conditionnel présent de « pouvoir »", "Je pourrais, tu pourrais, il pourrait, nous pourrions, vous pourriez, ils pourraient."],
          ["Valeurs du présent", "Présent d'énonciation, de narration, de vérité générale, d'habitude."],
          ["Quand utilise-t-on l'imparfait ?", "Pour décrire, exprimer une habitude ou une action en cours dans le passé."],
          ["Quand utilise-t-on le passé simple ?", "Pour une action ponctuelle et achevée dans un récit au passé."]
        ]
      },
      {
        name: "Genres littéraires",
        cards: [
          ["Roman", "Récit de fiction en prose, généralement long, avec des personnages et une intrigue."],
          ["Nouvelle", "Récit court, souvent centré sur une chute ou un retournement final."],
          ["Fable", "Court récit souvent en vers, qui se termine par une morale."],
          ["Poésie lyrique", "Poésie qui exprime les sentiments personnels du poète."],
          ["Théâtre", "Genre littéraire destiné à être joué ; comprend la comédie et la tragédie."],
          ["Autobiographie", "Récit où l'auteur raconte sa propre vie."],
          ["Essai", "Œuvre en prose qui expose et défend une opinion argumentée."],
          ["Argumentation", "Texte qui cherche à convaincre ou à persuader le lecteur."]
        ]
      }
    ]
  },
  {
    name: "Histoire-Géographie",
    subdecks: [
      {
        name: "Histoire",
        cards: [
          ["1492", "Christophe Colomb atteint l'Amérique."],
          ["1515", "Bataille de Marignan."],
          ["1789", "Début de la Révolution française (prise de la Bastille le 14 juillet)."],
          ["1914-1918", "Première Guerre mondiale."],
          ["1939-1945", "Seconde Guerre mondiale."],
          ["18 juin 1940", "Appel du général de Gaulle depuis Londres."],
          ["1962", "Fin de la guerre d'Algérie (accords d'Évian)."],
          ["1989", "Chute du mur de Berlin."],
          ["Traité de Versailles", "Signé en 1919, il met fin à la Première Guerre mondiale."],
          ["Mai 68", "Mouvement de protestation sociale et étudiant en France."],
          ["Révolution néolithique", "Passage de la chasse et de la cueillette à l'agriculture et à l'élevage, et sédentarisation."],
          ["Empire romain au IIe siècle", "Il entoure la mer Méditerranée et s'étend de la Bretagne à l'Égypte."],
          ["Humanisme (XVIe siècle)", "Mouvement qui place l'homme au centre des préoccupations et renoue avec l'Antiquité."],
          ["Lumières (XVIIIe siècle)", "Mouvement de pensée qui défend la raison, la liberté et l'égalité."],
          ["Révolution industrielle", "Transformation économique et sociale liée à la machine à vapeur et aux usines (XIXe siècle)."],
          ["Guerre froide", "Affrontement indirect entre les États-Unis et l'URSS de 1947 à 1991."],
          ["Décolonisation", "Processus par lequel les colonies accèdent à l'indépendance après 1945."],
          ["Construction européenne", "Traité de Rome en 1957 (CEE) puis traité de Maastricht en 1992 (Union européenne)."]
        ]
      },
      {
        name: "Géographie",
        cards: [
          ["Développement durable", "Développement qui répond aux besoins du présent sans compromettre ceux des générations futures."],
          ["Mondialisation", "Mise en relation croissante des territoires et des économies à l'échelle mondiale."],
          ["Métropole", "Grande ville qui concentre des activités et des fonctions de commandement."],
          ["Espace Schengen", "Espace où la libre circulation des personnes est assurée entre les pays membres."],
          ["Transition démographique", "Passage d'une population à forte natalité et forte mortalité à une population à faible natalité et faible mortalité."],
          ["Étalement urbain", "Extension des villes vers les périphéries, souvent au détriment des espaces ruraux."],
          ["Croissance démographique", "Augmentation de la population d'un territoire."],
          ["Ressources renouvelables", "Ressources qui se reconstituent naturellement (soleil, vent, eau...)."],
          ["Littoralisation", "Concentration croissante des populations et des activités sur les littoraux."],
          ["Changement climatique", "Modification durable du climat, notamment liée aux émissions de gaz à effet de serre."],
          ["Espace productif", "Territoire où se concentrent les activités de production de biens et de services."],
          ["Désertification", "Dégradation des terres dans les zones arides ou semi-arides."]
        ]
      },
      {
        name: "EMC",
        cards: [
          ["Valeurs de la République", "Liberté, égalité, fraternité, laïcité, solidarité."],
          ["Laïcité", "Principe de séparation des Églises et de l'État, garantissant la liberté de conscience."],
          ["Citoyenneté", "Statut qui donne des droits et des devoirs et permet de participer à la vie de la cité."],
          ["Démocratie", "Régime où le pouvoir appartient au peuple, qui l'exerce par le vote."],
          ["Constitution", "Texte fondamental qui organise les institutions et fixe les droits et libertés."],
          ["Suffrage universel", "Droit de vote accordé à tous les citoyens majeurs, sans condition de revenu ou de sexe."],
          ["État de droit", "État où la puissance publique est soumise au droit."],
          ["Déclaration des droits de l'homme et du citoyen", "Texte de 1789 qui affirme les droits naturels de l'homme : liberté, égalité, propriété, sûreté, résistance à l'oppression."],
          ["Solidarité", "Entraide entre les membres d'une société, notamment par la protection sociale."],
          ["Liberté d'expression", "Droit d'exprimer ses opinions, dans les limites fixées par la loi."]
        ]
      }
    ]
  },
  {
    name: "Anglais",
    subdecks: [
      {
        name: "Verbes irréguliers",
        cards: [
          ["be", "was / were – been (être)"],
          ["beat", "beat – beaten (battre)"],
          ["become", "became – become (devenir)"],
          ["begin", "began – begun (commencer)"],
          ["bend", "bent – bent (plier)"],
          ["bet", "bet – bet (parier)"],
          ["bind", "bound – bound (lier)"],
          ["bite", "bit – bitten (mordre)"],
          ["bleed", "bled – bled (saigner)"],
          ["blow", "blew – blown (souffler)"],
          ["break", "broke – broken (casser)"],
          ["breed", "bred – bred (élever)"],
          ["bring", "brought – brought (apporter)"],
          ["broadcast", "broadcast – broadcast (diffuser)"],
          ["build", "built – built (construire)"],
          ["burn", "burnt – burnt (brûler)"],
          ["burst", "burst – burst (éclater)"],
          ["buy", "bought – bought (acheter)"],
          ["cast", "cast – cast (jeter)"],
          ["catch", "caught – caught (attraper)"],
          ["choose", "chose – chosen (choisir)"],
          ["cling", "clung – clung (s'accrocher)"],
          ["come", "came – come (venir)"],
          ["cost", "cost – cost (coûter)"],
          ["creep", "crept – crept (ramper)"],
          ["cut", "cut – cut (couper)"],
          ["deal", "dealt – dealt (traiter)"],
          ["dig", "dug – dug (creuser)"],
          ["do", "did – done (faire)"],
          ["draw", "drew – drawn (dessiner)"],
          ["dream", "dreamt – dreamt (rêver)"],
          ["drink", "drank – drunk (boire)"],
          ["drive", "drove – driven (conduire)"],
          ["dwell", "dwelt – dwelt (habiter)"],
          ["eat", "ate – eaten (manger)"],
          ["fall", "fell – fallen (tomber)"],
          ["feed", "fed – fed (nourrir)"],
          ["feel", "felt – felt (se sentir)"],
          ["fight", "fought – fought (se battre)"],
          ["find", "found – found (trouver)"],
          ["flee", "fled – fled (fuir)"],
          ["fly", "flew – flown (voler)"],
          ["forbid", "forbade – forbidden (interdire)"],
          ["forget", "forgot – forgotten (oublier)"],
          ["forgive", "forgave – forgiven (pardonner)"],
          ["freeze", "froze – frozen (geler)"],
          ["get", "got – got (obtenir)"],
          ["give", "gave – given (donner)"],
          ["go", "went – gone (aller)"],
          ["grind", "ground – ground (moudre)"],
          ["grow", "grew – grown (grandir)"],
          ["hang", "hung – hung (suspendre)"],
          ["have", "had – had (avoir)"],
          ["hear", "heard – heard (entendre)"],
          ["hide", "hid – hidden (cacher)"],
          ["hit", "hit – hit (frapper)"],
          ["hold", "held – held (tenir)"],
          ["hurt", "hurt – hurt (blesser)"],
          ["keep", "kept – kept (garder)"],
          ["kneel", "knelt – knelt (s'agenouiller)"],
          ["know", "knew – known (savoir)"],
          ["lay", "laid – laid (poser)"],
          ["lead", "led – led (mener)"],
          ["lean", "leant – leant (se pencher)"],
          ["learn", "learnt – learnt (apprendre)"],
          ["leave", "left – left (quitter)"],
          ["lend", "lent – lent (prêter)"],
          ["let", "let – let (laisser)"],
          ["lie", "lay – lain (être allongé)"],
          ["light", "lit – lit (allumer)"],
          ["lose", "lost – lost (perdre)"],
          ["make", "made – made (fabriquer)"],
          ["mean", "meant – meant (signifier)"],
          ["meet", "met – met (rencontrer)"],
          ["pay", "paid – paid (payer)"],
          ["put", "put – put (mettre)"],
          ["read", "read – read (lire)"],
          ["ride", "rode – ridden (monter)"],
          ["ring", "rang – rung (sonner)"],
          ["rise", "rose – risen (se lever)"],
          ["run", "ran – run (courir)"],
          ["say", "said – said (dire)"],
          ["see", "saw – seen (voir)"],
          ["seek", "sought – sought (chercher)"],
          ["sell", "sold – sold (vendre)"],
          ["send", "sent – sent (envoyer)"],
          ["set", "set – set (placer)"],
          ["shake", "shook – shaken (secouer)"],
          ["shine", "shone – shone (briller)"],
          ["shoot", "shot – shot (tirer)"],
          ["show", "showed – shown (montrer)"],
          ["shrink", "shrank – shrunk (rétrécir)"],
          ["shut", "shut – shut (fermer)"],
          ["sing", "sang – sung (chanter)"],
          ["sink", "sank – sunk (couler)"],
          ["sit", "sat – sat (s'asseoir)"],
          ["sleep", "slept – slept (dormir)"],
          ["slide", "slid – slid (glisser)"],
          ["speak", "spoke – spoken (parler)"],
          ["spend", "spent – spent (dépenser)"],
          ["spill", "spilt – spilt (renverser)"],
          ["spin", "spun – spun (tourner)"],
          ["split", "split – split (fendre)"],
          ["spread", "spread – spread (répandre)"],
          ["spring", "sprang – sprung (bondir)"],
          ["stand", "stood – stood (se tenir debout)"],
          ["steal", "stole – stolen (voler)"],
          ["stick", "stuck – stuck (coller)"],
          ["sting", "stung – stung (piquer)"],
          ["strike", "struck – struck (frapper)"],
          ["swear", "swore – sworn (jurer)"],
          ["sweep", "swept – swept (balayer)"],
          ["swim", "swam – swum (nager)"],
          ["swing", "swung – swung (se balancer)"],
          ["take", "took – taken (prendre)"],
          ["teach", "taught – taught (enseigner)"],
          ["tear", "tore – torn (déchirer)"],
          ["tell", "told – told (raconter)"],
          ["think", "thought – thought (penser)"],
          ["throw", "threw – thrown (lancer)"],
          ["understand", "understood – understood (comprendre)"],
          ["wake", "woke – woken (se réveiller)"],
          ["wear", "wore – worn (porter)"],
          ["weep", "wept – wept (pleurer)"],
          ["win", "won – won (gagner)"],
          ["wind", "wound – wound (enrouler)"],
          ["withdraw", "withdrew – withdrawn (retirer)"],
          ["write", "wrote – written (écrire)"]
        ]
      },
      {
        name: "Grammaire",
        cards: [
          ["Present simple", "Habitude ou vérité générale (ex. : I play football every day)."],
          ["Present continuous", "Action en cours au moment où l'on parle (be + verbe-ing)."],
          ["Past simple", "Action passée terminée (ex. : I visited London last year)."],
          ["Present perfect", "Action passée dont le résultat compte encore au présent (have/has + participe passé)."],
          ["Futur avec will", "Décision spontanée ou prédiction (ex. : I will help you)."],
          ["Futur avec going to", "Intention ou prédiction fondée sur un indice visible (ex. : It is going to rain)."],
          ["Comparatif", "Adjectif court + -er ... than ; adjectif long : more + adjectif ... than."],
          ["Superlatif", "Adjectif court : the + -est ; adjectif long : the most + adjectif."],
          ["Modaux can / must / should", "can = capacité, must = obligation, should = conseil."],
          ["Since / for", "since + date de départ ; for + durée (ex. : for two years)."],
          ["There is / there are", "there is + singulier ; there are + pluriel."],
          ["Question au passé", "Auxiliaire did + sujet + base verbale (ex. : Did you see him ?)."]
        ]
      },
      {
        name: "Vocabulaire",
        cards: [
          ["book", "livre"],
          ["school", "école"],
          ["homework", "devoirs"],
          ["breakfast", "petit-déjeuner"],
          ["dinner", "dîner"],
          ["brother / sister", "frère / sœur"],
          ["weather", "temps (météo)"],
          ["job", "métier"],
          ["healthy", "en bonne santé"],
          ["holiday", "vacances"],
          ["to learn", "apprendre"],
          ["to understand", "comprendre"]
        ]
      }
    ]
  },
  {
    name: "SVT",
    subdecks: [
      {
        name: "Biologie",
        cards: [
          ["Cellule", "Plus petite unité vivante du vivant."],
          ["ADN", "Molécule support de l'information génétique."],
          ["Chromosome", "Structure qui contient l'ADN dans le noyau."],
          ["Mitose", "Division cellulaire qui produit deux cellules filles identiques."],
          ["Gène", "Portion d'ADN qui détermine un caractère."],
          ["Vaccin", "Substance qui permet au corps de se protéger contre une maladie."],
          ["Membrane plasmique", "Frontière de la cellule qui contrôle les échanges."],
          ["Photosynthèse", "Production de matière organique par les végétaux grâce à la lumière, au CO₂ et à l'eau."],
          ["Respiration cellulaire", "Consommation de dioxygène et de glucose pour produire de l'énergie."],
          ["Système immunitaire", "Ensemble des défenses de l'organisme contre les agents infectieux."],
          ["Digestion", "Décomposition des aliments en nutriments assimilables par l'organisme."],
          ["Circulation sanguine", "Transport du sang par le cœur et les vaisseaux dans tout l'organisme."],
          ["Neurone", "Cellule du système nerveux qui transmet des messages sous forme de signaux électriques."],
          ["Hormone", "Substance produite par une glande et transportée par le sang pour agir sur un organe."]
        ]
      },
      {
        name: "Géologie",
        cards: [
          ["Cycle de l'eau", "Mouvement continu de l'eau entre évaporation, condensation, précipitations et ruissellement."],
          ["Roche magmatique", "Roche née du refroidissement du magma (ex. : granite, basalte)."],
          ["Roche sédimentaire", "Roche formée par l'accumulation et la compaction de sédiments (ex. : calcaire, grès)."],
          ["Roche métamorphique", "Roche transformée par une forte pression ou température (ex. : marbre)."],
          ["Séisme", "Secousse du sol due à la rupture de roches en profondeur."],
          ["Volcan", "Relief formé par l'émission de magma, de cendres et de gaz."],
          ["Tectonique des plaques", "Théorie selon laquelle la lithosphère est découpée en plaques mobiles."],
          ["Érosion", "Usure et transport des roches par l'eau, le vent ou la glace."],
          ["Cycle des roches", "Transformations successives entre roches magmatiques, sédimentaires et métamorphiques."],
          ["Magma", "Roche fondue en profondeur."],
          ["Faille", "Fracture de l'écorce terrestre avec déplacement des deux blocs."],
          ["Nappe phréatique", "Réserve d'eau souterraine contenue dans les roches perméables."]
        ]
      },
      {
        name: "Écologie",
        cards: [
          ["Écosystème", "Ensemble formé par un milieu et les êtres vivants qui l'habitent."],
          ["Chaîne alimentaire", "Suite d'êtres vivants où chacun mange le précédent."],
          ["Biodiversité", "Diversité des êtres vivants dans un milieu."],
          ["Cycle du carbone", "Circulation du carbone entre l'atmosphère, les êtres vivants et le sol."],
          ["Effet de serre", "Piégeage d'une partie du rayonnement infrarouge par certains gaz de l'atmosphère."],
          ["Développement durable", "Développement qui concilie économie, société et environnement."],
          ["Énergies renouvelables", "Énergies qui se reconstituent naturellement (solaire, éolien, hydraulique...)."],
          ["Pollution", "Introduction de substances nuisibles dans l'environnement."],
          ["Producteur primaire", "Être vivant qui fabrique sa matière organique par photosynthèse (ex. : plantes)."],
          ["Consommateur", "Être vivant qui se nourrit d'autres êtres vivants."],
          ["Décomposeur", "Être vivant qui recycle la matière morte (ex. : champignons, bactéries)."],
          ["Niche écologique", "Ensemble des conditions et ressources nécessaires à une espèce."]
        ]
      }
    ]
  },
  {
    name: "Physique-Chimie",
    subdecks: [
      {
        name: "Physique",
        cards: [
          ["Formule de la vitesse", "v = d ÷ t"],
          ["Poids d'un objet", "P = m × g"],
          ["Loi d'Ohm", "U = R × I"],
          ["Énergie cinétique", "Ec = 1/2 × m × v²"],
          ["Énergie potentielle de pesanteur", "Ep = m × g × h"],
          ["Puissance électrique", "P = U × I"],
          ["Loi des mailles", "La somme des tensions le long d'une maille est nulle."],
          ["Loi des nœuds", "La somme des intensités qui arrivent à un nœud est égale à la somme de celles qui en repartent."],
          ["Fréquence et période", "f = 1 ÷ T"],
          ["Vitesse de la lumière dans le vide", "Environ 300 000 km/s."],
          ["Vitesse du son dans l'air", "Environ 340 m/s."],
          ["Loi de la gravitation universelle", "F = G × (m₁ × m₂) ÷ d²"],
          ["Principe d'inertie", "Un objet immobile reste immobile et un objet en mouvement reste en mouvement si les forces qui s'exercent sur lui se compensent."],
          ["Énergie et puissance", "E = P × t"]
        ]
      },
      {
        name: "Chimie",
        cards: [
          ["Molécule d'eau", "H₂O"],
          ["Symbole du fer", "Fe"],
          ["Symbole du sodium", "Na"],
          ["Atome", "Constitué d'un noyau (protons et neutrons) et d'électrons."],
          ["Ion", "Atome ou groupe d'atomes qui a gagné ou perdu des électrons."],
          ["Réaction chimique", "Transformation au cours de laquelle des réactifs deviennent des produits."],
          ["Acide", "Espèce chimique qui libère des ions H⁺ dans l'eau."],
          ["Base", "Espèce chimique qui capte des ions H⁺ dans l'eau."],
          ["pH neutre", "pH = 7"],
          ["Conservation de la masse", "Lors d'une réaction chimique, la masse des réactifs consommés est égale à celle des produits formés."],
          ["Tableau périodique", "Tableau qui classe les éléments chimiques par numéro atomique croissant."],
          ["Mélange homogène", "Mélange dont on ne distingue pas les constituants à l'œil nu."],
          ["Mélange hétérogène", "Mélange dont on distingue au moins deux constituants à l'œil nu."],
          ["Dioxyde de carbone", "CO₂"],
          ["Chlorure de sodium", "NaCl"],
          ["Mole", "Quantité de matière contenant 6,02 × 10²³ entités (nombre d'Avogadro)."]
        ]
      },
      {
        name: "Unités et grandeurs",
        cards: [
          ["Unité de l'intensité électrique", "L'ampère (A)"],
          ["Unité de la tension électrique", "Le volt (V)"],
          ["Unité de la résistance électrique", "L'ohm (Ω)"],
          ["Unité de l'énergie", "Le joule (J)"],
          ["Unité de la puissance", "Le watt (W)"],
          ["Unité de la force", "Le newton (N)"],
          ["Unité de la masse", "Le kilogramme (kg)"],
          ["Unité du volume", "Le mètre cube (m³) ou le litre (L)"],
          ["Unité de la température", "Le kelvin (K) ou le degré Celsius (°C)"],
          ["Unité de la fréquence", "Le hertz (Hz)"],
          ["Unité de la masse volumique", "Le kilogramme par mètre cube (kg/m³)"]
        ]
      }
    ]
  }
]
