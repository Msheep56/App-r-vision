// Fiches de révision préremplies, réservées à la version payante.
// Contenus inspirés des programmes du collège et du lycée.
const PRELOADED_SHEETS = [
  {
    "title": "Théorème de Pythagore et trigonométrie",
    "level": "college",
    "subject": "Mathématiques",
    "content": "THÉORÈME DE PYTHAGORE\nDans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés :\na² + b² = c² (c = hypoténuse).\n\nRéciproque : si a² + b² = c², alors le triangle est rectangle.\nContraposée : si a² + b² ≠ c², le triangle n'est pas rectangle.\n\nTRIGONOMÉTRIE (triangle rectangle)\ncos(angle) = côté adjacent / hypoténuse\nsin(angle) = côté opposé / hypoténuse\ntan(angle) = côté opposé / côté adjacent\nRelations utiles : cos² + sin² = 1 ; tan = sin / cos.\n\nValeurs à connaître : cos 0° = 1, cos 60° = 0,5 ; sin 30° = 0,5, sin 90° = 1 ; tan 45° = 1."
  },
  {
    "title": "Fonctions linéaires et affines",
    "level": "lycee",
    "subject": "Mathématiques",
    "content": "FONCTION LINÉAIRE\nf(x) = ax : la droite passe par l'origine (0 ; 0).\na est le coefficient directeur : si a > 0 la fonction est croissante, si a < 0 elle est décroissante.\n\nFONCTION AFFINE\nf(x) = ax + b : la droite coupe l'axe des ordonnées en (0 ; b).\nb est l'ordonnée à l'origine.\nPour calculer a à partir de deux points A(xA ; yA) et B(xB ; yB) :\na = (yB − yA) / (xB − xA).\n\nEXEMPLES\nf(x) = 2x + 3 : a = 2, b = 3.\nTableau de valeurs : x = 0 → 3 ; x = 1 → 5 ; x = −1 → 1.\nSens de variation : f(x) = −3x + 1 est décroissante car a < 0."
  },
  {
    "title": "Équations, inéquations et systèmes",
    "level": "college",
    "subject": "Mathématiques",
    "content": "RÉSOUDRE UNE ÉQUATION\nOn peut ajouter, soustraire, multiplier ou diviser (par un nombre non nul) les deux membres par un même nombre.\nExemple : 3x − 5 = 7 → 3x = 12 → x = 4.\n\nINÉQUATIONS\nMême méthode, mais si on multiplie ou divise par un nombre négatif, on change le sens de l'inégalité.\nExemple : −2x > 6 → x < −3.\n\nSYSTÈMES D'ÉQUATIONS\nMéthode par substitution ou par combinaison.\nExemple : x + y = 10 et x − y = 2 → en additionnant : 2x = 12 donc x = 6, puis y = 4.\nSolution : (6 ; 4).\n\nÉQUATION PRODUIT\nA × B = 0 équivaut à A = 0 ou B = 0."
  },
  {
    "title": "Statistiques et probabilités",
    "level": "college",
    "subject": "Mathématiques",
    "content": "STATISTIQUES\nMoyenne = somme des valeurs ÷ effectif total.\nMédiane = valeur qui partage la série en deux effectifs égaux.\nÉtendue = valeur maximale − valeur minimale.\nQuartiles : Q1 et Q3 partagent la série en quatre parties de même effectif ; écart interquartile = Q3 − Q1.\n\nPROBABILITÉS\nProbabilité d'un événement = nombre de cas favorables ÷ nombre de cas possibles (équiprobabilité).\n0 ≤ P(A) ≤ 1.\nP(événement contraire) = 1 − P(A).\nP(A ou B) = P(A) + P(B) − P(A et B).\nUn arbre pondéré aide à calculer des probabilités conditionnelles : on multiplie le long des branches, on additionne les chemins."
  },
  {
    "title": "Dérivation et étude de fonctions",
    "level": "lycee",
    "subject": "Mathématiques",
    "content": "NOMBRE DÉRIVÉ\nf'(a) est le coefficient directeur de la tangente à la courbe de f au point d'abscisse a.\nÉquation de la tangente : y = f'(a)(x − a) + f(a).\n\nDÉRIVÉES USUELLES\n(xⁿ)' = n xⁿ⁻¹ ; (1/x)' = −1/x² ; (√x)' = 1/(2√x)\n(eˣ)' = eˣ ; (ln x)' = 1/x\n(u + v)' = u' + v' ; (uv)' = u'v + uv' ; (u/v)' = (u'v − uv') / v².\n\nÉTUDE D'UNE FONCTION\nSigne de f' → variations de f : f' > 0 ⇒ f croissante ; f' < 0 ⇒ f décroissante.\nUn changement de signe de f' donne un extremum (maximum ou minimum).\nLimites et tableau de variations permettent de tracer la courbe."
  },
  {
    "title": "Suites numériques",
    "level": "lycee",
    "subject": "Mathématiques",
    "content": "DÉFINITIONS\nUne suite (uₙ) associe à chaque entier naturel n un nombre réel uₙ.\nSuite croissante : uₙ₊₁ ≥ uₙ ; décroissante : uₙ₊₁ ≤ uₙ.\n\nSUITE ARITHMÉTIQUE\nOn ajoute toujours la même raison r : uₙ₊₁ = uₙ + r.\nTerme général : uₙ = u₀ + n r.\nSomme des n premiers termes : S = (nombre de termes) × (premier + dernier) / 2.\n\nSUITE GÉOMÉTRIQUE\nOn multiplie toujours par la même raison q : uₙ₊₁ = q uₙ.\nTerme général : uₙ = u₀ × qⁿ.\nSomme : S = u₀ × (1 − q^(n+1)) / (1 − q) si q ≠ 1.\n\nMoyens : démontrer par récurrence, étudier le signe de uₙ₊₁ − uₙ ou comparer uₙ₊₁ / uₙ à 1."
  },
  {
    "title": "Les figures de style",
    "level": "college",
    "subject": "Français",
    "content": "FIGURES D'ANALOGIE\nComparaison : rapproche deux éléments avec un outil (comme, tel que, semblable à).\nMétaphore : rapproche deux éléments sans outil de comparaison.\nPersonnification : attribue des traits humains à une chose ou un animal.\nAllégorie : représente une idée abstraite sous une forme concrète.\n\nFIGURES D'INSISTANCE\nHyperbole : exagération.\nAnaphore : répétition d'un mot ou groupe en début de phrase ou de vers.\nGradation : énumération d'intensité croissante ou décroissante.\nRépétition / parallélisme.\n\nFIGURES D'OPPOSITION\nAntithèse : oppose deux idées ou deux mots.\nOxymore : rapproche deux termes de sens contraire dans le même groupe.\nLitote : dit moins pour faire entendre plus (« Va, je ne te hais point »).\nEuphémisme : atténue une idée désagréable.\n\nFIGURES DE SONORITÉ\nAllitération : répétition de consonnes. Assonance : répétition de voyelles.\nOnomatopée : mot imitant un bruit."
  },
  {
    "title": "Registres littéraires",
    "level": "lycee",
    "subject": "Français",
    "content": "REGISTRE LYRIQUE\nExprime des sentiments personnels (amour, mélancolie, joie) ; marques : première personne, exclamations, rythme musical.\n\nREGISTRE PATHÉTIQUE\nCherche à émouvoir et à faire naître la compassion du lecteur (souffrance, malheur).\n\nREGISTRE TRAGIQUE\nMontre un héros confronté à un destin inéluctable, à la fatalité, à la mort ; inspire terreur et pitié.\n\nREGISTRE COMIQUE\nFait rire : comique de mots (jeux de mots), de gestes, de situation, de caractère, de mœurs.\n\nREGISTRE SATIRIQUE\nSe moque pour critiquer les défauts d'une personne ou d'une société ; ironie, caricature.\n\nREGISTRE ÉPIQUE\nCélèbre des exploits héroïques dans un cadre grandiose ; amplification, hyperboles.\n\nREGISTRE FANTASTIQUE\nIntroduit un élément surnaturel dans un cadre réaliste et laisse le lecteur hésiter.\n\nREGISTRE RÉALISTE\nReprésente le réel avec précision et objectivité (descriptions détaillées, personnages ordinaires)."
  },
  {
    "title": "Genres littéraires",
    "level": "college",
    "subject": "Français",
    "content": "LE ROMAN\nRécit de fiction en prose, long, avec personnages, intrigue et cadre. Sous-genres : réaliste, policier, historique, science-fiction, autobiographique, d'aventure.\n\nLA NOUVELLE\nRécit bref, souvent centré sur une chute ou un retournement final ; peu de personnages.\n\nLE CONTE ET LA FABLE\nConte : récit merveilleux ou fantastique, souvent destiné à la jeunesse.\nFable : court récit (souvent en vers) qui se termine par une morale ; personnages souvent des animaux.\n\nLE THÉÂTRE\nTexte destiné à la représentation : comédie (rire, dénouement heureux) et tragédie (destin, mort, catharsis). Les didascalies donnent les indications de mise en scène.\n\nLA POÉSIE\nTexte en vers ou en prose poétique ; importance du rythme, des sonorités, des images. Formes : sonnet, ballade, poème en prose.\n\nL'AUTOBIOGRAPHIE\nL'auteur raconte sa propre vie ; pacte autobiographique (identité auteur/narrateur/personnage).\n\nL'ESSAI\nTexte argumentatif en prose qui expose et défend une thèse."
  },
  {
    "title": "Conjugaison et valeurs des temps",
    "level": "college",
    "subject": "Français",
    "content": "PRÉSENT\nEmplois : énonciation (action en cours), vérité générale, habitude, narration (présent de narration), futur proche.\n\nIMPARFAIT\nFormation : radical du présent avec « nous » + terminaisons -ais, -ais, -ait, -ions, -iez, -aient.\nValeurs : description, arrière-plan, habitude dans le passé, action en cours.\n\nPASSÉ SIMPLE\nActions ponctuelles et achevées dans un récit au passé ; premier plan.\n\nPASSÉ COMPOSÉ\nAction passée terminée liée au présent (passé composé = auxiliaire avoir/être au présent + participe passé).\n\nPLUS-QUE-PARFAIT\nAction antérieure à une autre action passée (auxiliaire à l'imparfait + participe passé).\n\nFUTUR SIMPLE / FUTUR ANTÉRIEUR\nFutur simple : action à venir ; futur antérieur : action future antérieure à une autre action future.\n\nCONDITIONNEL PRÉSENT\nSouhait, hypothèse, politesse, futur dans le passé.\n\nSUBJONCTIF PRÉSENT\nAprès « que » exprimant le souhait, le doute, l'obligation, l'émotion (il faut que, je veux que...)."
  },
  {
    "title": "Méthode du commentaire de texte",
    "level": "lycee",
    "subject": "Français",
    "content": "1. LIRE ET COMPRENDRE\nLire le texte plusieurs fois, repérer le genre, le type de texte, l'auteur, le contexte éventuel et l'idée principale.\n\n2. ANALYSER\nRepérer les procédés : figures de style, champs lexicaux, registres, temps verbaux, rythme des phrases, sonorités, point de vue, ponctuation. Toujours relier un procédé à un effet de sens.\n\n3. CONSTRUIRE UN PLAN\nChoisir un plan en deux ou trois axes qui suit le mouvement du texte (exemple : description → émotion → réflexion). Chaque partie contient des sous-parties avec citations.\n\n4. RÉDIGER\nIntroduction : présentation du texte (auteur, genre, date), situation du passage, problématique, annonce du plan.\nDéveloppement : une idée par paragraphe, appuyée par une citation analysée.\nConclusion : bilan et ouverture.\n\nCONSEIL\nRéutiliser les citations entre guillemets et expliquer leur effet ; éviter la paraphrase."
  },
  {
    "title": "Méthode de la dissertation",
    "level": "lycee",
    "subject": "Français",
    "content": "1. ANALYSER LE SUJET\nRepérer les mots-clés, les consignes (« discutez », « illustrez », « vous demandez-vous si... »), dégager la problématique.\n\n2. TROUVER DES IDÉES\nMobiliser les œuvres, la culture personnelle et les lectures ; noter exemples et citations.\n\n3. ORGANISER SON PLAN\nPlan dialectique : thèse (réponse 1) → antithèse (réponse 2) → synthèse/dépassement.\nPlan thématique : plusieurs aspects du sujet.\nChaque partie comporte plusieurs paragraphes argumentés.\n\n4. RÉDIGER\nIntroduction : accroche, définition des termes, problématique, annonce du plan.\nDéveloppement : idée → argument → exemple précis (référence culturelle) → analyse.\nConclusion : réponse à la problématique + ouverture.\nTransitions entre les parties.\n\nILLUSTRER\nLes exemples peuvent venir de la littérature, du cinéma, des Sciences humaines ; ils doivent être précis et analysés."
  },
  {
    "title": "L'argumentation",
    "level": "lycee",
    "subject": "Français",
    "content": "FILET D'UNE ARGUMENTATION\nThèse (idée défendue) → arguments (raisons) → exemples (faits, citations) → conclusion.\n\nTYPES D'ARGUMENTS\nArgument de valeur, argument logique, argument d'autorité (citation, spécialiste), argument par l'exemple, argument par les conséquences.\n\nCONNECTEURS LOGIQUES\nAddition : de plus, en outre, par ailleurs.\nOpposition : mais, cependant, toutefois, néanmoins.\nCause : car, parce que, puisque, en effet.\nConséquence : donc, ainsi, par conséquent.\nIllustration : par exemple, notamment, ainsi.\nConclusion : en conclusion, en définitive, finalement.\n\nREGISTRES ET PROCÉDÉS\nConvaincre : s'adresser à la raison (logique, exemples, chiffres).\nPersuader : s'adresser aux sentiments (registre pathétique, éthique, appel à la solidarité).\nProcédés : questions rhétoriques, hyperboles, apostrophes, exclamations, ironie."
  },
  {
    "title": "Repères historiques du collège",
    "level": "college",
    "subject": "Histoire-Géographie",
    "content": "ANTIQUITÉ\nIIIe millénaire av. J.-C. : début de l'écriture. Athènes au Ve siècle av. J.-C. : apogée de la démocratie grecque. 52 av. J.-C. : Alésia, victoire de César sur Vercingétorix. 476 : chute de l'Empire romain d'Occident.\n\nMOYEN ÂGE\n496 : baptême de Clovis. 800 : couronnement de Charlemagne. XIIe siècle : âge d'or de la féodalité, essor des villes et du commerce. 1453 : chute de Constantinople.\n\nÉPOQUE MODERNE\n1492 : Christophe Colomb atteint l'Amérique. 1572 : massacre de la Saint-Barthélemy. 1598 : édit de Nantes. 1661–1715 : règne personnel de Louis XIV.\n\nRÉVOLUTIONS ET XIXe SIÈCLE\n1789 : Révolution française. 1815 : congrès de Vienne. 1848 : abolition de l'esclavage en France. 1885 : loi Jules Ferry sur l'école."
  },
  {
    "title": "La Révolution française et l'Empire",
    "level": "college",
    "subject": "Histoire-Géographie",
    "content": "1789 : DÉCLENCHEMENT\nMai : États généraux. 20 juin : serment du Jeu de paume. 14 juillet : prise de la Bastille. 4 août : abolition des privilèges. 26 août : Déclaration des droits de l'homme et du citoyen.\n\n1791–1792 : RÉVOLUTION POLITIQUE\n1791 : première Constitution ; monarchie constitutionnelle.\n1792 : proclamation de la République (21 septembre) ; bataille de Valmy.\n\n1793–1794 : LA TERREUR\nExécution de Louis XVI (21 janvier 1793). Robespierre et le Comité de salut public. Chute de Robespierre : 9 thermidor an II (28 juillet 1794).\n\n1795–1799 : LE DIRECTOIRE\nRégime instable ; montée en puissance de Napoléon Bonaparte.\n\n1799–1815 : NAPOLÉON\nCoup d'État du 18 brumaire (1799) ; Consulat ; sacre de Napoléon empereur (1804) ; Code civil (1804).\nDéfaite de Waterloo (1815) : fin de l'Empire."
  },
  {
    "title": "Les deux Guerres mondiales",
    "level": "college",
    "subject": "Histoire-Géographie",
    "content": "PREMIÈRE GUERRE MONDIALE (1914–1918)\nCauses : nationalismes, alliances (Triple-Entente / Triple-Alliance), course aux armements. 28 juin 1914 : assassinat de François-Ferdinand à Sarajevo.\nGuerre de tranchées, guerre totale, mobilisation des civils et des économies. 1917 : entrée en guerre des États-Unis, révolution russe. 11 novembre 1918 : armistice. Traité de Versailles (1919).\n\nSECONDE GUERRE MONDIALE (1939–1945)\n1er septembre 1939 : invasion de la Pologne ; 1939–1945 : conflit mondial.\nRégimes totalitaires : nazisme, fascisme. Shoah : génocide des Juifs d'Europe par les nazis (environ 6 millions de victimes), camps de concentration et d'extermination.\n1940 : défaite française, appel du 18 juin du général de Gaulle, Régime de Vichy.\n1941 : opération Barbarossa, attaque de Pearl Harbor. 1942–1943 : tournant (Stalingrad, Midway, débarquement en Afrique du Nord). 6 juin 1944 : débarquement de Normandie. 8 mai 1945 : capitulation allemande ; 2 septembre 1945 : capitulation japonaise."
  },
  {
    "title": "Guerre froide et décolonisation",
    "level": "lycee",
    "subject": "Histoire-Géographie",
    "content": "LA GUERRE FROIDE (1947–1991)\nAffrontement indirect entre les États-Unis (bloc de l'Ouest, capitaliste) et l'URSS (bloc de l'Est, communiste).\n1947 : doctrine Truman et plan Marshall. 1948–1949 : blocus de Berlin. 1961 : mur de Berlin. 1962 : crise des missiles de Cuba. 1989 : chute du mur de Berlin. 1991 : disparition de l'URSS.\n\nDÉCOLONISATION\nAprès 1945, les empires coloniaux s'effondrent. 1947 : indépendance de l'Inde. 1954 : fin de la guerre d'Indochine (accords de Genève). 1956 : indépendance du Maroc et de la Tunisie. 1960 : indépendance de nombreux pays africains. 1962 : accords d'Évian, fin de la guerre d'Algérie.\n\nNON-ALIGNEMENT\nConférence de Bandung (1955) : affirmation des jeunes États indépendants face aux deux blocs."
  },
  {
    "title": "La construction européenne",
    "level": "lycee",
    "subject": "Histoire-Géographie",
    "content": "1950 : déclaration Schuman proposant de mettre en commun le charbon et l'acier.\n1951 : traité de Paris → CECA (Communauté européenne du charbon et de l'acier) entre 6 pays fondateurs : France, RFA, Italie, Belgique, Pays-Bas, Luxembourg.\n1957 : traité de Rome → CEE (Communauté économique européenne) et Euratom.\n1992 : traité de Maastricht → création de l'Union européenne et projet de monnaie unique.\n1995 : espace Schengen (libre circulation des personnes).\n2002 : mise en circulation de l'euro.\nTraité de Lisbonne (2007, en vigueur 2009) : réforme des institutions, personnalité juridique de l'UE.\nBrexit : référendum britannique de 2016 ; sortie du Royaume-Uni de l'UE en 2020.\n\nVALEURS\nPaix, respect des droits de l'homme, démocratie, État de droit, solidarité."
  },
  {
    "title": "Mondialisation et métropoles",
    "level": "lycee",
    "subject": "Histoire-Géographie",
    "content": "MONDIALISATION\nProcessus de mise en relation croissante des territoires, des économies et des sociétés à l'échelle mondiale.\nActeurs : firmes transnationales, États, organisations internationales, ONG, individus.\nFlux : marchandises, capitaux, informations, personnes.\nEspaces : pôles dominants (Triade : Amérique du Nord, Europe, Asie orientale), pays émergents, régions marginalisées.\n\nMÉTROPOLES\nGrandes villes qui concentrent les activités et les fonctions de commandement. La métropolisation renforce les inégalités entre quartiers et entre villes.\n\nLITTORALISATION\nConcentration des populations et des activités sur les littoraux, facteur de tensions et d'enjeux environnementaux.\n\nINÉGALITÉS\nFracture numérique, inégalités de développement, dépendance aux matières premières."
  },
  {
    "title": "Développement durable et climat",
    "level": "college",
    "subject": "Histoire-Géographie",
    "content": "DÉVELOPPEMENT DURABLE\nDéveloppement qui répond aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs (rapport Brundtland, 1987).\nTrois piliers : économique, social, environnemental.\n\nCHANGEMENT CLIMATIQUE\nCauses : émissions de gaz à effet de serre liées aux activités humaines (énergies fossiles, déforestation, agriculture, transport).\nConséquences : hausse des températures, fonte des glaciers, montée des eaux, événements extrêmes, atteintes à la biodiversité.\nCoopération internationale : COP, Accord de Paris (2015) visant à limiter le réchauffement bien en dessous de 2 °C.\n\nSOLUTIONS\nTransition énergétique, énergies renouvelables, sobriété, adaptation des territoires, protection des écosystèmes."
  },
  {
    "title": "Valeurs et symboles de la République",
    "level": "college",
    "subject": "EMC",
    "content": "DEVISE ET SYMBOLES\nLiberté, Égalité, Fraternité.\nDrapeau tricolore (bleu, blanc, rouge), Marseillaise, Marianne, devise, 14 juillet, coq gaulois.\n\nLAÏCITÉ\nPrincipe de séparation des Églises et de l'État, garanti par la loi de 1905. Elle assure la liberté de conscience et l'égalité de tous devant la loi.\n\nDROITS ET DEVOIRS DU CITOYEN\nDroits : liberté d'expression, de vote, de circulation, droit à l'éducation, à la santé, à la protection sociale.\nDevoirs : respecter la loi et les autres, payer ses impôts, participer à la défense, voter.\n\nÉTAT DE DROIT\nLa puissance publique est soumise au droit ; la justice est indépendante et protège les libertés."
  },
  {
    "title": "Les temps en anglais",
    "level": "lycee",
    "subject": "Anglais",
    "content": "PRESENT SIMPLE\nHabitudes, vérités générales : I play tennis every Sunday. He works in London.\nNégation : do/does not + verbe. Question : Do/Does + sujet + verbe ?\n\nPRESENT CONTINUOUS\nAction en cours ou temporaire : be + verbe-ing. I am reading now. They are staying in Paris this week.\n\nPAST SIMPLE\nAction passée terminée : I visited Rome last year. Verbes irréguliers : go → went, see → saw.\nNégation : didn't + base verbale. Question : Did + sujet + base verbale ?\n\nPRESENT PERFECT\nAction passée dont le résultat compte au présent : have/has + participe passé. I have lost my keys.\nAvec : just, already, yet, ever, never, since, for.\n\nFUTUR\nwill + base verbale : décision spontanée, prédiction.\nbe going to + base verbale : intention, prédiction fondée sur un indice.\n\nMODAUX\ncan (capacité), must (obligation), should (conseil), may (permission/possibilité)."
  },
  {
    "title": "Verbes irréguliers essentiels",
    "level": "college",
    "subject": "Anglais",
    "content": "be – was/were – been (être)\nhave – had – had (avoir)\ndo – did – done (faire)\ngo – went – gone (aller)\nsee – saw – seen (voir)\ncome – came – come (venir)\ntake – took – taken (prendre)\ngive – gave – given (donner)\nget – got – got (obtenir)\nmake – made – made (fabriquer)\nknow – knew – known (savoir)\nthink – thought – thought (penser)\nsay – said – said (dire)\ntell – told – told (raconter)\nfind – found – found (trouver)\nlose – lost – lost (perdre)\nleave – left – left (quitter)\nfeel – felt – felt (se sentir)\nbuy – bought – bought (acheter)\nbring – brought – brought (apporter)\nspeak – spoke – spoken (parler)\nwrite – wrote – written (écrire)\nread – read – read (lire)\neat – ate – eaten (manger)\ndrink – drank – drunk (boire)\nsleep – slept – slept (dormir)\nrun – ran – run (courir)\nsing – sang – sung (chanter)\nswim – swam – swum (nager)\nteach – taught – taught (enseigner)"
  },
  {
    "title": "Connecteurs et vocabulaire utile en anglais",
    "level": "lycee",
    "subject": "Anglais",
    "content": "CONNECTEURS LOGIQUES\nAddition : moreover, furthermore, in addition, also.\nOpposition : however, nevertheless, on the other hand, whereas.\nCause : because, since, as, due to.\nConséquence : therefore, thus, as a result, consequently.\nExemple : for example, for instance, such as.\nConclusion : to sum up, in conclusion, finally.\n\nEXPRESSIONS UTILES\nIn my opinion... / I think that... (à mon avis)\nFirst of all... / Firstly... (tout d'abord)\nOn the one hand... on the other hand... (d'une part... d'autre part...)\nIt is important to note that... (il est important de noter que)\nAccording to... (selon...)\n\nVOCABULAIRE DE LA CLASSE\nhomework (devoirs), subject (matière), exam (examen), to revise (réviser), to improve (améliorer), knowledge (connaissances), skills (compétences), goal (objectif)."
  },
  {
    "title": "La cellule, l'ADN et la génétique",
    "level": "college",
    "subject": "SVT",
    "content": "LA CELLULE\nUnité structurale et fonctionnelle du vivant. Elle possède une membrane plasmique, un cytoplasme et, chez les eucaryotes, un noyau.\nMitose : division cellulaire qui produit deux cellules filles identiques (même nombre de chromosomes).\n\nADN ET GÈNES\nL'ADN est le support de l'information génétique. Il est constitué de deux brins enroulés en double hélice.\nUn gène est une portion d'ADN qui détermine un caractère.\nLes chromosomes sont constitués d'ADN et de protéines ; l'espèce humaine possède 46 chromosomes (23 paires).\n\nGÉNÉTIQUE\nAllèle : version d'un gène. Génotype : ensemble des allèles d'un individu. Phénotype : ensemble des caractères observables.\nAllèle dominant / récessif. Croisement : échiquier de croisement.\nMutation : modification de la séquence de l'ADN, source de diversité génétique."
  },
  {
    "title": "Photosynthèse et respiration cellulaire",
    "level": "college",
    "subject": "SVT",
    "content": "PHOTOSYNTHÈSE\nLes végétaux chlorophylliens fabriquent de la matière organique à partir de matière minérale (eau, dioxyde de carbone) et d'énergie lumineuse, en présence de chlorophylle (chloroplastes).\nÉquation simplifiée : 6 CO₂ + 6 H₂O + lumière → C₆H₁₂O₆ + 6 O₂.\nElle se déroule dans les chloroplastes et libère du dioxygène.\n\nRESPIRATION CELLULAIRE\nDégradation de la matière organique (glucose) en présence de dioxygène pour produire de l'énergie utilisable par la cellule.\nÉquation simplifiée : C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + énergie.\nElle se déroule dans les mitochondries et se produit chez tous les êtres vivants (végétaux compris).\n\nLIEN\nLa photosynthèse produit la matière organique et le dioxygène ; la respiration les consomme pour libérer l'énergie nécessaire au fonctionnement des cellules."
  },
  {
    "title": "Géologie : plaques, séismes et volcans",
    "level": "college",
    "subject": "SVT",
    "content": "TECTONIQUE DES PLAQUES\nLa lithosphère est découpée en plaques mobiles qui se déplacent de quelques centimètres par an.\nFrontières divergentes : écartement (dorsales océaniques), création de croûte océanique.\nFrontières convergentes : subduction (une plaque plonge sous une autre) ou collision (chaînes de montagnes).\nFrontières transformantes : coulissage (failles).\n\nSÉISMES\nRupture de roches en profondeur (foyer), libération d'énergie, ondes sismiques. L'épicentre est le point en surface. Les séismes se concentrent aux frontières de plaques.\n\nVOLCANISME\nMagma remonte en surface. Volcan effusif (lave fluide, coulées) et volcan explosif (lave visqueuse, nuées ardentes, cendres). Volcans situés surtout aux zones de subduction et aux dorsales.\n\nROCHES\nMagmatiques (granite, basalte), sédimentaires (calcaire, grès), métamorphiques (marbre). Cycle des roches."
  },
  {
    "title": "Écologie et biodiversité",
    "level": "college",
    "subject": "SVT",
    "content": "ÉCOSYSTÈME\nEnsemble formé par un milieu (biotope) et les êtres vivants qui l'habitent (biocénose), ainsi que leurs interactions.\n\nCHAÎNES ALIMENTAIRES\nProducteurs primaires (plantes photosynthétiques) → consommateurs primaires (herbivores) → consommateurs secondaires (carnivores) → décomposeurs.\nChaque niveau transfère une partie de l'énergie ; une grande partie est perdue.\n\nCYCLES\nCycle de la matière (carbone, azote, eau) assuré par les échanges entre êtres vivants et milieu.\nFlux d'énergie : origine solaire pour presque tous les écosystèmes.\n\nBIODIVERSITÉ\nDiversité des espèces, des gènes et des écosystèmes. Menaces : destruction des habitats, pollution, surexploitation, changement climatique.\nProtection : aires protégées, réduction des pollutions, développement durable."
  },
  {
    "title": "Électricité : lois et grandeurs",
    "level": "college",
    "subject": "Physique-Chimie",
    "content": "GRANDEURS ET UNITÉS\nTension U en volts (V), intensité I en ampères (A), résistance R en ohms (Ω), puissance P en watts (W), énergie E en joules (J) ou en kilowattheures (kWh).\n\nLOI D'OHM\nU = R × I. La résistance R = U / I.\n\nPUISSANCE ET ÉNERGIE\nP = U × I (en courant continu) ; E = P × t (t en secondes pour obtenir des joules).\n1 kWh = 3,6 × 10⁶ J.\n\nCIRCUITS\nLoi des nœuds : la somme des intensités qui arrivent à un nœud est égale à la somme de celles qui en repartent.\nLoi des mailles : la somme des tensions le long d'une maille est nulle.\nCircuit en série : même intensité partout ; en dérivation : même tension aux bornes de chaque branche.\n\nSÉCURITÉ\nCourt-circuit, surintensité, fusibles, disjoncteur, mise à la terre."
  },
  {
    "title": "Mouvement, vitesse et énergie",
    "level": "college",
    "subject": "Physique-Chimie",
    "content": "VITESSE\nv = d / t (distance parcourue divisée par la durée). Unités : m/s ou km/h. 1 m/s = 3,6 km/h.\nMouvement rectiligne uniforme : vitesse constante, trajectoire droite.\n\nÉNERGIE CINÉTIQUE\nEc = ½ × m × v² (m en kg, v en m/s, Ec en J). Elle augmente avec la masse et le carré de la vitesse.\n\nÉNERGIE POTENTIELLE DE PESANTEUR\nEp = m × g × h (g ≈ 9,8 N/kg sur Terre ; h en mètres). Elle augmente avec l'altitude.\n\nÉNERGIE MÉCANIQUE\nEm = Ec + Ep. En l'absence de frottements, l'énergie mécanique se conserve : quand Ec diminue, Ep augmente (et inversement).\n\nTRANSFERTS D'ÉNERGIE\nL'énergie ne se crée pas et ne disparaît pas : elle se transfère et se transforme (travail, chaleur, rayonnement)."
  },
  {
    "title": "Atomes, ions et molécules",
    "level": "college",
    "subject": "Physique-Chimie",
    "content": "L'ATOME\nConstitué d'un noyau (protons chargés positivement + neutrons neutres) et d'électrons (charge négative) qui se déplacent autour.\nNuméro atomique Z = nombre de protons = nombre d'électrons dans un atome neutre.\nUn atome est électriquement neutre.\n\nTABLEAU PÉRIODIQUE\nLes éléments sont classés par numéro atomique croissant ; une ligne = période, une colonne = famille (même nombre d'électrons sur la couche externe).\n\nIONS\nUn ion monoatomique est un atome qui a perdu ou gagné un ou plusieurs électrons.\nCation (charge positive) : perte d'électrons (ex. Na⁺). Anion (charge négative) : gain d'électrons (ex. Cl⁻).\nUn ion monoatomique porte une charge égale à la différence entre protons et électrons.\n\nMOLÉCULES\nUn atome ou groupe d'atomes liés. Formule brute indique la nature et le nombre d'atomes (H₂O, CO₂, CH₄)."
  },
  {
    "title": "Transformations chimiques et pH",
    "level": "college",
    "subject": "Physique-Chimie",
    "content": "TRANSFORMATION CHIMIQUE\nLes réactifs sont consommés et les produits sont formés. Équation : réactifs → produits.\nConservation de la masse et de la charge : l'équation doit être équilibrée (même nombre de chaque type d'atomes de part et d'autre).\n\nCOMBUSTION\nCombustion du méthane : CH₄ + 2 O₂ → CO₂ + 2 H₂O. Une combustion a besoin de dioxygène ; elle libère de l'énergie.\n\npH ET SOLUTIONS\nLe pH mesure l'acidité d'une solution (échelle de 0 à 14).\npH < 7 : acide ; pH = 7 : neutre ; pH > 7 : basique.\nIon H⁺ (ion hydrogène) responsable de l'acidité, ion OH⁻ (hydroxyde) responsable de la basicité.\nAcide : libère des ions H⁺ dans l'eau. Base : capte des ions H⁺.\nRéaction acide + base → sel + eau (neutralisation)."
  },
  {
    "title": "Lois de Newton et gravitation",
    "level": "lycee",
    "subject": "Physique-Chimie",
    "content": "PREMIÈRE LOI (PRINCIPE D'INERTIE)\nSi la somme des forces s'exerçant sur un objet est nulle, alors l'objet est immobile ou en mouvement rectiligne uniforme. Réciproquement, si le mouvement est rectiligne uniforme ou l'objet immobile, la somme des forces est nulle.\n\nDEUXIÈME LOI\nΣ F = m × a (somme des forces en N, masse en kg, accélération en m/s²).\nLe vecteur accélération a la même direction et le même sens que la somme des forces.\n\nTROISIÈME LOI (ACTIONS RÉCIPROQUES)\nSi A exerce une force sur B, alors B exerce sur A une force de même valeur, même direction et sens opposé : F(A→B) = −F(B→A).\n\nGRAVITATION UNIVERSELLE\nF = G × (m₁ × m₂) / d². La force est attractive, proportionnelle aux masses et inversement proportionnelle au carré de la distance.\nPoids : P = m × g ; g ≈ 9,8 N/kg à la surface de la Terre."
  },
  {
    "title": "Agents économiques et marché",
    "level": "lycee",
    "subject": "SES",
    "content": "LES AGENTS ÉCONOMIQUES\nMénages : consomment et épargnent ; fournissent le travail.\nEntreprises : produisent des biens et services, investissent, embauchent.\nÉtat et administrations publiques : produisent des services publics, prélèvent impôts et cotisations, redistribuent.\nBanques et institutions financières : financent les agents économiques.\nReste du monde : échanges internationaux.\n\nLE CIRCUIT ÉCONOMIQUE\nLes agents échangent sur des marchés : marché des biens et services, marché du travail, marché des capitaux. Les flux réels (biens, travail) et monétaires (paiements, revenus) circulent en sens inverse.\n\nMARCHÉ ET PRIX\nSur un marché concurrentiel, l'offre est croissante avec le prix et la demande décroissante. L'équilibre se situe à l'intersection de l'offre et de la demande.\nFacteurs de déplacement : revenus, préférences, coûts de production, nombre d'offreurs, innovations.\nDéfaillances du marché : monopoles, externalités, biens communs, asymétries d'information."
  },
  {
    "title": "Philosophie : méthode et notions",
    "level": "lycee",
    "subject": "Philosophie",
    "content": "MÉTHODE DE LA DISSERTATION\n1. Analyser le sujet : définir chaque terme, repérer les présupposés, formuler une problématique.\n2. Construire un plan : thèse → antithèse → synthèse, ou plan progressif.\n3. Argumenter : chaque partie mobilise des arguments philosophiques et des exemples précis, avec des références (Platon, Descartes, Kant, Rousseau, Nietzsche, Sartre...).\n4. Conclusion : réponse claire à la problématique, sans ouverture artificielle.\n\nNOTIONS À CONNAÎTRE\nLa liberté : libre arbitre, déterminisme, liberté politique.\nLa vérité : opinion, raison, vérité scientifique, relativisme.\nLa conscience : sujet, identité, inconscient.\nLe bonheur : désir, plaisir, devoir, sagesse.\nLa justice : loi, égalité, mérite, droit naturel.\nL'art : imitation, création, beauté, jugement de goût.\n\nCONSEIL\nToujours relier une notion à une thèse et à un exemple ; éviter les généralités vagues."
  },
  {
    "title": "SNT : Internet, web et données",
    "level": "lycee",
    "subject": "SNT",
    "content": "INTERNET ET LE WEB\nInternet est un réseau de réseaux ; le Web est un service qui utilise Internet (pages reliées par des liens hypertextes).\nUne URL permet d'accéder à une ressource. Le protocole HTTP(S) permet l'échange entre client et serveur.\n\nADRESSES ET ROUTAGE\nChaque machine possède une adresse IP. Le DNS traduit les noms de domaine en adresses IP.\nLes données circulent par paquets, acheminés par des routeurs selon des protocoles (TCP/IP).\n\nPAGES WEB\nHTML décrit la structure et le contenu ; CSS met en forme ; JavaScript ajoute de l'interactivité.\nUn document HTML est constitué de balises (head, body, titres, paragraphes, liens, images).\n\nDONNÉES PERSONNELLES\nCollecte, traitement et protection (RGPD, CNIL). Bonnes pratiques : mots de passe solides, attention aux traces laissées en ligne, consentement éclairé."
  },
  {
    "title": "Espagnol : bases et conjugaison",
    "level": "college",
    "subject": "Espagnol",
    "content": "PRÉSENT DE L'INDICATIF\nVerbes en -ar : hablo, hablas, habla, hablamos, habláis, hablan.\nVerbes en -er : como, comes, come, comemos, coméis, comen.\nVerbes en -ir : vivo, vives, vive, vivimos, vivís, viven.\nVerbes irréguliers : ser (soy, eres, es, somos, sois, son), estar (estoy, estás, está, estamos, estáis, están), ir (voy, vas, va, vamos, vais, van), tener (tengo, tienes, tiene, tenemos, tenéis, tienen).\n\nSER OU ESTAR ?\nSer : identité, profession, nationalité, caractéristique durable.\nEstar : état passager, localisation, sentiment ponctuel.\n\nAUTRES BASES\nHay = il y a (invariable).\nGustar : me gusta / me gustan (aimer).\nFutur proche : ir a + infinitif (voy a estudiar).\nPassé composé : haber au présent + participe passé (he estudiado).\nQuestion : ¿...? avec ¿qué?, ¿dónde?, ¿cuándo?, ¿cómo?, ¿por qué?"
  },
  {
    "title": "6e · Le conte et le schéma narratif",
    "subject": "Français",
    "level": "college",
    "year": "6e",
    "content": "LE CONTE\nRécit court, souvent merveilleux, avec des personnages stéréotypés (héros, adjuvant, opposant) et une morale parfois implicite.\n\nLE SCHÉMA NARRATIF\n1. Situation initiale (imparfait)\n2. Élément déclencheur / perturbateur\n3. Péripéties (actions au passé simple)\n4. Dénouement\n5. Situation finale\n\nTEMPS DU RÉCIT\nImparfait : descriptions et arrière-plan. Passé simple : actions successives. Présent de narration possible."
  },
  {
    "title": "6e · La fable et la morale",
    "subject": "Français",
    "level": "college",
    "year": "6e",
    "content": "LA FABLE\nCourt récit souvent en vers, qui met en scène des animaux ou des objets personnifiés pour donner une leçon.\n\nLA MORALE\nElle peut être explicite (exprimée clairement au début ou à la fin) ou implicite (à déduire du récit).\nAuteurs célèbres : Ésope (Antiquité grecque), Jean de La Fontaine (XVIIe siècle)."
  },
  {
    "title": "6e · Les classes grammaticales",
    "subject": "Français",
    "level": "college",
    "year": "6e",
    "content": "LES MOTS VARIABLES\nNom (propre ou commun), déterminant, adjectif qualificatif, pronom, verbe.\n\nLES MOTS INVARIABLES\nAdverbe, préposition, conjonction de coordination (mais, ou, et, donc, or, ni, car), conjonction de subordination, interjection.\n\nMÉTHODE\nPour identifier la classe d'un mot, on regarde ce qu'il désigne, s'il varie en genre/nombre ou en personne/temps, et comment il s'utilise dans la phrase."
  },
  {
    "title": "6e · Les fonctions grammaticales",
    "subject": "Français",
    "level": "college",
    "year": "6e",
    "content": "LES FONCTIONS LIÉES AU VERBE\nSujet : il fait ou subit l'action, il commande l'accord du verbe.\nCOD : complément d'objet direct, répond à qui ? quoi ? sans préposition.\nCOI : complément d'objet indirect, répond à à qui ? de qui ? à quoi ? de quoi ?\nAttribut du sujet : relié au sujet par un verbe d'état (être, sembler, devenir, paraître...).\n\nLES COMPLÉMENTS CIRCONSTANCIELS\nIls indiquent le temps, le lieu, la cause, la manière... et peuvent souvent être supprimés ou déplacés."
  },
  {
    "title": "6e · Présent, imparfait et passé simple",
    "subject": "Français",
    "level": "college",
    "year": "6e",
    "content": "LE PRÉSENT\nActions en cours, vérités générales, habitudes, présent de narration.\n\nL'IMPARFAIT\nRadical du présent avec « nous » + terminaisons : -ais, -ais, -ait, -ions, -iez, -aient.\nValeurs : description, arrière-plan, habitude dans le passé.\n\nLE PASSÉ SIMPLE\nActions ponctuelles et achevées dans le récit.\nTerminaisons des verbes en -er : -ai, -as, -a, -âmes, -âtes, -èrent.\nVerbes irréguliers : être (je fus...), avoir (j'eus...), faire (je fis...)."
  },
  {
    "title": "6e · Les figures de style de base",
    "subject": "Français",
    "level": "college",
    "year": "6e",
    "content": "COMPARAISON\nRapproche deux éléments avec un outil de comparaison : comme, tel que, semblable à, pareil à.\nEx. : « Il est fort comme un lion. »\n\nMÉTAPHORE\nRapproche deux éléments sans outil de comparaison.\nEx. : « Cet homme est un lion. »\n\nPERSONNIFICATION\nAttribue des traits humains à une chose, un animal ou une idée.\nEx. : « Le vent murmure. »\n\nHYPERBOLE\nExagère pour insister. ÉNUMÉRATION : liste de mots ou d'expressions."
  },
  {
    "title": "6e · Nombres entiers et opérations",
    "subject": "Mathématiques",
    "level": "college",
    "year": "6e",
    "content": "PRIORITÉS OPÉRATOIRES\n1. Parenthèses ; 2. Multiplications et divisions ; 3. Additions et soustractions.\nEx. : 3 + 4 × 2 = 3 + 8 = 11.\n\nMULTIPLES, DIVISEURS, NOMBRES PREMIERS\nUn nombre premier a exactement deux diviseurs : 1 et lui-même (2, 3, 5, 7, 11...).\nCritères : divisible par 2 (pair), 3 (somme des chiffres), 5 (finit par 0 ou 5), 9, 10.\n\nDIVISION EUCLIDIENNE\nDividende = diviseur × quotient + reste, avec reste < diviseur."
  },
  {
    "title": "6e · Les nombres décimaux",
    "subject": "Mathématiques",
    "level": "college",
    "year": "6e",
    "content": "ÉCRITURE DÉCIMALE\nPartie entière et partie décimale séparées par une virgule : 12,45 = 12 + 4/10 + 5/100.\nMultiplier par 10, 100, 1000 déplace la virgule vers la droite.\nDiviser par 10, 100, 1000 déplace la virgule vers la gauche.\n\nCOMPARAISON\nOn compare d'abord les parties entières, puis chiffre par chiffre après la virgule.\nEncadrement : 3 < 3,7 < 4.\n\nOPÉRATIONS\nPour additionner ou soustraire, on aligne les virgules et on complète avec des zéros."
  },
  {
    "title": "6e · Les fractions",
    "subject": "Mathématiques",
    "level": "college",
    "year": "6e",
    "content": "DÉFINITION\nUne fraction a/b représente a parts d'un tout partagé en b parts égales (b ≠ 0).\na est le numérateur, b le dénominateur.\n\nFRACTIONS ÉGALES\na/b = (a × k)/(b × k) = (a ÷ k)/(b ÷ k) pour k ≠ 0.\nOn peut simplifier une fraction en divisant numérateur et dénominateur par un même nombre.\n\nCOMPARAISON ET CALCULS\nMême dénominateur : on compare les numérateurs.\nPour additionner, on met au même dénominateur.\nPrendre une fraction d'une quantité : (a/b) × N."
  },
  {
    "title": "6e · La proportionnalité",
    "subject": "Mathématiques",
    "level": "college",
    "year": "6e",
    "content": "RECONNAÎTRE UNE SITUATION DE PROPORTIONNALITÉ\nDeux grandeurs sont proportionnelles si l'on passe de l'une à l'autre en multipliant toujours par le même nombre (coefficient de proportionnalité).\nUn tableau est de proportionnalité si chaque colonne s'obtient en multipliant la première par un même nombre.\n\nPOURCENTAGES\nPrendre t % d'un nombre, c'est multiplier par t/100.\nEx. : 20 % de 50 = 0,20 × 50 = 10.\n\nÉCHELLES\nÉchelle = distance sur le plan / distance réelle (mêmes unités)."
  },
  {
    "title": "6e · Géométrie : points, droites et cercles",
    "subject": "Mathématiques",
    "level": "college",
    "year": "6e",
    "content": "VOCABULAIRE DE BASE\nPoint, droite (infinie), demi-droite, segment (limité par deux points), milieu d'un segment.\nNotation : (AB) droite, [AB] segment, [AB) demi-droite d'origine A.\n\nDROITES PARTICULIÈRES\nDroites perpendiculaires : elles se coupent en formant un angle droit.\nDroites parallèles : elles ne se coupent jamais (elles gardent la même distance).\n\nLE CERCLE\nCercle de centre O et de rayon r : ensemble des points situés à distance r de O.\nDiamètre = 2 × rayon. La corde est un segment joignant deux points du cercle."
  },
  {
    "title": "6e · Angles, symétrie et aires",
    "subject": "Mathématiques",
    "level": "college",
    "year": "6e",
    "content": "LES ANGLES\nUn angle se mesure en degrés (°). Angle droit = 90°, plat = 180°, aigu < 90°, obtus entre 90° et 180°.\nOn mesure un angle avec un rapporteur.\n\nSYMÉTRIE AXIALE\nDeux figures sont symétriques par rapport à une droite si elles se superposent par pliage le long de cette droite. La symétrie axiale conserve les longueurs, les angles et les aires.\n\nPÉRIMÈTRES ET AIRES\nPérimètre d'un rectangle : 2 × (L + l).\nAire d'un rectangle : L × l.\nAire d'un carré : c × c.\nAire d'un triangle : (base × hauteur) ÷ 2.\nPérimètre d'un cercle : 2 × π × r."
  },
  {
    "title": "6e · Tableaux, graphiques et statistiques",
    "subject": "Mathématiques",
    "level": "college",
    "year": "6e",
    "content": "LIRE DES DONNÉES\nTableau à double entrée, diagramme en bâtons, diagramme circulaire, graphique.\nOn repère les titres, les légendes et les unités.\n\nEFFECTIF ET FRÉQUENCE\nEffectif : nombre de fois qu'une valeur apparaît.\nEffectif total : somme de tous les effectifs.\nFréquence = effectif ÷ effectif total (souvent exprimée en % ou en fraction).\n\nMOYENNE\nMoyenne = somme des valeurs ÷ nombre de valeurs (ou somme des effectifs × valeurs ÷ effectif total)."
  },
  {
    "title": "6e · La Préhistoire et la révolution néolithique",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "6e",
    "content": "LA PRÉHISTOIRE\nPaléolithique : les hommes sont nomades, vivent de la chasse, de la pêche et de la cueillette. Maîtrise du feu, outils en pierre taillée, art pariétal (Lascaux, Chauvet).\n\nLA RÉVOLUTION NÉOLITHIQUE (vers 8000 av. J.-C. au Proche-Orient)\nLes hommes deviennent sédentaires : agriculture, élevage, villages, poterie, tissage, pierre polie.\nLa sédentarisation permet une augmentation de la population et la naissance des premiers États.\nL'écriture apparaît vers 3300 av. J.-C. en Mésopotamie : c'est la fin de la Préhistoire et le début de l'Histoire."
  },
  {
    "title": "6e · L'Orient ancien : Mésopotamie et Égypte",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "6e",
    "content": "LA MÉSOPOTAMIE\nEntre le Tigre et l'Euphrate (actuel Irak). Cités-États (Our, Ur, Babylone), rois puissants, ziggourats.\nInvention de l'écriture cunéiforme sur tablettes d'argile.\nLe code de Hammurabi (vers 1750 av. J.-C.) est un ensemble de lois gravées dans la pierre.\n\nL'ÉGYPTE DES PHARAONS\nLe Nil et ses crues permettent l'agriculture. Le pharaon est un roi divin tout-puissant.\nHiéroglyphes, pyramides, temples, momification, culte des dieux, scribes et paysans."
  },
  {
    "title": "6e · La Grèce antique : cités et démocratie",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "6e",
    "content": "LE MONDE GREC\nDe nombreuses cités-États indépendantes (Athènes, Sparte, Thèbes...) autour de la mer Méditerranée.\nMythes, dieux de l'Olympe, Jeux olympiques en l'honneur de Zeus à Olympie.\n\nATHÈNES ET LA DÉMOCRATIE\nAu Ve siècle av. J.-C., sous Périclès, Athènes invente la démocratie directe.\nCitoyens : hommes libres, nés de parents athéniens, âgés de plus de 20 ans.\nLes citoyens votent à l'Assemblée du peuple (Ecclésia), siègent à la Boulè et peuvent être jurés.\nFemmes, esclaves et métèques sont exclus de la citoyenneté."
  },
  {
    "title": "6e · Rome : de la République à l'Empire",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "6e",
    "content": "LA FONDATION DE ROME\nSelon la légende, Rome est fondée en 753 av. J.-C. par Romulus. Elle est d'abord une monarchie, puis une République (509 av. J.-C.).\n\nLA RÉPUBLIQUE\nLe pouvoir est partagé entre les consuls, le Sénat et les assemblées. Conquêtes progressives en Italie puis en Méditerranée (guerres puniques contre Carthage).\nJules César, général victorieux, est assassiné en 44 av. J.-C.\n\nL'EMPIRE\nOctave-Auguste devient le premier empereur en 27 av. J.-C. La « paix romaine » favorise le commerce et l'urbanisation.\nLa romanisation diffuse le latin, le droit et les monuments romains dans l'Empire.\nLe christianisme, né en Judée au Ier siècle, se diffuse et devient religion officielle en 380."
  },
  {
    "title": "6e · Se repérer sur la Terre",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "6e",
    "content": "LA TERRE ET LES CARTES\nLa Terre est une sphère. Un planisphère représente la surface de la Terre à plat.\nPoints cardinaux : nord, sud, est, ouest. L'échelle permet de connaître les distances réelles.\n\nCOORDONNÉES GÉOGRAPHIQUES\nL'équateur partage la Terre en deux hémisphères (nord et sud).\nLes méridiens relient les pôles ; le méridien de Greenwich sert de référence (0°).\nLatitude : position par rapport à l'équateur (nord ou sud).\nLongitude : position par rapport au méridien de Greenwich (est ou ouest).\n\nSE REPÉRER\nUn lieu se situe grâce à ses coordonnées : latitude et longitude."
  },
  {
    "title": "6e · Les climats et les paysages",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "6e",
    "content": "LES ZONES CLIMATIQUES\nLa Terre est divisée en grandes zones climatiques : chaude (intertropicale), tempérées, froides (polaires).\nLe climat dépend de la latitude, de l'altitude, de l'éloignement de la mer et des courants marins.\n\nLES GRANDS TYPES DE CLIMATS\nÉquatorial, tropical, désertique, méditerranéen, océanique, continental, polaire, montagnard.\nChaque climat est caractérisé par des températures et des précipitations.\n\nPAYSAGES ET PEUPLEMENT\nLes climats influencent les paysages (forêt, désert, savane, toundra) et la répartition de la population : les zones les plus peuplées sont souvent tempérées ou littorales."
  },
  {
    "title": "6e · Habiter la ville et les campagnes",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "6e",
    "content": "HABITER LA VILLE\nPlus de la moitié de l'humanité vit en ville. Les villes concentrent les habitations, les commerces, les services et les emplois.\nLe centre-ville, les quartiers résidentiels, les zones industrielles et commerciales et les banlieues forment des espaces différents.\nLes mobilités (transports en commun, voiture, vélo) organisent la vie urbaine.\n\nHABITER LES CAMPAGNES\nLes campagnes sont des espaces agricoles, mais aussi résidentiels et touristiques.\nCertaines sont dynamiques (périurbanisation), d'autres connaissent un déclin démographique.\nLes inégalités d'accès aux services (santé, école, transports) existent entre villes et campagnes."
  },
  {
    "title": "6e · Le collège : droits et devoirs",
    "subject": "EMC",
    "level": "college",
    "year": "6e",
    "content": "LE RÈGLEMENT INTÉRIEUR\nIl fixe les règles de vie du collège et protège les droits de chacun.\nDroits des élèves : apprendre, s'exprimer, être respecté, être protégé.\nDevoirs : assiduité, ponctualité, respect des personnes et des biens, travail scolaire.\n\nLE RESPECT ET LA LUTTE CONTRE LE HARCÈLEMENT\nChacun a le droit d'étudier dans un climat serein. Le harcèlement et les violences sont interdits et doivent être signalés.\nAdultes et élèves sont responsables de leurs actes."
  },
  {
    "title": "6e · La laïcité et les valeurs de la République",
    "subject": "EMC",
    "level": "college",
    "year": "6e",
    "content": "LES VALEURS DE LA RÉPUBLIQUE\nLiberté, Égalité, Fraternité : c'est la devise de la France.\nLa République est indivisible, laïque, démocratique et sociale.\n\nLA LAÏCITÉ\nLa loi de 1905 sépare les Églises et l'État.\nLa laïcité garantit la liberté de conscience : chacun est libre de croire ou de ne pas croire.\nL'État ne privilégie aucune religion et l'école publique est laïque.\n\nLES SYMBOLES\nDrapeau tricolore, Marseillaise, Marianne, 14 juillet, coq gaulois."
  },
  {
    "title": "6e · Égalité et respect des différences",
    "subject": "EMC",
    "level": "college",
    "year": "6e",
    "content": "L'ÉGALITÉ\nLa loi garantit l'égalité entre les femmes et les hommes et interdit les discriminations.\nDiscriminer, c'est traiter une personne différemment en raison de son origine, de son sexe, de sa religion, d'un handicap...\n\nRESPECTER LES DIFFÉRENCES\nChacun a droit au respect de sa dignité. Les propos racistes, sexistes ou homophobes sont interdits par la loi.\nLutter contre les stéréotypes et les préjugés permet de vivre ensemble.\n\nLE HARCÈLEMENT\nIl peut être verbal, physique ou numérique. En parler à un adulte est essentiel."
  },
  {
    "title": "6e · Le délégué et la vie démocratique au collège",
    "subject": "EMC",
    "level": "college",
    "year": "6e",
    "content": "LES DÉLÉGUÉS DE CLASSE\nÉlus par les élèves pour un an. Ils représentent la classe et dialoguent avec les adultes.\nIls participent au conseil de classe et à différentes réunions.\n\nLE CONSEIL DE CLASSE\nIl réunit les professeurs, les délégués élèves, les délégués parents et parfois l'équipe éducative.\nIl fait le bilan du trimestre et donne des conseils à chaque élève.\n\nAPPRENDRE LA DÉMOCRATIE\nLe vote, le respect des opinions et la prise de parole sont des apprentissages de la citoyenneté."
  },
  {
    "title": "6e · Se présenter et parler de soi",
    "subject": "Anglais",
    "level": "college",
    "year": "6e",
    "content": "GREETINGS\nHello! Hi! Good morning! Good afternoon! Good evening! Good night! Goodbye!\nWhat's your name? My name is... / I'm...\n\nPARLER DE SOI\nHow old are you? I am twelve years old.\nWhere are you from? I'm from France. I'm French.\nI live in Paris.\nVerbe be : I am, you are, he/she/it is, we are, you are, they are.\nAvoir : have got / have. I have got a brother."
  },
  {
    "title": "6e · La famille, les nombres et l'heure",
    "subject": "Anglais",
    "level": "college",
    "year": "6e",
    "content": "LA FAMILLE\nmother, father, parents, brother, sister, sister, grandmother, grandfather, aunt, uncle, cousin.\nPossessifs : my, your, his, her, its, our, their.\n\nLES NOMBRES\none, two, three... twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, a hundred.\n\nL'HEURE ET LA DATE\nWhat time is it? It's eight o'clock. It's half past seven. It's quarter past six.\nWhat's the date today? It's Monday, the fifth of May."
  },
  {
    "title": "6e · L'école et la routine quotidienne",
    "subject": "Anglais",
    "level": "college",
    "year": "6e",
    "content": "SCHOOL\nschool, classroom, teacher, pupil, English, maths, French, history, geography, science, PE, art, music.\nSchool objects : book, pen, pencil, ruler, eraser, schoolbag.\n\nA DAY AT SCHOOL\nI get up at seven o'clock. I have breakfast. I go to school. I have lunch. I come home. I do my homework. I go to bed.\n\nPRESENT SIMPLE\nOn ajoute -s à la 3e personne du singulier (he/she/it).\nHe plays football. She goes to school.\nNégation : don't / doesn't + base verbale."
  },
  {
    "title": "6e · Décrire : couleurs, vêtements et physique",
    "subject": "Anglais",
    "level": "college",
    "year": "6e",
    "content": "COLOURS\nred, blue, green, yellow, black, white, grey, brown, orange, pink, purple.\n\nCLOTHES\na T-shirt, a jumper, trousers, jeans, a skirt, a dress, shoes, trainers, a coat, a hat, socks.\n\nDESCRIBING PEOPLE\ntall, short, slim, fat, young, old, long hair, short hair, straight hair, curly hair, blue eyes.\nHe has got brown hair and blue eyes. She is tall.\n\nADJECTIFS\nEn anglais, l'adjectif se place avant le nom : a red car, a tall boy."
  },
  {
    "title": "6e · Les questions et there is / there are",
    "subject": "Anglais",
    "level": "college",
    "year": "6e",
    "content": "LES MOTS INTERROGATIFS\nWhat? Where? When? Who? Why? How? How old? How many? Which?\nWhat is your favourite subject? Where do you live? Who is your teacher?\n\nYES / NO QUESTIONS\nAvec be : Is he your brother? Yes, he is. / No, he isn't.\nAvec le présent simple : Do you like English? Yes, I do. / No, I don't.\n\nTHERE IS / THERE ARE\nThere is + singulier : There is a book on the table.\nThere are + pluriel : There are two chairs.\nNégation : There isn't / There aren't.\nPrépositions : on, under, behind, in front of, next to, between."
  },
  {
    "title": "6e · Le vivant et sa classification",
    "subject": "SVT",
    "level": "college",
    "year": "6e",
    "content": "LES CARACTÉRISTIQUES DU VIVANT\nUn être vivant naît, se nourrit, respire, grandit, se reproduit et meurt. Il est constitué de cellules.\n\nLA CLASSIFICATION\nLes êtres vivants sont classés en groupes emboîtés, selon des caractères qu'ils partagent (attributs).\nPlus les caractères partagés sont nombreux, plus les groupes sont proches.\nChaque espèce est désignée par un nom de genre et un nom d'espèce (ex. Homo sapiens).\n\nLA BIODIVERSITÉ\nC'est la diversité des espèces, des milieux et des individus vivant sur Terre."
  },
  {
    "title": "6e · La cellule et l'organisation du vivant",
    "subject": "SVT",
    "level": "college",
    "year": "6e",
    "content": "LA CELLULE\nTous les êtres vivants sont formés de cellules. La cellule est la plus petite unité vivante.\nCellule animale : membrane, cytoplasme, noyau, mitochondries.\nCellule végétale : en plus, paroi, chloroplaste et grande vacuole.\n\nDU GÈNE À L'ORGANISME\nLes cellules s'organisent en tissus, les tissus en organes, les organes en systèmes, qui forment l'organisme.\nLe noyau contient l'information génétique (ADN) qui commande le fonctionnement de la cellule."
  },
  {
    "title": "6e · Les milieux de vie et leur peuplement",
    "subject": "SVT",
    "level": "college",
    "year": "6e",
    "content": "MILIEU DE VIE\nUn milieu de vie est un espace où vivent des êtres vivants. Il est caractérisé par des conditions physiques (température, lumière, eau, sol) et chimiques.\n\nFACTEURS QUI INFLUENCENT LE PEUPLEMENT\nFacteurs abiotiques (non vivants) : température, humidité, lumière, pH du sol.\nFacteurs biotiques (liés aux vivants) : prédation, compétition, symbiose.\n\nADAPTATION\nLes êtres vivants ont des caractères adaptés à leur milieu (racines, feuilles, plumage, comportement).\nLe peuplement d'un milieu varie au cours des saisons et avec les activités humaines."
  },
  {
    "title": "6e · Chaînes et réseaux alimentaires",
    "subject": "SVT",
    "level": "college",
    "year": "6e",
    "content": "RÉGIMES ALIMENTAIRES\nLes êtres vivants se nourrissent d'autres êtres vivants ou de matière minérale.\nProducteurs primaires : végétaux chlorophylliens qui fabriquent leur matière organique.\nConsommateurs : herbivores, carnivores, omnivores.\nDécomposeurs : bactéries et champignons qui décomposent la matière morte.\n\nCHAÎNE ALIMENTAIRE\nProducteur → consommateur primaire → consommateur secondaire → ...\nEx. : herbe → lapin → renard.\nUn réseau alimentaire regroupe plusieurs chaînes qui s'entrecroisent dans un écosystème."
  },
  {
    "title": "6e · Reproduction et cycles de vie",
    "subject": "SVT",
    "level": "college",
    "year": "6e",
    "content": "CROISSANCE ET DÉVELOPPEMENT\nLes êtres vivants grandissent par multiplication cellulaire. Leur développement peut être direct ou passer par des larves (métamorphose).\n\nREPRODUCTION SEXUÉE ET ASEXUÉE\nReproduction sexuée : rencontre de cellules reproductrices (mâle et femelle), diversité génétique.\nReproduction asexuée : un seul parent, descendants identiques (bouturage, division).\n\nREPRODUCTION DES PLANTES À FLEURS\nFleur : sépales, pétales, étamines (pollens) et pistil (ovules).\nLa pollinisation (par le vent ou les insectes) permet la fécondation puis la formation du fruit et des graines."
  },
  {
    "title": "6e · L'eau et les mélanges",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "6e",
    "content": "CORPS PUR ET MÉLANGE\nUn corps pur ne contient qu'une seule substance. Un mélange contient plusieurs substances.\nMélange homogène : constituants invisibles à l'œil nu (eau salée).\nMélange hétérogène : constituants visibles (eau + sable).\n\nDISSOLUTION\nLe soluté se dissout dans le solvant pour former une solution.\nLa masse se conserve lors de la dissolution : masse totale = masse solvant + masse soluté.\n\nSÉPARER LES CONSTITUANTS\nDécantation : laisser reposer. Filtration : retenir les solides. Évaporation : récupérer le soluté."
  },
  {
    "title": "6e · Les changements d'état de l'eau",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "6e",
    "content": "LES TROIS ÉTATS DE L'EAU\nSolide (glace), liquide (eau), gazeux (vapeur d'eau).\nLa masse se conserve lors d'un changement d'état, mais le volume peut varier.\n\nCHANGEMENTS D'ÉTAT\nFusion (solide → liquide) à 0 °C ; solidification (liquide → solide) à 0 °C.\nVaporisation (liquide → gaz) à 100 °C ; condensation (gaz → liquide).\nSublimation : passage direct solide → gaz.\n\nCYCLE DE L'EAU\nÉvaporation, condensation dans les nuages, précipitations, ruissellement et infiltration."
  },
  {
    "title": "6e · Les circuits électriques",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "6e",
    "content": "LE CIRCUIT ÉLECTRIQUE\nUn circuit fermé comprend un générateur (pile), des fils de connexion, un récepteur (lampe, moteur) et éventuellement un interrupteur.\nCircuit ouvert : le courant ne circule pas.\n\nCONDUCTEURS ET ISOLANTS\nConducteurs : métaux, graphite, eau salée. Isolants : plastique, bois sec, verre.\nLes matériaux doivent être adaptés et la sécurité respectée (ne jamais brancher une pile en court-circuit).\n\nSÉRIE ET DÉRIVATION\nEn série : un seul chemin, si une lampe grille, tout s'éteint.\nEn dérivation : plusieurs chemins, chaque branche fonctionne indépendamment."
  },
  {
    "title": "6e · Les énergies et leurs transformations",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "6e",
    "content": "LES FORMES D'ÉNERGIE\nCinétique (mouvement), potentielle (position), électrique, thermique (chaleur), lumineuse, chimique.\n\nSOURCES D'ÉNERGIE\nRenouvelables : solaire, éolien, hydraulique, biomasse, géothermie.\nNon renouvelables : pétrole, gaz naturel, charbon, uranium.\n\nTRANSFORMATIONS ET ÉCONOMIES\nUne centrale électrique transforme une énergie (hydraulique, thermique, nucléaire...) en électricité.\nIl faut économiser l'énergie : éteindre les appareils, limiter le chauffage, utiliser les transports en commun."
  },
  {
    "title": "6e · La lumière et les ombres",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "6e",
    "content": "LES SOURCES DE LUMIÈRE\nSources primaires : Soleil, lampe, bougie. Objets éclairés : Lune, mur.\nLa lumière se propage en ligne droite dans un milieu homogène.\n\nOMBRES\nUne ombre se forme derrière un objet opaque éclairé.\nOmbre propre : sur l'objet lui-même du côté non éclairé.\nOmbre portée : sur l'écran ou le sol derrière l'objet.\nSelon la position de la source, l'ombre est plus ou moins grande.\n\nÉCLIPSE\nUne éclipse de Soleil se produit lorsque la Lune s'interpose entre le Soleil et la Terre."
  },
  {
    "title": "6e · Les objets techniques et leurs fonctions",
    "subject": "Technologie",
    "level": "college",
    "year": "6e",
    "content": "BESOIN ET OBJET TECHNIQUE\nUn objet technique est créé par l'homme pour répondre à un besoin.\nFonction d'usage : à quoi sert l'objet ? Fonction d'estime : ce qui plaît (esthétique, marque...).\n\nÉVOLUTION\nLes objets techniques évoluent au cours du temps en fonction des besoins, des inventions et des contraintes (environnement, coût, sécurité).\nUn même besoin peut être satisfait par plusieurs solutions techniques."
  },
  {
    "title": "6e · Représenter et concevoir un objet",
    "subject": "Technologie",
    "level": "college",
    "year": "6e",
    "content": "REPRÉSENTATIONS D'UN OBJET\nCroquis : dessin rapide à main levée.\nSchéma : représentation simplifiée du fonctionnement.\nDessin technique : représentation précise avec cotes et échelle.\nPerspective : représentation en volume (cavalière, isométrique).\n\nDÉMARCHE DE PROJET\n1. Identifier le besoin ; 2. Rechercher des solutions ; 3. Choisir une solution ; 4. Modéliser / fabriquer ; 5. Tester et améliorer.\nLe cahier des charges fixe les contraintes et les fonctions à respecter."
  },
  {
    "title": "6e · Matériaux et énergies",
    "subject": "Technologie",
    "level": "college",
    "year": "6e",
    "content": "FAMILLES DE MATÉRIAUX\nMétaux (acier, aluminium), plastiques, bois, verre, céramiques, textiles, composites.\nPropriétés : résistance, masse, dureté, conductivité, coût, recyclabilité.\n\nCHOISIR UN MATÉRIAU\nOn choisit un matériau selon ses propriétés, son coût, sa facilité de fabrication et son impact sur l'environnement.\n\nÉNERGIES DANS LES OBJETS TECHNIQUES\nLes objets utilisent différentes énergies : électrique, mécanique, thermique, lumineuse.\nIls peuvent transformer une énergie en une autre (ex. : un vélo transforme l'énergie musculaire en énergie cinétique)."
  },
  {
    "title": "6e · Programmer un objet ou un système",
    "subject": "Technologie",
    "level": "college",
    "year": "6e",
    "content": "ALGORITHME ET PROGRAMME\nUn algorithme est une suite d'instructions ordonnées pour résoudre un problème.\nUn programme est la traduction de l'algorithme dans un langage (Scratch, Python...).\n\nSTRUCTURES DE BASE\nInstruction : action (avancer, allumer...).\nCondition : si ... alors ... sinon ...\nBoucle : répéter ... fois ou tant que ...\nVariable : case mémoire qui stocke une valeur.\n\nCAPTEURS ET ACTIONNEURS\nCapteur : mesure une grandeur (température, distance, lumière) et fournit une information.\nActionneur : réalise une action (moteur, lampe, buzzer).\nExemple : un robot détecte un obstacle (capteur) puis s'arrête et recule (actionneurs)."
  },
  {
    "title": "6e · La couleur",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "6e",
    "content": "COULEURS PRIMAIRES ET SECONDAIRES\nCouleurs primaires (pigments) : rouge, jaune, bleu.\nMélanges : rouge + jaune = orange ; jaune + bleu = vert ; bleu + rouge = violet (couleurs secondaires).\nCercle chromatique : organisation des couleurs.\n\nVALEURS ET NUANCES\nOn obtient une nuance en ajoutant du blanc (clair) ou du noir (foncé) à une couleur.\nLes couleurs complémentaires sont opposées sur le cercle chromatique (rouge/vert, bleu/orange, jaune/violet).\nLes couleurs peuvent exprimer des émotions et organiser une composition."
  },
  {
    "title": "6e · Le dessin et l'observation",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "6e",
    "content": "LE DESSIN D'OBSERVATION\nObserver attentivement un objet ou un modèle, repérer ses formes, ses proportions et ses détails, puis le représenter.\nOutils : crayon, fusain, encre, pastel, feutres.\n\nLIGNE, FORME ET VALEUR\nLe contour délimite une forme. Les hachures et le modelé créent des valeurs (zones claires et sombres).\nLa perspective permet de représenter la profondeur : plus un objet est loin, plus il paraît petit."
  },
  {
    "title": "6e · L'image et le cadrage",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "6e",
    "content": "L'IMAGE PHOTOGRAPHIQUE\nCadrer, c'est choisir ce qui apparaît dans l'image.\nCadrages : plan d'ensemble, plan moyen, plan américain, plan rapproché, gros plan.\nPoint de vue : de face, de dessus (plongée), de dessous (contre-plongée), à hauteur.\n\nCOMPOSITION\nLignes de force, équilibre, contrastes, premier plan / arrière-plan.\nLe cadrage et le point de vue modifient le sens et l'émotion d'une image."
  },
  {
    "title": "6e · La matière, le volume et l'espace",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "6e",
    "content": "MATÉRIAUX ET TECHNIQUES\nCollage : assembler des papiers, tissus ou objets.\nModelage : travailler une matière souple (argile, pâte).\nAssemblage : réunir des éléments pour créer une sculpture.\nInstallation : aménager un espace avec des objets.\n\nVOLUME ET ESPACE\nLe volume se travaille en trois dimensions. On peut le représenter par la maquette, la sculpture ou la perspective.\nLes choix de matériaux et de mise en espace expriment une intention artistique."
  },
  {
    "title": "6e · La voix et le chant choral",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "6e",
    "content": "LA VOIX\nLes voix humaines sont classées selon leur hauteur : soprano, alto, ténor, basse (et mezzo, baryton).\nLa voix fonctionne grâce au souffle, aux cordes vocales et aux résonateurs.\n\nLE CHANT CHORAL\nUn chœur chante plusieurs voix ensemble (unisson, canon, polyphonie).\nPour bien chanter : respiration, posture, écoute des autres, justesse et expression.\nLa voix est l'instrument le plus naturel et le plus personnel."
  },
  {
    "title": "6e · Les instruments de l'orchestre",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "6e",
    "content": "LES FAMILLES D'INSTRUMENTS\nCordes : violon, alto, violoncelle, contrebasse, harpe.\nVents : bois (flûte, hautbois, clarinette, basson) et cuivres (trompette, cor, trombone, tuba).\nPercussions : timbales, caisse claire, xylophone, cymbales.\nClaviers : piano.\n\nL'ORCHESTRE SYMPHONIQUE\nDirigé par un chef d'orchestre, il réunit des instruments des différentes familles.\nChaque famille a un timbre et un rôle particulier dans l'ensemble."
  },
  {
    "title": "6e · Le rythme et la pulsation",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "6e",
    "content": "PULSATION, TEMPO ET MESURE\nLa pulsation est le battement régulier de la musique. Le tempo indique la vitesse de la pulsation.\nLa mesure organise les pulsations : binaire (2 ou 4 temps) ou ternaire (3 temps).\n\nDURÉES ET NUANCES\nLes figures de durée : ronde, blanche, noire, croche...\nLes nuances indiquent l'intensité : piano (doux), mezzo-forte, forte (fort), crescendo, decrescendo.\nLe rythme résulte de l'organisation des durées et des accents."
  },
  {
    "title": "6e · Écouter une œuvre",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "6e",
    "content": "LES PARAMÈTRES DU SON\nHauteur (aigu/grave), durée, intensité (fort/faible), timbre (couleur du son).\n\nÉLÉMENTS MUSICAUX\nMélodie (suite de notes), rythme, harmonie (accords), forme (structure de l'œuvre), texture (monodie, polyphonie).\n\nÉCOUTE ACTIVE\nRepérer le genre, les instruments, le tempo, les nuances, les répétitions et les contrastes.\nSituer l'œuvre dans son époque et son contexte culturel."
  },
  {
    "title": "6e · Sécurité et échauffement",
    "subject": "EPS",
    "level": "college",
    "year": "6e",
    "content": "POURQUOI S'ÉCHAUFFER ?\nL'échauffement prépare le corps à l'effort, augmente la température corporelle et le rythme cardiaque, et réduit le risque de blessure.\n\nLES ÉTAPES\n1. Échauffement général (course lente, mobilité articulaire).\n2. Échauffement spécifique à l'activité (gestes techniques, accélérations).\n3. Retour au calme après l'effort (étirements doux, respiration).\n\nSÉCURITÉ\nRespecter les règles, boire régulièrement, signaler une douleur, adapter l'effort à ses capacités."
  },
  {
    "title": "6e · L'athlétisme : courir, sauter, lancer",
    "subject": "EPS",
    "level": "college",
    "year": "6e",
    "content": "LES COURSES\nCourses de vitesse (sprint) : départ réactif, foulée rapide.\nCourses de durée : gérer son effort et sa respiration.\nCourse de relais : transmettre le témoin dans une zone.\n\nLES SAUTS\nSaut en longueur : course d'élan, impulsion, suspension, réception.\nSaut en hauteur : franchir une barre (technique du ciseau ou du fosbury-flop).\n\nLES LANCERS\nLancer de poids, de disque, de javelot, de marteau. Respecter la zone et les règles de sécurité.\nEn athlétisme, la performance se mesure en temps, en distance ou en hauteur."
  },
  {
    "title": "6e · Sports collectifs et esprit d'équipe",
    "subject": "EPS",
    "level": "college",
    "year": "6e",
    "content": "LES SPORTS COLLECTIFS\nFootball, basketball, handball, rugby, volley-ball...\nIls opposent deux équipes autour d'un ballon et d'un but ou d'une cible.\n\nRÈGLES ET ARBITRAGE\nRespecter les règles, accepter les décisions de l'arbitre, jouer fair-play.\nLes fautes et le hors-jeu sont sanctionnés selon les règles du sport.\n\nJOUER ENSEMBLE\nCoopérer, se placer, passer le ballon, occuper l'espace, défendre et attaquer ensemble.\nL'esprit d'équipe, la solidarité et le respect de l'adversaire sont essentiels."
  },
  {
    "title": "5e · Le récit d'aventure",
    "subject": "Français",
    "level": "college",
    "year": "5e",
    "content": "LE ROMAN D'AVENTURES\nRécit centré sur un héros confronté à des épreuves, des voyages et des dangers.\nLe suspense et le rythme maintiennent l'intérêt du lecteur.\n\nNARRATEUR ET POINT DE VUE\nNarrateur interne (je) ou externe (il) ; point de vue omniscient, interne ou externe.\nLe narrateur peut être un personnage de l'histoire ou un observateur extérieur.\n\nTEMPS DU RÉCIT\nImparfait pour le décor, passé simple pour les actions, présent de narration pour rendre l'action plus vivante."
  },
  {
    "title": "5e · La description et le portrait",
    "subject": "Français",
    "level": "college",
    "year": "5e",
    "content": "DÉCRIRE\nLa description peut être objective (informations neutres) ou subjective (impressions, jugements).\nElle utilise des verbes de perception (voir, entendre, sentir...), des expansions du nom et des comparaisons.\n\nLE PORTRAIT\nPortrait physique : apparence, visage, gestes.\nPortrait moral : caractère, sentiments, habitudes.\nPortrait en action : le personnage est montré par ce qu'il fait.\n\nLES EXPANSIONS DU NOM\nAdjectif qualificatif, complément du nom, proposition subordonnée relative."
  },
  {
    "title": "5e · Le théâtre : comédie et dialogue",
    "subject": "Français",
    "level": "college",
    "year": "5e",
    "content": "LE TEXTE THÉÂTRAL\nIl est fait de répliques et de didascalies (indications de mise en scène, de gestes, de ton).\nLe dialogue théâtral organise les échanges entre les personnages.\n\nLA COMÉDIE\nElle vise à faire rire : comique de mots, de gestes, de situation, de caractère.\nLes procédés : quiproquo, répétition, exaggeration, jeux de mots.\n\nLA MISE EN SCÈNE\nLe metteur en scène choisit les décors, les costumes, les gestes et les intonations.\nLe spectateur assiste à une représentation unique à chaque fois."
  },
  {
    "title": "5e · Le Moyen Âge : chevalerie et merveilleux",
    "subject": "Français",
    "level": "college",
    "year": "5e",
    "content": "LA LITTÉRATURE MÉDIÉVALE\nChansons de geste : longs poèmes épiques racontant les exploits de chevaliers (La Chanson de Roland).\nRomans de chevalerie : quête du héros, amour courtois, merveilleux.\n\nLE MERVEILLEUX\nPrésence d'éléments surnaturels (fées, dragons, objets magiques) dans un monde qui reste crédible pour l'époque.\nLes héros comme Arthur, Lancelot, Perceval vivent des aventures initiatiques.\n\nVALEURS CHEVALERESQUES\nCourage, loyauté, générosité, foi, protection des plus faibles."
  },
  {
    "title": "5e · Futur simple et conditionnel présent",
    "subject": "Français",
    "level": "college",
    "year": "5e",
    "content": "LE FUTUR SIMPLE\nFormation : infinitif + terminaisons -ai, -as, -a, -ons, -ez, -ont (avec quelques irréguliers : être → je serai, avoir → j'aurai, aller → j'irai, faire → je ferai).\nValeurs : action future, promesse, prévision, ordre atténué.\n\nLE CONDITIONNEL PRÉSENT\nFormation : radical du futur + terminaisons de l'imparfait (-ais, -ais, -ait, -ions, -iez, -aient).\nValeurs : hypothèse, souhait, politesse, futur dans le passé.\n\nEXEMPLES\nSi j'avais le temps, je viendrais. (hypothèse)\nJe voudrais un livre, s'il vous plaît. (politesse)"
  },
  {
    "title": "5e · Polysémie, homonymes et niveaux de langue",
    "subject": "Français",
    "level": "college",
    "year": "5e",
    "content": "POLYSÉMIE ET SENS FIGURÉ\nUn mot polysémique a plusieurs sens (une aile d'oiseau, une aile d'avion).\nSens propre : sens habituel et concret. Sens figuré : sens imagé (avoir le cœur sur la main).\n\nHOMONYMES\nHomophones : même prononciation, orthographe différente (ver, verre, vers, vert).\nHomographes : même orthographe, sens différents (un vol, voler).\n\nNIVEAUX DE LANGUE\nFamilier, courant, soutenu. On adapte son registre au destinataire et à la situation."
  },
  {
    "title": "5e · Les nombres relatifs",
    "subject": "Mathématiques",
    "level": "college",
    "year": "5e",
    "content": "NOMBRES POSITIFS ET NÉGATIFS\nUn nombre relatif est formé d'un signe (+ ou −) et d'une partie numérique.\nSur une droite graduée, 0 sépare les positifs des négatifs.\nUn nombre et son opposé ont la même distance à zéro (ex. : 3 et −3).\n\nADDITION ET SOUSTRACTION\nMême signe : on additionne les distances à zéro et on garde le signe.\nSignes contraires : on soustrait les distances à zéro et on garde le signe du plus grand.\nSoustraire un nombre revient à ajouter son opposé : 5 − (−3) = 5 + 3 = 8.\n\nMULTIPLICATION\nRègle des signes : (+) × (+) = + ; (−) × (−) = + ; (+) × (−) = −."
  },
  {
    "title": "5e · Opérations sur les fractions",
    "subject": "Mathématiques",
    "level": "college",
    "year": "5e",
    "content": "ADDITION ET SOUSTRACTION\nIl faut mettre les fractions au même dénominateur : a/b + c/b = (a + c)/b.\nEx. : 1/2 + 1/3 = 3/6 + 2/6 = 5/6.\n\nMULTIPLICATION\n(a/b) × (c/d) = (a × c)/(b × d).\nInverse d'une fraction non nulle a/b : b/a.\n\nCOMPARAISON\nOn peut comparer en mettant au même dénominateur ou en comparant avec 1.\nPrendre une fraction d'une quantité : (a/b) × N."
  },
  {
    "title": "5e · Proportionnalité et pourcentages",
    "subject": "Mathématiques",
    "level": "college",
    "year": "5e",
    "content": "PROPORTIONNALITÉ\nDeux grandeurs sont proportionnelles si l'on passe de l'une à l'autre en multipliant par un même coefficient.\nOn peut utiliser un tableau de proportionnalité ou la règle de trois.\n\nPOURCENTAGES\nAppliquer t % à un nombre N : N × t/100.\nAugmenter de t % : N × (1 + t/100). Diminuer de t % : N × (1 − t/100).\nEx. : 20 % de 45 = 0,20 × 45 = 9.\n\nÉCHELLES\nÉchelle = distance sur le plan / distance réelle (mêmes unités).\nEx. : 1/100 signifie 1 cm sur le plan = 100 cm en réalité."
  },
  {
    "title": "5e · Calcul littéral et équations",
    "subject": "Mathématiques",
    "level": "college",
    "year": "5e",
    "content": "EXPRESSIONS LITTÉRALES\nUne expression littérale contient des lettres représentant des nombres.\nRéduire : 3x + 2x = 5x ; 4a − a = 3a.\nDévelopper : k(a + b) = ka + kb.\nFactoriser : ka + kb = k(a + b).\n\nÉQUATIONS\nRésoudre ax + b = c : on ajoute/soustrait le même nombre aux deux membres, puis on divise par a.\nEx. : 3x + 2 = 11 → 3x = 9 → x = 3.\n\nTESTER UNE ÉGALITÉ\nRemplacer la lettre par la valeur et vérifier que les deux membres sont égaux."
  },
  {
    "title": "5e · Triangles et angles",
    "subject": "Mathématiques",
    "level": "college",
    "year": "5e",
    "content": "SOMME DES ANGLES\nDans tout triangle, la somme des angles vaut 180°.\nEx. : si deux angles mesurent 50° et 60°, le troisième mesure 70°.\n\nTRIANGLES PARTICULIERS\nTriangle équilatéral : trois côtés égaux, trois angles de 60°.\nTriangle isocèle : deux côtés égaux, deux angles à la base égaux.\nTriangle rectangle : un angle droit ; les deux autres angles sont aigus et complémentaires.\n\nINÉGALITÉ TRIANGULAIRE\nUn triangle peut être construit si la longueur du plus grand côté est inférieure à la somme des deux autres."
  },
  {
    "title": "5e · Périmètres, aires, volumes et unités",
    "subject": "Mathématiques",
    "level": "college",
    "year": "5e",
    "content": "PÉRIMÈTRES ET AIRES\nPérimètre du carré : 4c. Aire du carré : c².\nPérimètre du rectangle : 2(L + l). Aire du rectangle : L × l.\nAire du triangle : (base × hauteur)/2.\nPérimètre du cercle : 2πr. Aire du disque : πr².\n\nVOLUMES\nVolume du pavé droit : L × l × h.\nVolume du prisme : aire de base × hauteur.\n\nUNITÉS\nLongueurs : km, hm, dam, m, dm, cm, mm.\nAires : km², hm², dam², m², dm², cm², mm² (×100 à chaque changement d'unité).\nVolumes : m³, dm³, cm³ ; 1 L = 1 dm³ ; 1 mL = 1 cm³."
  },
  {
    "title": "5e · Byzance et l'empire carolingien",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "5e",
    "content": "L'EMPIRE BYZANTIN\nHéritier de l'Empire romain d'Orient, capitale Constantinople.\nL'empereur Justinien (VIe siècle) reconquiert des territoires et rédige le Code Justinien.\nByzance est un carrefour commercial et culturel entre l'Europe et l'Asie.\n\nL'EMPIRE CAROLINGIEN\nCharlemagne, roi des Francs, est couronné empereur en 800 par le pape.\nIl organise son empire en comtés et missi dominici, développe les écoles et les lettrés.\nÀ sa mort, l'empire est partagé (traité de Verdun, 843)."
  },
  {
    "title": "5e · L'Islam médiéval : naissance et expansion",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "5e",
    "content": "NAISSANCE DE L'ISLAM\nAu VIIe siècle, Mahomet prêche une religion monothéiste à La Mecque.\nEn 622, il fuit vers Médine : c'est l'Hégire, début du calendrier musulman.\nLe Coran regroupe les paroles de Dieu révélées à Mahomet.\n\nEXPANSION ET CALIFATS\nAprès la mort de Mahomet (632), les musulmans conquièrent un vaste empire (califat).\nBagdad et Cordoue deviennent de grands centres culturels et commerciaux.\nL'Islam se diffuse par la conquête, le commerce et les échanges culturels."
  },
  {
    "title": "5e · La société féodale et l'Église",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "5e",
    "content": "LA FÉODALITÉ\nLe seigneur accorde un fief à son vassal en échange de fidélité et de service militaire (hommage).\nLa société est hiérarchisée : oratores (ceux qui prient), bellatores (ceux qui combattent), laboratores (ceux qui travaillent).\nLes paysans (serfs et vilains) cultivent la seigneurie et paient des redevances.\n\nL'ÉGLISE\nTrès puissante au Moyen Âge : elle encadre la vie quotidienne, possède des terres et construit des églises et cathédrales.\nLes pèlerinages et les croisades (XIe–XIIIe siècles) mobilisent les chrétiens."
  },
  {
    "title": "5e · Villes et commerce au Moyen Âge",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "5e",
    "content": "L'ESSOR DES VILLES\nÀ partir du XIe siècle, les villes se développent grâce à l'essor de l'agriculture et du commerce.\nLes bourgeois (habitants riches des villes) obtiennent des chartes de franchises.\nLes foires attirent les marchands de toute l'Europe.\n\nLES ROUTES COMMERCIALES\nRoutes terrestres et maritimes relient l'Europe à l'Orient (soie, épices) et à l'Afrique (or, sel).\nVenise et Gênes dominent le commerce en Méditerranée.\nLes guildes et corporations organisent les métiers."
  },
  {
    "title": "5e · Le changement global et ses effets",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "5e",
    "content": "LE CHANGEMENT GLOBAL\nEnsemble des modifications de l'environnement planétaire liées aux activités humaines : réchauffement climatique, pollution, perte de biodiversité.\nIl modifie les milieux naturels et les sociétés humaines.\n\nCONSÉQUENCES\nFonte des glaciers, hausse du niveau des mers, événements climatiques extrêmes, déplacements de populations, tensions sur les ressources.\n\nRÉPONSES\nAtténuation (réduire les émissions de gaz à effet de serre) et adaptation (se protéger des effets).\nConférences internationales sur le climat (COP) et accords (Accord de Paris, 2015)."
  },
  {
    "title": "5e · Les ressources en eau et en énergie",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "5e",
    "content": "L'EAU, UNE RESSOURCE ESSENTIELLE\nL'eau est indispensable à la vie, à l'agriculture et à l'industrie.\nL'eau douce est rare et inégalement répartie : certains territoires souffrent de stress hydrique.\nDes tensions existent pour le partage de l'eau entre États ou usagers.\n\nL'ÉNERGIE\nLes énergies fossiles (pétrole, gaz, charbon) sont épuisables et émettent des gaz à effet de serre.\nLes énergies renouvelables (solaire, éolien, hydraulique, biomasse) se développent.\nLes choix énergétiques varient selon les pays et posent des enjeux environnementaux et géopolitiques."
  },
  {
    "title": "5e · Croissance démographique et inégalités",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "5e",
    "content": "LA CROISSANCE DÉMOGRAPHIQUE\nLa population mondiale continue d'augmenter, mais à des rythmes différents selon les régions.\nTransition démographique : passage d'une forte natalité et mortalité à une faible natalité et mortalité.\nDans certains pays développés, la population vieillit.\n\nLES INÉGALITÉS DE DÉVELOPPEMENT\nMesurées par des indicateurs comme l'IDH (indice de développement humain) ou le PIB par habitant.\nInégalités entre pays du Nord et du Sud, mais aussi à l'intérieur des États.\nDes milliards de personnes vivent encore dans la pauvreté."
  },
  {
    "title": "5e · Identité et droit à la vie privée",
    "subject": "EMC",
    "level": "college",
    "year": "5e",
    "content": "L'IDENTITÉ DE LA PERSONNE\nChacun a une identité : nom, prénom, date et lieu de naissance, sexe, nationalité.\nL'état civil enregistre ces informations. L'identité est aussi personnelle : caractère, histoire, projets.\n\nLA VIE PRIVÉE\nLe droit au respect de la vie privée protège le domicile, la correspondance, les images et les données personnelles.\nOn ne peut pas diffuser des informations privées sur quelqu'un sans son accord.\nEn ligne, il faut protéger ses données et paramétrer ses comptes."
  },
  {
    "title": "5e · La solidarité et la protection sociale",
    "subject": "EMC",
    "level": "college",
    "year": "5e",
    "content": "LA SOLIDARITÉ\nEntre aide mutuelle entre les membres d'une société. Elle peut être publique ou privée (associations, bénévolat).\nLa Sécurité sociale protège contre les risques de la vie : maladie, accidents, vieillesse, famille.\n\nLA PROTECTION SOCIALE\nFinancée par les cotisations sociales et les impôts.\nElle garantit l'accès aux soins et un revenu minimal à ceux qui en ont besoin.\nLes associations caritatives et les Restos du Cœur viennent en aide aux personnes en difficulté."
  },
  {
    "title": "5e · Sécurité routière et prévention des risques",
    "subject": "EMC",
    "level": "college",
    "year": "5e",
    "content": "LES RISQUES\nLes accidents de la route, les risques à la maison, au collège, dans la rue ou sur Internet.\nPrévenir, c'est connaître les dangers et adopter les bons comportements.\n\nRESPONSABILITÉ ET RÈGLES\nLe code de la route s'applique à tous les usagers (piétons, cyclistes, conducteurs).\nLe casque, la ceinture de sécurité et le respect des vitesses sauvent des vies.\nEn cas d'accident, alerter les secours (15, 18, 112) et protéger la zone."
  },
  {
    "title": "5e · Liberté d'expression et ses limites",
    "subject": "EMC",
    "level": "college",
    "year": "5e",
    "content": "LA LIBERTÉ D'EXPRESSION\nChacun peut exprimer ses opinions par la parole, l'écrit, l'image ou les réseaux sociaux.\nC'est une liberté fondamentale garantie par la Déclaration des droits de l'homme et du citoyen (1789).\n\nSES LIMITES\nInterdits : injures, diffamation, incitation à la haine, propos racistes ou négationnistes, diffusion de fausses informations nuisibles.\nLa liberté des uns s'arrête là où commence celle des autres.\n\nINFORMATION ET MÉDIAS\nDistinguer information et rumeur, vérifier les sources, comprendre le rôle des médias."
  },
  {
    "title": "5e · Present simple et habitudes",
    "subject": "Anglais",
    "level": "college",
    "year": "5e",
    "content": "PRESENT SIMPLE\nOn l'utilise pour les habitudes, les goûts, les vérités générales.\nI play football every Saturday. She goes to school by bus.\nHe/she/it : verbe + -s (play → plays, go → goes, watch → watches, study → studies).\n\nNÉGATION ET QUESTIONS\nNégation : don't / doesn't + base verbale (I don't like coffee. He doesn't like tea).\nQuestion : Do / Does + sujet + base verbale (Do you like music? Does she play tennis?).\n\nADVERBES DE FRÉQUENCE\nalways, usually, often, sometimes, rarely, never. Ils se placent avant le verbe principal : I often watch TV."
  },
  {
    "title": "5e · Present continuous",
    "subject": "Anglais",
    "level": "college",
    "year": "5e",
    "content": "FORMATION\nbe (am, is, are) + verbe + -ing : I am reading. She is playing. They are working.\n\nEMPLOI\nAction en cours au moment où l'on parle : Look! It is raining.\nAction temporaire : I am staying at my aunt's this week.\n\nCONTRASTE AVEC LE PRESENT SIMPLE\nPresent simple : habitude (I usually walk to school).\nPresent continuous : action en cours (Today I am taking the bus).\n\nNÉGATION ET QUESTIONS\nI am not watching TV. Are you listening? Yes, I am. / No, I'm not."
  },
  {
    "title": "5e · Past simple",
    "subject": "Anglais",
    "level": "college",
    "year": "5e",
    "content": "VERBES RÉGULIERS\nVerbe + -ed : play → played, watch → watched, study → studied, stop → stopped.\n\nVERBES IRRÉGULIERS\ngo → went, see → saw, have → had, do → did, eat → ate, take → took, come → came, be → was/were.\n\nNÉGATION ET QUESTIONS\nNégation : didn't + base verbale (I didn't go).\nQuestion : Did + sujet + base verbale (Did you see him?).\n\nMARQUEURS DE TEMPS\nyesterday, last week, two days ago, in 2010, when I was ten."
  },
  {
    "title": "5e · Comparatifs, superlatifs et modaux",
    "subject": "Anglais",
    "level": "college",
    "year": "5e",
    "content": "COMPARATIF\nAdjectif court : -er + than (tall → taller than).\nAdjectif long : more + adjectif + than (interesting → more interesting than).\nIrréguliers : good → better, bad → worse.\n\nSUPERLATIF\nAdjectif court : the + -est (the tallest).\nAdjectif long : the most + adjectif (the most interesting).\nIrréguliers : good → the best, bad → the worst.\n\nMODAUX\ncan : capacité/permission ; must : obligation ; mustn't : interdiction ; should : conseil.\nEx. : You must wear a helmet. You shouldn't eat too much sugar."
  },
  {
    "title": "5e · Parler de l'avenir",
    "subject": "Anglais",
    "level": "college",
    "year": "5e",
    "content": "BE GOING TO\nFormation : be + going to + base verbale.\nEmploi : intention, projet planifié, prédiction fondée sur un indice.\nI am going to visit my grandparents next weekend. Look at those clouds! It is going to rain.\n\nWILL\nFormation : will + base verbale.\nEmploi : décision spontanée, promesse, prédiction.\nI will help you. Tomorrow will be sunny.\n\nEXPRESSIONS DE TEMPS\ntomorrow, next week, next month, next year, soon, in two days."
  },
  {
    "title": "5e · Maison, ville et directions",
    "subject": "Anglais",
    "level": "college",
    "year": "5e",
    "content": "ROOMS AND FURNITURE\nbedroom, living room, kitchen, bathroom, garden, table, chair, bed, sofa, fridge, shower.\n\nPLACES IN TOWN\nschool, hospital, library, supermarket, post office, cinema, park, bank, station.\n\nGIVING DIRECTIONS\nGo straight on. Turn left. Turn right. Take the first street on the left.\nIt's next to... / opposite... / between... and... / behind... / in front of...\n\nASKING THE WAY\nExcuse me, how do I get to the station? Is it far? Yes, it's about ten minutes on foot."
  },
  {
    "title": "5e · Respiration, circulation et digestion",
    "subject": "SVT",
    "level": "college",
    "year": "5e",
    "content": "LA RESPIRATION\nL'air entre dans les poumons (inspiration) et en sort (expiration). Les échanges gazeux ont lieu dans les alvéoles pulmonaires : le dioxygène passe dans le sang et le dioxyde de carbone est rejeté.\n\nLA CIRCULATION SANGUINE\nLe cœur propulse le sang dans les artères et les veines.\nLe sang transporte le dioxygène, les nutriments et les déchets.\nLes capillaires permettent les échanges avec les organes.\n\nLA DIGESTION\nLes aliments sont broyés puis transformés en nutriments dans le tube digestif (bouche, estomac, intestin grêle).\nLes nutriments passent dans le sang au niveau de l'intestin grêle."
  },
  {
    "title": "5e · Alimentation et santé",
    "subject": "SVT",
    "level": "college",
    "year": "5e",
    "content": "LES GROUPES D'ALIMENTS\nFéculents, fruits et légumes, produits laitiers, viandes/poissons/œufs, matières grasses, produits sucrés, boissons.\nChaque groupe apporte des nutriments différents (glucides, lipides, protéines, vitamines, minéraux).\n\nÉQUILIBRE ALIMENTAIRE\nUne alimentation équilibrée apporte l'énergie et les nutriments nécessaires sans excès.\nManger varié, boire de l'eau, limiter les produits sucrés et gras.\nL'activité physique et le sommeil participent à la santé.\n\nRISQUES\nMalnutrition (carence ou excès), obésité, troubles cardiovasculaires."
  },
  {
    "title": "5e · Puberté et reproduction humaine",
    "subject": "SVT",
    "level": "college",
    "year": "5e",
    "content": "LA PUBERTÉ\nPériode de transformation du corps permettant de devenir capable de se reproduire.\nCaractères sexuels primaires : organes génitaux. Caractères sexuels secondaires : pilosité, voix, développement mammaire...\nLes hormones sexuelles (testostérone, œstrogènes, progestérone) déclenchent ces transformations.\n\nREPRODUCTION HUMAINE\nFécondation : rencontre d'un spermatozoïde et d'un ovule dans l'utérus (trompe).\nLa cellule-œuf se développe en embryon puis en fœtus pendant la grossesse (environ 9 mois).\nAccouchement et allaitement."
  },
  {
    "title": "5e · Séismes et volcans",
    "subject": "SVT",
    "level": "college",
    "year": "5e",
    "content": "LES SÉISMES\nSecousse du sol due à la rupture de roches en profondeur (foyer).\nL'énergie libérée se propage sous forme d'ondes sismiques.\nL'épicentre est le point de la surface le plus proche du foyer.\nOn mesure la magnitude (énergie) et l'intensité (dégâts).\n\nLES VOLCANS\nLe magma remonte par une cheminée et s'accumule dans un réservoir.\nVolcan effusif : lave fluide, coulées. Volcan explosif : lave visqueuse, nuées ardentes, cendres.\nSéismes et volcans se situent surtout aux frontières des plaques tectoniques."
  },
  {
    "title": "5e · Biodiversité et activité humaine",
    "subject": "SVT",
    "level": "college",
    "year": "5e",
    "content": "LA BIODIVERSITÉ\nDiversité des espèces, des gènes et des écosystèmes.\nElle est indispensable au fonctionnement des écosystèmes et aux activités humaines.\n\nLES IMPACTS HUMAINS\nDestruction et fragmentation des habitats, pollution, surexploitation, changement climatique, espèces envahissantes.\nCes activités accélèrent l'extinction des espèces.\n\nPROTÉGER\nAires protégées (parcs, réserves), lois, gestion durable des ressources, réduction des pollutions.\nChacun peut agir à son échelle (tri, économies d'eau et d'énergie, respect des milieux)."
  },
  {
    "title": "5e · Masse, volume et masse volumique",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "5e",
    "content": "MASSE ET VOLUME\nLa masse se mesure avec une balance (en grammes ou kilogrammes).\nLe volume se mesure avec une éprouvette graduée (en millilitres ou litres) ; 1 L = 1 dm³.\nOn peut aussi calculer le volume d'un solide par déplacement d'eau.\n\nMASSE VOLUMIQUE\nρ = m / V (masse divisée par volume).\nUnités courantes : g/cm³, kg/m³, g/mL.\nEx. : l'eau a une masse volumique d'environ 1 g/cm³.\nUn corps plus dense que l'eau coule, un corps moins dense flotte.\n\nCONVERSIONS\n1 kg = 1 000 g ; 1 L = 1 000 mL ; 1 mL = 1 cm³."
  },
  {
    "title": "5e · Particules et états de la matière",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "5e",
    "content": "LA MATIÈRE EST CONSTITUÉE DE PARTICULES\nToute matière est formée de particules infiniment petites et très nombreuses.\nLes particules sont en mouvement permanent : plus la température est élevée, plus elles bougent.\n\nÉTATS DE LA MATIÈRE\nSolide : particules rangées et compactes, mouvement limité.\nLiquide : particules proches mais désordonnées, qui glissent.\nGaz : particules très espacées et très mobiles.\n\nCHANGEMENTS D'ÉTAT\nFusion, solidification, vaporisation, condensation, sublimation.\nLorsque la température augmente, l'agitation des particules augmente."
  },
  {
    "title": "5e · L'air et ses propriétés",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "5e",
    "content": "COMPOSITION DE L'AIR\nL'air est un mélange de gaz : environ 78 % de diazote, 21 % de dioxygène, 1 % d'autres gaz (argon, dioxyde de carbone...).\nLe dioxygène est nécessaire à la respiration et à la combustion.\n\nPROPRIÉTÉS DE L'AIR\nL'air est pesant et compressible : il occupe tout l'espace disponible.\nLa pression atmosphérique est due au poids de l'air ; elle se mesure avec un baromètre.\nLa pression diminue avec l'altitude.\n\nVENTS ET MÉTÉO\nLes différences de température et de pression créent les mouvements d'air (vents)."
  },
  {
    "title": "5e · Circuits en série et en dérivation",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "5e",
    "content": "CIRCUIT EN SÉRIE\nLes dipôles sont reliés en boucle unique : une seule branche.\nSi un dipôle est débranché ou grillé, le circuit est ouvert et plus rien ne fonctionne.\nL'intensité du courant est la même partout dans un circuit en série.\n\nCIRCUIT EN DÉRIVATION\nPlusieurs branches sont reliées aux mêmes bornes du générateur.\nSi une branche est coupée, les autres continuent de fonctionner.\nLa tension est la même aux bornes de chaque branche.\n\nSÉCURITÉ\nNe jamais court-circuiter un générateur. Utiliser des appareils adaptés (fusibles, disjoncteurs)."
  },
  {
    "title": "5e · Énergies : sources et conversions",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "5e",
    "content": "SOURCES D'ÉNERGIE\nRenouvelables : solaire, éolien, hydraulique, biomasse, géothermie.\nNon renouvelables : charbon, pétrole, gaz naturel, uranium.\n\nCONVERSIONS D'ÉNERGIE\nUn objet technique transforme une forme d'énergie en une autre.\nExemples : lampe (électrique → lumineuse + thermique), vélo (musculaire → cinétique), panneau solaire (lumineuse → électrique).\n\nÉCONOMIES D'ÉNERGIE\nRéduire la consommation : éteindre les lumières, baisser le chauffage, privilégier les transports doux, choisir des appareils économes.\nLa consommation d'énergie a un impact sur l'environnement."
  },
  {
    "title": "5e · L'habitat et l'architecture",
    "subject": "Technologie",
    "level": "college",
    "year": "5e",
    "content": "L'HABITAT\nL'habitat répond au besoin de se protéger, de se loger et de vivre ensemble.\nIl évolue selon les époques, les climats, les matériaux et les modes de vie.\n\nCONTRAINTES ET SOLUTIONS\nContraintes : climat, terrain, sécurité, coût, environnement, énergie.\nSolutions techniques : matériaux isolants, orientation, ventilation, énergies renouvelables.\n\nREPRÉSENTER L'HABITAT\nPlans, coupes, élévations, maquettes et perspectives permettent de concevoir un bâtiment."
  },
  {
    "title": "5e · Réseaux informatiques et Internet",
    "subject": "Technologie",
    "level": "college",
    "year": "5e",
    "content": "UN RÉSEAU INFORMATIQUE\nEnsemble d'ordinateurs et d'objets reliés entre eux pour échanger des données.\nDans un réseau, chaque machine possède une adresse IP.\n\nINTERNET\nInternet est un réseau mondial de réseaux. Le Web est un service qui utilise Internet.\nLe navigateur affiche des pages web ; le serveur héberge les sites.\nLes données circulent par paquets selon des protocoles (TCP/IP, HTTP).\n\nSE CONNECTER ET SE PROTÉGER\nRéférences : box, routeur, Wi-Fi, câble Ethernet.\nProtéger ses comptes : mots de passe forts, mises à jour, prudence avec les liens et fichiers."
  },
  {
    "title": "5e · Automatismes et programmation",
    "subject": "Technologie",
    "level": "college",
    "year": "5e",
    "content": "SYSTÈME AUTOMATISÉ\nUn système automatisé réalise des tâches sans intervention humaine continue.\nIl comporte des capteurs (information), une partie commande (programme) et des actionneurs (actions).\n\nALGORITHME ET PROGRAMME\nAlgorithme : suite ordonnée d'instructions.\nProgramme : traduction de l'algorithme dans un langage (Scratch, Python...).\nStructures : séquence, condition (si... alors... sinon...), boucle (répéter...).\n\nEXEMPLE\nUn portail automatique détecte une voiture (capteur), vérifie le programme puis actionne le moteur pour ouvrir le portail."
  },
  {
    "title": "5e · Objets connectés et évolution des solutions",
    "subject": "Technologie",
    "level": "college",
    "year": "5e",
    "content": "OBJETS CONNECTÉS\nUn objet connecté communique avec d'autres objets ou avec Internet pour échanger des données (capteurs, réseau, application).\nExemples : montre connectée, thermostat intelligent, lampe connectée.\n\nÉVOLUTION DES SOLUTIONS TECHNIQUES\nPour une même fonction, il existe plusieurs solutions techniques.\nOn choisit selon les performances, le coût, la durabilité, l'impact environnemental et les usages.\n\nENJEUX\nProtection des données personnelles, sécurité, consommation d'énergie, obsolescence et recyclage des objets."
  },
  {
    "title": "5e · La composition et l'espace",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "5e",
    "content": "COMPOSER UNE IMAGE\nComposer, c'est organiser les éléments visuels dans l'espace : lignes, formes, couleurs, valeurs, textes.\nL'équilibre peut être symétrique ou asymétrique.\nLe format (carré, portrait, paysage) influence la composition.\n\nESPACE DE PRÉSENTATION\nL'espace de l'image (plan) et l'espace réel (autour de l'œuvre) sont différents.\nLa superposition, l'échelle et la position créent des effets de profondeur ou de tension.\nLe spectateur interprète l'image selon son point de vue."
  },
  {
    "title": "5e · Couleur, lumière et matière",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "5e",
    "content": "COULEURS ET LUMIÈRE\nLa lumière modifie la perception des couleurs et des volumes.\nClair/obscur, ombres portées, reflets et dégradés créent le modelé.\nLes contrastes de couleurs (clair/foncé, chaud/froid) attirent l'attention.\n\nTEXTURE ET MATIÈRE\nLa texture est l'aspect de surface d'une matière (lisse, rugueuse, brillante, mate).\nOn peut créer des textures par le geste, les outils, les matériaux ou le collage."
  },
  {
    "title": "5e · Le portrait et la représentation de soi",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "5e",
    "content": "LE PORTRAIT\nReprésentation d'une personne réelle ou imaginaire.\nIl peut être fidèle (réaliste) ou stylisé, expressif, humoristique...\nOn peut montrer le visage, le corps, un détail ou utiliser des objets symboliques.\n\nL'AUTOPORTRAIT\nL'artiste se représente lui-même.\nIl exprime son identité, ses émotions ou questionne le regard du spectateur.\nCadrage, couleur et posture participent au sens du portrait."
  },
  {
    "title": "5e · L'œuvre in situ et l'espace public",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "5e",
    "content": "L'ŒUVRE IN SITU\nUne œuvre créée pour un lieu précis, en tenant compte de son espace, de son histoire et de ses usages.\nElle peut être réalisée dans une rue, un parc, un bâtiment (fresque, sculpture, installation).\n\nESPACE PUBLIC ET SPECTATEUR\nL'art dans l'espace public s'adresse à tous les passants.\nIl peut interroger la société, la mémoire ou l'environnement du lieu.\nLe spectateur devient acteur en se déplaçant, en touchant ou en interagissant avec l'œuvre."
  },
  {
    "title": "5e · La forme musicale",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "5e",
    "content": "STRUCTURE D'UNE ŒUVRE\nIntroduction, couplets, refrain, pont, coda.\nForme binaire (AB), ternaire (ABA), forme à couplets/refrain, rondo...\n\nRÉPÉTITION ET VARIATION\nLa répétition aide à mémoriser et structure la musique.\nLa variation modifie un élément (rythme, instrumentation, mélodie) tout en restant reconnaissable.\n\nÉCOUTE\nRepérer les différentes parties, les reprises, les contrastes et l'évolution de l'énergie au fil de l'œuvre."
  },
  {
    "title": "5e · Harmonie et accompagnement",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "5e",
    "content": "ACCORDS ET HARMONIE\nUn accord est un ensemble de sons joués simultanément (au moins trois notes).\nL'harmonie organise les accords pour soutenir la mélodie.\nAccord parfait majeur/mineur, degrés, cadences.\n\nACCOMPAGNEMENT\nLa basse joue les notes graves et soutient l'ensemble.\nL'accompagnement peut être plaqué, arpégé ou rythmé.\nIl donne le style et la couleur de la musique (rock, jazz, classique, variété)."
  },
  {
    "title": "5e · Les musiques du monde",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "5e",
    "content": "DIVERSITÉ MUSICALE\nChaque culture développe ses instruments, ses échelles, ses rythmes et ses formes.\nMusiques africaines (polyrythmie, percussions), indiennes (ragas, sitar), latino-américaines (salsa, samba), asiatiques (pentatonique, koto, gamelan)...\n\nMÉTISSAGES\nLes voyages et les échanges font se rencontrer les musiques : jazz, blues, world music, reggae...\nLes instruments et les rythmes se mêlent pour créer de nouveaux styles.\n\nÉCOUTE\nComparer les timbres, les rythmes et les usages sociaux de la musique (fête, culte, danse, transmission)."
  },
  {
    "title": "5e · Musique, son et image",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "5e",
    "content": "LE SON DANS L'IMAGE\nMusique de film (bande originale), bruitages, dialogues et silences participent au récit.\nLa musique peut créer une atmosphère, annoncer une action ou renforcer une émotion.\n\nRÔLES DE LA MUSIQUE\nSouligner un sentiment (peur, joie, tristesse), donner un rythme au montage, situer une époque ou un lieu.\nLe bruitage synchronise un son avec l'image (pas, porte, explosion).\n\nPUBLICITÉ ET MÉDIAS\nLa musique et le son donnent du sens et influencent la perception du spectateur."
  },
  {
    "title": "5e · Endurance et gestion de l'effort",
    "subject": "EPS",
    "level": "college",
    "year": "5e",
    "content": "COURIR EN ENDURANCE\nCourir longtemps à une allure régulière, sans s'essouffler.\nOn apprend à gérer son effort, respirer régulièrement et écouter son corps.\n\nLES REPÈRES\nFréquence cardiaque, sensation de respiration, allure (minutes par kilomètre).\nUn effort modéré permet de parler en courant.\nL'échauffement est indispensable ; on termine par un retour au calme.\n\nPROGRESSION\nAugmenter progressivement la durée ou la distance, sans forcer, pour améliorer son endurance."
  },
  {
    "title": "5e · Activités de raquette et d'opposition",
    "subject": "EPS",
    "level": "college",
    "year": "5e",
    "content": "LES SPORTS DE RAQUETTE\nTennis de table, badminton, tennis... On échange un volant ou une balle avec une raquette.\nObjectif : faire tomber l'objet dans le camp adverse ou le rendre difficile à renvoyer.\n\nTACTIQUE ET TECHNIQUE\nSe placer, frapper au bon moment, varier les trajectoires (long, court, croisé).\nObserver l'adversaire et ses points faibles.\nLe service et le respect des règles sont essentiels.\n\nARBITRAGE ET FAIR-PLAY\nAnnoncer le score, respecter les décisions, saluer son adversaire."
  },
  {
    "title": "5e · Natation et sécurité aquatique",
    "subject": "EPS",
    "level": "college",
    "year": "5e",
    "content": "SE DÉPLACER DANS L'EAU\nApprendre à flotter, respirer et se déplacer.\nNages : brasse, crawl, dos crawlé.\nCoordonner respiration et mouvements.\n\nSÉCURITÉ AQUATIQUE\nNe jamais nager seul dans un lieu non surveillé.\nRespecter les consignes, entrer dans l'eau progressivement, connaître ses limites.\nEn cas de danger : appeler à l'aide, se mettre sur le dos pour flotter.\n\nLES BÉNÉFICES\nAméliore l'endurance, la souplesse et la coordination ; lessive les articulations."
  },
  {
    "title": "4e · Le récit fantastique",
    "subject": "Français",
    "level": "college",
    "year": "4e",
    "content": "LE FANTASTIQUE\nUn récit fantastique commence dans un cadre réaliste, puis un élément surnaturel apparaît.\nLe personnage et le lecteur hésitent entre une explication rationnelle et une explication surnaturelle : c'est l'hésitation fantastique.\n\nPROCÉDÉS\nChamp lexical de la peur et du doute, descriptions réalistes, narrateur témoin, modalisations (« peut-être », « semblait »).\nL'ambiguïté entretient le suspense et l'angoisse."
  },
  {
    "title": "4e · Écrits autobiographiques et lettres",
    "subject": "Français",
    "level": "college",
    "year": "4e",
    "content": "L'AUTOBIOGRAPHIE\nRécit où l'auteur raconte sa propre vie. Le pacte autobiographique repose sur l'identité entre auteur, narrateur et personnage.\nÉcrit à la première personne, avec un regard rétrospectif.\n\nLA LETTRE\nTexte adressé à un destinataire. Une lettre comporte un lieu, une date, une formule d'appel, un corps et une formule de politesse.\nLettre intime, lettre officielle, lettre fictive (dans un roman) : registre et ton varient selon le destinataire."
  },
  {
    "title": "4e · Le théâtre classique : tragédie et comédie",
    "subject": "Français",
    "level": "college",
    "year": "4e",
    "content": "LES RÈGLES CLASSIQUES (XVIIe siècle)\nUnité de temps (24 heures), unité de lieu (un seul lieu), unité d'action (une seule intrigue).\nVraisemblance et bienséance : on ne montre pas la violence sur scène.\n\nLA TRAGÉDIE\nPersonnages nobles, destin inéluctable, registre soutenu, dénouement malheureux.\nLes héros sont confrontés à la fatalité, à la passion et au devoir.\n\nLA COMÉDIE\nPersonnages ordinaires, situations amusantes, dénouement souvent heureux.\nElle critique les vices et les ridicules de la société. Molière, Corneille, Racine."
  },
  {
    "title": "4e · La presse et l'information",
    "subject": "Français",
    "level": "college",
    "year": "4e",
    "content": "LES MÉDIAS D'INFORMATION\nPresse écrite, radio, télévision, sites et réseaux sociaux.\nChaque média doit vérifier ses sources et distinguer les faits des opinions.\n\nLA UNE ET L'ARTICLE\nLa une présente les titres principaux, les photos et les chapeaux.\nUn article répond aux questions : qui ? quoi ? où ? quand ? pourquoi ? comment ?\nLe titre et le chapeau résument l'essentiel ; le corps développe l'information.\n\nLIBERTÉ DE LA PRESSE\nGarantie par la loi ; elle permet l'information et le débat démocratique."
  },
  {
    "title": "4e · Discours direct, indirect et connecteurs",
    "subject": "Français",
    "level": "college",
    "year": "4e",
    "content": "LE DISCOURS DIRECT\nLes paroles sont rapportées telles quelles, entre guillemets ou après deux-points.\nEx. : Il dit : « Je viendrai demain. »\n\nLE DISCOURS INDIRECT\nLes paroles sont intégrées dans une phrase subordonnée après un verbe de parole.\nEx. : Il dit qu'il viendrait le lendemain.\nLes pronoms et temps changent (concordance des temps).\n\nCONNECTEURS LOGIQUES\nAddition, opposition, cause, conséquence, but, temps.\nIls organisent le texte et rendent le raisonnement clair."
  },
  {
    "title": "4e · La poésie lyrique et les formes fixes",
    "subject": "Français",
    "level": "college",
    "year": "4e",
    "content": "LE LYRISME\nLe poète exprime ses sentiments personnels (amour, tristesse, joie) grâce aux images, au rythme et aux sonorités.\nLe « je » lyrique n'est pas forcément l'auteur.\n\nVERS, STROPHES ET RIMES\nVers : ligne du poème. Mètre : nombre de syllabes (alexandrin = 12 syllabes).\nStrophe : groupe de vers (quatrain, tercet...).\nRimes suivies (AABB), croisées (ABAB), embrassées (ABBA).\n\nFORMES FIXES\nLe sonnet : 14 vers en deux quatrains et deux tercets."
  },
  {
    "title": "4e · Puissances et nombres relatifs",
    "subject": "Mathématiques",
    "level": "college",
    "year": "4e",
    "content": "PUISSANCES\naⁿ = a × a × ... × a (n facteurs). a⁰ = 1.\naᵐ × aⁿ = aᵐ⁺ⁿ ; aᵐ / aⁿ = aᵐ⁻ⁿ ; (aᵐ)ⁿ = aᵐ×ⁿ.\nPuissances de 10 : 10ⁿ = 1 suivi de n zéros (ou 0,00...1 pour n négatif).\n\nÉCRITURE SCIENTIFIQUE\na × 10ⁿ avec 1 ≤ a < 10 et n entier.\nEx. : 45 000 = 4,5 × 10⁴ ; 0,0032 = 3,2 × 10⁻³.\n\nNOMBRES RELATIFS\nAddition, soustraction, multiplication et division avec règle des signes et priorités."
  },
  {
    "title": "4e · Calcul littéral et équations",
    "subject": "Mathématiques",
    "level": "college",
    "year": "4e",
    "content": "DÉVELOPPER ET FACTORISER\nk(a + b) = ka + kb.\n(a + b)(c + d) = ac + ad + bc + bd.\nIdentités remarquables : (a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².\n\nRÉSOUDRE UNE ÉQUATION\nOn isole l'inconnue : ax + b = cx + d → (a − c)x = d − b.\nEx. : 5x + 2 = 3x + 10 → 2x = 8 → x = 4.\n\nINÉQUATIONS SIMPLES\nMêmes règles que les équations, mais on change le sens de l'inégalité si l'on multiplie/divise par un nombre négatif."
  },
  {
    "title": "4e · Le théorème de Pythagore",
    "subject": "Mathématiques",
    "level": "college",
    "year": "4e",
    "content": "THÉORÈME\nDans un triangle rectangle, le carré de l'hypoténuse (côté opposé à l'angle droit) est égal à la somme des carrés des deux autres côtés.\na² + b² = c².\n\nCALCULER UNE LONGUEUR\nSi c est l'hypoténuse : c = √(a² + b²).\nSi a est un côté de l'angle droit : a = √(c² − b²).\n\nRÉCIPROQUE\nSi dans un triangle le carré du plus grand côté est égal à la somme des carrés des deux autres, alors le triangle est rectangle.\nContraposée : sinon, il n'est pas rectangle."
  },
  {
    "title": "4e · Théorème de Thalès et agrandissement",
    "subject": "Mathématiques",
    "level": "college",
    "year": "4e",
    "content": "THÉORÈME DE THALÈS\nSi deux droites parallèles coupent deux droites sécantes, alors les triangles formés sont en configuration de Thalès et les longueurs sont proportionnelles.\nAB'/AB = AC'/AC = B'C'/BC.\n\nRÉCIPROQUE\nSi les points sont alignés et si les rapports de longueurs sont égaux, alors les droites sont parallèles.\n\nAGRANDISSEMENT ET RÉDUCTION\nUn agrandissement de rapport k multiplie les longueurs par k, les aires par k² et les volumes par k³.\nEx. : k = 2 → longueurs ×2, aires ×4, volumes ×8."
  },
  {
    "title": "4e · Cosinus et calculs dans le triangle rectangle",
    "subject": "Mathématiques",
    "level": "college",
    "year": "4e",
    "content": "COSINUS\nDans un triangle rectangle, le cosinus d'un angle aigu est égal à :\ncos(angle) = côté adjacent à l'angle / hypoténuse.\nLe cosinus ne dépend pas de la taille du triangle, seulement de l'angle.\n\nUTILISER LE COSINUS\nPour calculer une longueur : côté adjacent = cos(angle) × hypoténuse.\nPour calculer un angle : angle = arccos(côté adjacent / hypoténuse) (à la calculatrice, en degrés).\nEx. : cos 60° = 0,5 ; cos 0° = 1 ; cos 90° = 0.\n\nANGLES COMPLÉMENTAIRES\nDans un triangle rectangle, les deux angles aigus sont complémentaires (somme = 90°)."
  },
  {
    "title": "4e · Géométrie dans l'espace et volumes",
    "subject": "Mathématiques",
    "level": "college",
    "year": "4e",
    "content": "SOLIDES USUELS\nPavé droit, cube, prisme droit, cylindre, pyramide, cône, sphère.\n\nVOLUMES\nPavé droit : L × l × h. Cube : c³.\nPrisme ou cylindre : aire de base × hauteur.\nPyramide ou cône : (aire de base × hauteur) / 3.\nSphère : (4/3) × π × r³.\n\nPATRON ET PERSPECTIVE\nUn patron permet de construire un solide en le dépliant.\nLa perspective cavalière représente un solide en 3D sur une surface plane.\nConversions : 1 L = 1 dm³ ; 1 mL = 1 cm³."
  },
  {
    "title": "4e · L'Europe des Lumières et la révolution américaine",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "4e",
    "content": "LES LUMIÈRES (XVIIIe siècle)\nMouvement de pensée qui place la raison et la liberté au centre.\nPhilosophes : Montesquieu (séparation des pouvoirs), Voltaire (liberté d'expression, tolérance), Rousseau (souveraineté du peuple), Diderot et d'Alembert (Encyclopédie).\nIls critiquent l'absolutisme et les privilèges.\n\nLA RÉVOLUTION AMÉRICAINE\nLes treize colonies britanniques d'Amérique se révoltent contre les taxes et l'absence de représentation.\nDéclaration d'indépendance des États-Unis le 4 juillet 1776.\nGuerre d'indépendance (1775–1783), soutien de la France ; Constitution américaine (1787) avec séparation des pouvoirs."
  },
  {
    "title": "4e · La Révolution française et Napoléon",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "4e",
    "content": "LES DÉBUTS DE LA RÉVOLUTION (1789)\nÉtats généraux (mai 1789), serment du Jeu de paume (20 juin), prise de la Bastille (14 juillet).\nAbolition des privilèges (4 août), Déclaration des droits de l'homme et du citoyen (26 août).\n\nLA RÉPUBLIQUE ET LA TERREUR\n1792 : proclamation de la République ; exécution de Louis XVI (1793).\nLa Terreur (1793–1794) dirigée par Robespierre ; chute de Robespierre (9 thermidor, 1794).\nLe Directoire (1795–1799) est instable.\n\nNAPOLÉON BONAPARTE\nCoup d'État du 18 brumaire (1799), Consulat, empereur en 1804.\nCode civil (1804), réformes administratives, conquêtes en Europe.\nDéfaite de Waterloo (1815) : fin de l'Empire."
  },
  {
    "title": "4e · L'Europe industrielle au XIXe siècle",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "4e",
    "content": "LA RÉVOLUTION INDUSTRIELLE\nNée en Grande-Bretagne à la fin du XVIIIe siècle, elle se diffuse en Europe au XIXe siècle.\nMachine à vapeur, charbon, usines, chemins de fer, mécanisation.\n\nTRANSFORMATIONS SOCIALES\nBourgeoisie d'affaires et classe ouvrière (prolétariat) ; exode rural et croissance des villes.\nConditions de travail difficiles (longues journées, travail des enfants), premières lois sociales et syndicats.\nExode rural, urbanisation, développement des banques et du commerce.\n\nIDÉES ET MOUVEMENTS\nLibéralisme économique, socialisme, marxisme ; revendications ouvrières."
  },
  {
    "title": "4e · Colonisation et empires coloniaux",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "4e",
    "content": "L'EXPANSION COLONIALE\nAu XIXe siècle, les Européens conquièrent de vastes territoires en Afrique et en Asie.\nCauses : besoin de matières premières, de débouchés, prestige national, « mission civilisatrice ».\nConférence de Berlin (1884–1885) : partage de l'Afrique entre puissances européennes.\n\nDOMINATION ET RÉSISTANCES\nAdministration coloniale, exploitation des ressources, travaux forcés, racisme colonial.\nL'esclavage est aboli en France en 1848 (Victor Schœlcher), mais des formes de travail forcé persistent.\nRésistances locales et mouvements nationalistes."
  },
  {
    "title": "4e · Villes et mondialisation",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "4e",
    "content": "LA MONDIALISATION\nMise en relation croissante des territoires par les échanges de marchandises, de capitaux, d'informations et de personnes.\nLes firmes transnationales et les métropoles en sont les acteurs majeurs.\n\nMÉTROPOLISATION\nLes grandes villes concentrent les fonctions de commandement, les services et les populations.\nElles s'étendent (étalement urbain, périurbanisation) et se connectent entre elles (aéroports, câbles, réseaux).\nInégalités : quartiers d'affaires, quartiers résidentiels, quartiers populaires, bidonvilles.\n\nLITTORALISATION\nLes populations et activités se concentrent sur les littoraux, espaces convoités et fragiles."
  },
  {
    "title": "4e · Les espaces productifs",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "4e",
    "content": "LES ESPACES PRODUCTIFS\nCe sont les espaces où se déroulent les activités économiques : agriculture, industrie, services.\n\nESPACE AGRICOLE\nAgriculture productiviste (mécanisation, engrais, irrigation) ou agriculture durable/biologique.\nLes paysages agricoles se transforment (remembrement, serres, grandes cultures).\n\nESPACE INDUSTRIEL\nAnciens bassins industriels en reconversion, technopôles, zones industrialo-portuaires.\nDélocalisations et fermetures d'usines, mais aussi pôles de haute technologie.\n\nESPACE DE SERVICES ET TOURISTIQUE\nCentres d'affaires, zones commerciales, pôles touristiques (littoral, montagne, patrimoine).\nLes espaces productifs sont inégalement dynamiques."
  },
  {
    "title": "4e · Mobilités humaines et migrations",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "4e",
    "content": "LES MOBILITÉS HUMAINES\nDéplacements des personnes pour le travail, les études, le tourisme, les loisirs ou pour fuir un danger.\nLes mobilités sont facilitées par les transports et les technologies de communication.\n\nLES MIGRATIONS\nMigrations économiques, familiales, étudiantes, politiques (réfugiés).\nLes migrants quittent un pays d'origine, traversent des pays de transit et arrivent dans un pays d'accueil.\nIls contribuent à l'économie des pays d'accueil et envoient de l'argent dans leur pays d'origine.\n\nTOURISME\nLe tourisme mondial s'est fortement développé (littoral, montagne, villes, patrimoine).\nIl crée des emplois mais peut avoir des impacts sur l'environnement et les sociétés locales."
  },
  {
    "title": "4e · Liberté, loi et citoyenneté",
    "subject": "EMC",
    "level": "college",
    "year": "4e",
    "content": "LA LIBERTÉ ET LA LOI\nLa liberté consiste à pouvoir faire ce qui ne nuit pas à autrui.\nLa loi fixe les limites pour que la liberté de chacun soit respectée.\nNul n'est censé ignorer la loi.\n\nLA CITOYENNETÉ\nLe citoyen appartient à une communauté politique, participe à la vie de la cité et respecte les lois.\nIl a des droits (vote, expression, protection) et des devoirs (respecter la loi, payer l'impôt, défendre le pays).\n\nRÉPUBLIQUE\nLa France est une République indivisible, laïque, démocratique et sociale."
  },
  {
    "title": "4e · Démocratie et droit de vote",
    "subject": "EMC",
    "level": "college",
    "year": "4e",
    "content": "LA DÉMOCRATIE\nRégime politique où le pouvoir appartient au peuple, qui l'exerce par le vote.\nLa souveraineté nationale appartient au peuple.\n\nLE DROIT DE VOTE\nEn France, le suffrage universel direct s'applique aux élections principales.\nConditions : nationalité française, 18 ans, jouissance des droits civils et politiques.\nLe vote est libre, secret et égal. L'abstention et le vote blanc existent.\n\nÉLECTIONS\nPrésidentielle, législatives, municipales, européennes, régionales, départementales.\nLes citoyens peuvent aussi s'engager dans des partis, syndicats ou associations."
  },
  {
    "title": "4e · Médias, information et esprit critique",
    "subject": "EMC",
    "level": "college",
    "year": "4e",
    "content": "LES MÉDIAS\nPresse, radio, télévision, sites d'information, réseaux sociaux.\nIls informent, divertissent et participent au débat démocratique.\nLe pluralisme des médias est essentiel en démocratie.\n\nLIBERTÉ ET RESPONSABILITÉ\nLa liberté de la presse est garantie, mais elle implique de vérifier les informations et de respecter les personnes (pas de diffamation ni d'incitation à la haine).\n\nESPRIT CRITIQUE\nComparer les sources, vérifier l'auteur et la date, repérer les images détournées et les fausses informations (fake news).\nNe pas partager une information sans l'avoir vérifiée."
  },
  {
    "title": "4e · Engagement citoyen et solidarité",
    "subject": "EMC",
    "level": "college",
    "year": "4e",
    "content": "S'ENGAGER\nLe citoyen peut s'engager dans des associations, des syndicats, des partis politiques, le bénévolat ou le service civique.\nL'engagement bénévole est un temps donné sans rétribution pour une cause.\n\nFORMES DE SOLIDARITÉ\nEntraide locale, associations caritatives, collectes, secours.\nLa solidarité nationale est organisée par la protection sociale et les services publics.\nL'engagement écologique et la protection de l'environnement sont aussi des formes de citoyenneté."
  },
  {
    "title": "4e · Present perfect",
    "subject": "Anglais",
    "level": "college",
    "year": "4e",
    "content": "FORMATION\nhave / has + participe passé (3e colonne des verbes irréguliers ; -ed pour les réguliers).\nI have visited London. She has finished her homework.\n\nEMPLOI\nAction passée dont le résultat ou les conséquences importent au présent.\nExpérience de vie : Have you ever been to Italy?\nAction récente : I have just finished.\n\nMARQUEURS\never, never, already, yet, just, since, for.\nsince + point de départ ; for + durée (for three years)."
  },
  {
    "title": "4e · Past simple et present perfect",
    "subject": "Anglais",
    "level": "college",
    "year": "4e",
    "content": "PAST SIMPLE\nAction passée terminée, sans lien avec le présent.\nMarqueurs : yesterday, last week, two days ago, in 2015, when I was ten.\nI saw this film last night.\n\nPRESENT PERFECT\nLien entre le passé et le présent ; on ne précise pas toujours quand.\nMarqueurs : ever, never, just, already, yet, since, for, recently.\nI have seen this film twice.\n\nCHOISIR\nDate passée précise → past simple. Bilan, expérience ou résultat présent → present perfect.\nDid you go to Paris last year? / Have you ever been to Paris?"
  },
  {
    "title": "4e · Parler du futur",
    "subject": "Anglais",
    "level": "college",
    "year": "4e",
    "content": "WILL + BASE VERBALE\nDécision spontanée, promesse, prédiction.\nI will help you. It will be sunny tomorrow.\n\nBE GOING TO + BASE VERBALE\nIntention, projet déjà décidé, prédiction fondée sur un indice.\nI am going to visit London next summer. Look! It is going to rain.\n\nPRESENT CONTINUOUS À VALEUR DE FUTUR\nAction planifiée et fixée dans un futur proche.\nI am meeting my friend tomorrow.\n\nMARQUEURS\ntomorrow, next week, in two days, soon."
  },
  {
    "title": "4e · Modaux et probabilité",
    "subject": "Anglais",
    "level": "college",
    "year": "4e",
    "content": "MODAUX\ncan (capacité, permission), must (obligation), should (conseil), may (permission, possibilité), might/could (possibilité).\nUn modal est suivi de la base verbale sans « to » : He can swim.\n\nPROBABILITÉ\nmight / may / could : quelque chose est possible (peut-être).\nmust : forte probabilité (sûrement) ou obligation.\ncan't : impossibilité.\nHe must be tired. (Il doit être fatigué.) / It might rain. (Il pourrait pleuvoir.)\n\nINTERDICTION\nmustn't = interdiction ; don't have to = pas besoin."
  },
  {
    "title": "4e · Comparatifs et superlatifs",
    "subject": "Anglais",
    "level": "college",
    "year": "4e",
    "content": "COMPARATIF\nAdjectif court : -er + than (taller than, faster than).\nAdjectif long : more + adjectif + than (more intelligent than).\nIrréguliers : good → better, bad → worse, far → further/farther.\nÉgalité : as + adjectif + as.\n\nSUPERLATIF\nAdjectif court : the + -est (the tallest).\nAdjectif long : the most + adjectif (the most intelligent).\nIrréguliers : good → the best, bad → the worst.\n\nEXEMPLES\nMy brother is taller than me. She is the best player in the team."
  },
  {
    "title": "4e · Conditionnel et hypothèses",
    "subject": "Anglais",
    "level": "college",
    "year": "4e",
    "content": "WOULD\nWould + base verbale exprime le conditionnel, la politesse ou un souhait.\nI would like a cup of tea. He would travel if he had money.\n\nHYPOTHÈSE (TYPE 1)\nIf + présent simple, will + base verbale : If it rains, I will stay at home.\n\nHYPOTHÈSE (TYPE 2)\nIf + past simple, would + base verbale : If I were rich, I would buy a castle.\nIf I were you... (À ta place...)\n\nCONDITIONNEL PASSÉ\nWould have + participe passé : I would have come if you had called."
  },
  {
    "title": "4e · Reproduction sexuée et maintien des espèces",
    "subject": "SVT",
    "level": "college",
    "year": "4e",
    "content": "REPRODUCTION SEXUÉE\nElle fait intervenir deux cellules reproductrices (gamètes) : mâle et femelle.\nLa fécondation aboutit à une cellule-œuf qui se développe en nouvel individu.\nElle produit une grande diversité génétique.\n\nSTRATÉGIES DE REPRODUCTION\nChez les animaux : fécondation externe (poissons, amphibiens) ou interne (mammifères, oiseaux).\nChez les plantes à fleurs : pollinisation par le vent ou les insectes, puis fécondation.\n\nMAINTIEN DE L'ESPÈCE\nLes individus se reproduisent dans un milieu favorable ; les conditions du milieu influencent la réussite de la reproduction."
  },
  {
    "title": "4e · Diversification et évolution des êtres vivants",
    "subject": "SVT",
    "level": "college",
    "year": "4e",
    "content": "DIVERSITÉ DU VIVANT\nLes espèces actuelles et passées partagent des caractères communs.\nLes fossiles sont des traces d'êtres vivants disparus ; ils permettent de reconstituer l'histoire de la vie.\n\nPARENTÉ ET CLASSIFICATION\nLes liens de parenté se représentent par un arbre de parenté (ou phylogénétique).\nUn caractère partagé par plusieurs espèces descend d'un ancêtre commun.\n\nÉVOLUTION\nL'évolution est la modification des populations au cours du temps, liée à la biodiversité et à la sélection naturelle.\nUne innovation génétique (mutation) peut être transmise à la descendance."
  },
  {
    "title": "4e · Le système nerveux et les réflexes",
    "subject": "SVT",
    "level": "college",
    "year": "4e",
    "content": "LE SYSTÈME NERVEUX\nEncéphale (cerveau, cervelet, tronc cérébral), moelle épinière et nerfs.\nLe neurone est la cellule du système nerveux : il reçoit, transmet et analyse des messages nerveux sous forme de signaux électriques.\n\nLE RÉFLEXE\nRéaction rapide et involontaire à un stimulus.\nTrajet : récepteur → nerf sensitif → moelle épinière → nerf moteur → muscle effecteur.\nLe cerveau peut ensuite être informé.\n\nPROTECTION\nLe système nerveux est protégé par le crâne et la colonne vertébrale ; le liquide cérébro-spinal amortit les chocs."
  },
  {
    "title": "4e · Effort physique et système cardiovasculaire",
    "subject": "SVT",
    "level": "college",
    "year": "4e",
    "content": "ADAPTATION À L'EFFORT\nLors d'un effort physique, l'organisme a besoin de plus de dioxygène et de nutriments.\nLe rythme cardiaque et la fréquence respiratoire augmentent ; le sang est redistribué vers les muscles.\n\nPOUMONS ET CŒUR\nLes échanges gazeux augmentent dans les alvéoles pulmonaires.\nLe cœur, muscle, propulse plus vite le sang riche en dioxygène vers les muscles.\n\nEFFORT ET SANTÉ\nUn entraînement régulier améliore l'endurance et le fonctionnement cardiovasculaire.\nL'effort doit être adapté à ses capacités ; l'échauffement et la récupération sont essentiels."
  },
  {
    "title": "4e · La Terre et les risques géologiques",
    "subject": "SVT",
    "level": "college",
    "year": "4e",
    "content": "LA TERRE, UNE PLANÈTE ACTIVE\nLa Terre est composée de couches : croûte, manteau, noyau.\nLa tectonique des plaques explique la mobilité de la lithosphère et l'activité géologique.\n\nSÉISMES ET VOLCANS\nLes séismes et les volcans se concentrent aux frontières des plaques.\nIls sont des risques pour les populations.\n\nPRÉVENTION DES RISQUES\nSurveiller l'activité (sismographes, volcanologues), prévoir des constructions parasismiques, informer et protéger les populations.\nLe risque dépend de l'aléa et de la vulnérabilité des sociétés."
  },
  {
    "title": "4e · L'air, les molécules et les atomes",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "4e",
    "content": "L'AIR ET SES MOLÉCULES\nL'air est un mélange de gaz : diazote (environ 78 %), dioxygène (environ 21 %) et autres gaz (argon, dioxyde de carbone, vapeur d'eau).\nLes gaz sont constitués de molécules très espacées et mobiles.\n\nATOMES ET MOLÉCULES\nUn atome est la plus petite particule d'un élément chimique.\nUne molécule est formée d'atomes liés : H₂O (eau), CO₂ (dioxyde de carbone), O₂ (dioxygène).\nFormule chimique : indique la nature et le nombre d'atomes.\n\nMODÈLE PARTICULAIRE\nDans un corps pur, les molécules sont identiques ; dans un mélange, elles sont différentes."
  },
  {
    "title": "4e · Transformations chimiques et conservation",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "4e",
    "content": "TRANSFORMATION CHIMIQUE\nDes réactifs sont consommés et des produits sont formés.\nExemple : combustion du carbone : C + O₂ → CO₂.\n\nCONSERVATION DE LA MATIÈRE\nLors d'une réaction chimique, la masse des réactifs consommés est égale à la masse des produits formés.\nLe nombre d'atomes de chaque élément est conservé : il faut équilibrer l'équation.\n\nSIGNAUX D'UNE TRANSFORMATION\nDégagement de gaz, précipité, changement de couleur, dégagement de chaleur ou de lumière.\nTests : test du dioxyde de carbone à l'eau de chaux (elle se trouble)."
  },
  {
    "title": "4e · Électricité : tension et intensité",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "4e",
    "content": "TENSION ET INTENSITÉ\nTension électrique U en volts (V), mesurée avec un voltmètre branché en dérivation aux bornes du dipôle.\nIntensité I en ampères (A), mesurée avec un ampèremètre branché en série dans le circuit.\n\nLOIS DES CIRCUITS\nEn série : l'intensité est la même partout ; les tensions s'additionnent.\nEn dérivation : la tension est la même aux bornes de chaque branche ; les intensités s'additionnent.\n\nSÉCURITÉ ÉLECTRIQUE\nNe pas toucher des fils dénudés, ne pas court-circuiter un générateur, utiliser des fusibles et disjoncteurs.\nLe corps humain est conducteur : danger d'électrisation."
  },
  {
    "title": "4e · Mouvement, vitesse et sécurité routière",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "4e",
    "content": "DÉCRIRE UN MOUVEMENT\nUn mouvement se décrit par rapport à un référentiel.\nTrajectoire : rectiligne, circulaire, curviligne.\nVitesse : v = d / t (m/s ou km/h) ; 1 m/s = 3,6 km/h.\n\nMOUVEMENT UNIFORME\nLa vitesse est constante et la trajectoire est une droite : mouvement rectiligne uniforme.\n\nSÉCURITÉ ROUTIÈRE\nLa distance d'arrêt = distance de réaction + distance de freinage.\nElle augmente avec la vitesse et dépend de l'état du conducteur (alcool, fatigue, téléphone) et de la chaussée.\nRespecter les limitations et les distances de sécurité."
  },
  {
    "title": "4e · Énergies et transformations",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "4e",
    "content": "FORMES D'ÉNERGIE\nÉnergie cinétique (liée au mouvement), énergie potentielle (liée à la position), énergie électrique, thermique, chimique, lumineuse.\n\nCONSERVATION ET TRANSFORMATION\nL'énergie ne se crée pas et ne se perd pas : elle se transforme d'une forme en une autre.\nUne chaîne énergétique représente les conversions successives (ex. : centrale hydraulique : énergie mécanique → électrique).\n\nSOURCES ET ÉCONOMIES\nSources renouvelables (solaire, éolien, hydraulique, biomasse) et non renouvelables (pétrole, gaz, charbon, uranium).\nÉconomiser l'énergie réduit les émissions de gaz à effet de serre et préserve les ressources."
  },
  {
    "title": "4e · Cahier des charges et conception",
    "subject": "Technologie",
    "level": "college",
    "year": "4e",
    "content": "LE CAHIER DES CHARGES\nDocument qui définit le besoin, les fonctions à assurer, les contraintes (coût, sécurité, environnement, délais) et les critères d'évaluation.\nIl guide la conception d'un objet technique.\n\nDÉMARCHE DE CONCEPTION\nAnalyser le besoin → rechercher des solutions → choisir une solution → modéliser/fabriquer un prototype → tester → améliorer.\nLe prototypage rapide (impression 3D, maquette) permet de vérifier les choix.\n\nCONTRAINTES\nBudget, matériaux disponibles, ergonomie, esthétique, développement durable, normes de sécurité."
  },
  {
    "title": "4e · Matériaux et procédés de fabrication",
    "subject": "Technologie",
    "level": "college",
    "year": "4e",
    "content": "MATÉRIAUX\nMétaux, plastiques, bois, verre, céramiques, composites, textiles.\nOn les choisit selon leurs propriétés : résistance, masse, dureté, conductivité, recyclabilité, coût.\n\nPROCÉDÉS DE FABRICATION\nDécoupe, perçage, pliage, moulage, assemblage, soudage, impression 3D, usinage.\nLe choix du procédé dépend du matériau, de la forme et de la quantité à produire.\n\nÉCO-CONCEPTION\nRéduire la consommation de matière et d'énergie, faciliter le recyclage, allonger la durée de vie des produits."
  },
  {
    "title": "4e · Automatismes et programmation avancée",
    "subject": "Technologie",
    "level": "college",
    "year": "4e",
    "content": "PROGRAMME ET VARIABLES\nUn programme est une suite d'instructions exécutées par une machine.\nUne variable stocke une valeur qui peut changer (compteur, position, capteur...).\n\nSTRUCTURES DE CONTRÔLE\nCondition : si ... alors ... sinon ...\nBoucle conditionnelle : tant que ...\nBoucle de répétition : répéter ... fois.\nOpérateurs logiques : ET, OU, NON.\n\nCAPTEURS, ACTIONNEURS ET SIMULATION\nLe programme lit les capteurs, traite l'information et commande les actionneurs.\nOn peut simuler le comportement du système avant de le fabriquer."
  },
  {
    "title": "4e · Réseaux et objets connectés",
    "subject": "Technologie",
    "level": "college",
    "year": "4e",
    "content": "RÉSEAU LOCAL\nUn réseau permet à des appareils de communiquer : box, routeur, Wi-Fi, câble Ethernet.\nChaque appareil possède une adresse IP pour être identifié.\n\nINTERNET ET OBJETS CONNECTÉS\nInternet relie des réseaux du monde entier.\nUn objet connecté capte des données, les envoie par un réseau et peut recevoir des commandes (application, cloud).\n\nSÉCURITÉ DES DONNÉES\nProtéger ses comptes par des mots de passe forts, mettre à jour ses appareils, ne pas partager ses données personnelles à tort.\nLes objets connectés doivent aussi être sécurisés pour éviter les intrusions."
  },
  {
    "title": "4e · Le corps et l'espace",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "4e",
    "content": "LE CORPS COMME MATÉRIAU\nLe corps de l'artiste peut devenir sujet et matériau de l'œuvre : geste, posture, mouvement, présence.\nLa performance met en scène une action devant un public, souvent unique et éphémère.\n\nLE CORPS DANS L'ESPACE\nLa position du corps dans un espace (sol, mur, volume) crée des relations de tension, d'équilibre ou de contraste.\nLa photographie et la vidéo gardent la trace de ces actions."
  },
  {
    "title": "4e · La narration visuelle",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "4e",
    "content": "RACONTER PAR L'IMAGE\nUne image ou une suite d'images peut raconter une histoire : bande dessinée, photoroman, storyboard, vidéo.\nLa narration visuelle utilise le cadrage, le rythme et la mise en page.\n\nTEMPS ET SÉQUENCE\nLa case, la vignette, le plan et l'enchaînement organisent le temps.\nLes ellipses laissent le spectateur imaginer ce qui se passe entre deux images.\nLe texte (bulles, légendes, cartons) complète l'image."
  },
  {
    "title": "4e · Lumière et ombre dans l'espace",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "4e",
    "content": "LA LUMIÈRE COMME MATÉRIAU\nLa lumière peut être utilisée pour créer des formes, des ambiances ou des illusions.\nProjections, néons, vitraux, ombres chinoises transforment l'espace.\n\nOMBRE ET VOLUME\nL'ombre donne l'impression de volume et de profondeur.\nL'ombre portée ou projetée peut devenir une œuvre à part entière.\n\nINSTALLATION\nDans une installation, la lumière et l'obscurité organisent le parcours du spectateur et modifient sa perception de l'espace."
  },
  {
    "title": "4e · Déformation, stylisation et abstraction",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "4e",
    "content": "DÉFORMER ET STYLISER\nDéformer, c'est modifier les proportions ou les formes réelles pour exprimer une idée ou un sentiment.\nStyliser, c'est simplifier les formes pour les rendre plus expressives (art primitif, arts décoratifs, affiche).\n\nABSTRAIRE\nL'abstraction ne représente pas le monde réel : elle utilise formes, couleurs et matières pour elles-mêmes.\nKandinsky, Mondrian, Delaunay...\n\nEFFETS EXPRESSIFS\nLa déformation peut créer l'étrangeté, l'humour, le mouvement ou l'émotion."
  },
  {
    "title": "4e · Le jazz et le blues",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "4e",
    "content": "ORIGINES\nNés aux États-Unis au début du XXe siècle, dans le sud, à partir des traditions afro-américaines (work songs, spirituals, blues).\nLe blues exprime la douleur et la mélancolie ; il suit souvent une grille de 12 mesures.\n\nCARACTÉRISTIQUES DU JAZZ\nImprovisation, swing (rythme ternaire), syncopes, blue notes, instruments (trompette, saxophone, piano, contrebasse, batterie).\nFormes : ragtime, dixieland, swing, be-bop, cool jazz...\nArtistes : Louis Armstrong, Duke Ellington, Miles Davis."
  },
  {
    "title": "4e · Musique classique et orchestre",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "4e",
    "content": "L'ORCHESTRE SYMPHONIQUE\nIl réunit les cordes, les bois, les cuivres et les percussions.\nLe chef d'orchestre coordonne les musiciens et interprète l'œuvre.\n\nFORMES INSTRUMENTALES\nLa symphonie (œuvre pour orchestre en plusieurs mouvements), le concerto (soliste et orchestre), la sonate, le quatuor à cordes.\nCompositeurs : Bach, Mozart, Beethoven, Berlioz, Debussy...\n\nPÉRIODES\nBaroque (XVIIe–début XVIIIe), classique (XVIIIe), romantique (XIXe), moderne et contemporaine."
  },
  {
    "title": "4e · Le rock et la chanson engagée",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "4e",
    "content": "LE ROCK\nNé aux États-Unis dans les années 1950 (rock 'n' roll), puis développé en Grande-Bretagne (Beatles, Rolling Stones).\nCaractéristiques : guitare électrique, basse, batterie, rythme binaire, énergie, amplification.\nSous-genres : hard rock, punk, metal, grunge...\n\nLA CHANSON ENGAGÉE\nUne chanson dont le texte défend une cause (paix, liberté, écologie, égalité).\nElle utilise des procédés d'argumentation : répétitions, images, apostrophes, appels à l'action.\nExemples : chansons contre la guerre, pour les droits civiques."
  },
  {
    "title": "4e · Paysage sonore et création numérique",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "4e",
    "content": "LE PAYSAGE SONORE\nEnsemble des sons qui composent un environnement : sons naturels, humains, urbains, industriels.\nOn peut l'écouter, le décrire, le enregistrer et le transformer.\n\nMAO ET CRÉATION NUMÉRIQUE\nLa musique assistée par ordinateur (MAO) permet d'enregistrer, de monter, de mixer et de créer des sons.\nÉchantillonnage (sampling), boucles, effets (réverbération, écho, distorsion).\n\nBRUITAGE ET MONTAGE\nLe montage sonore associe des sons pour créer une ambiance, raconter une histoire ou illustrer une image."
  },
  {
    "title": "4e · Sports collectifs : tactique et placement",
    "subject": "EPS",
    "level": "college",
    "year": "4e",
    "content": "ATTAQUER ET DÉFENDRE\nEn attaque, il faut progresser vers la cible, se démarquer, passer et créer des espaces.\nEn défense, il faut gêner l'adversaire, marquer, protéger la cible et récupérer le ballon.\n\nSE PLACER ET COMMUNIQUER\nOccuper l'espace, anticiper, appeler le ballon, communiquer avec ses partenaires.\nRespecter les rôles et les règles.\n\nTECHNIQUE ET TACTIQUE\nContrôle, passe, tir, dribble ; choix tactiques selon la situation de jeu.\nL'esprit collectif et le fair-play sont essentiels."
  },
  {
    "title": "4e · Course d'orientation",
    "subject": "EPS",
    "level": "college",
    "year": "4e",
    "content": "LIRE UNE CARTE\nUne carte d'orientation représente le terrain, les chemins, les reliefs et des points remarquables.\nElle est orientée avec une boussole : le Nord de la carte correspond au Nord magnétique.\n\nTROUVER DES BALISES\nLes balises sont placées sur des points précis de la carte.\nOn choisit un itinéraire, on s'oriente avec la boussole et on pointe sa carte.\n\nSTRATÉGIE\nChoisir un parcours adapté à son niveau, anticiper, gérer son temps et son effort, rester dans la zone autorisée."
  },
  {
    "title": "4e · Acrosport et expression corporelle",
    "subject": "EPS",
    "level": "college",
    "year": "4e",
    "content": "L'ACROSPORT\nDiscipline qui associe acrobaties, équilibres et figures collectives, souvent portées par des partenaires.\nRôles : porteur, voltigeur, pareur.\n\nSÉCURITÉ\nLes portés doivent être réalisés avec des appuis sûrs, sur un sol adapté, avec un pareur.\nRespecter l'ordre des montages et des démontages.\n\nEXPRESSION ET SYNCHRONISATION\nLes figures sont enchaînées avec musique, en rythme et de façon coordonnée.\nL'esthétique, la tenue et la précision des figures sont évaluées."
  },
  {
    "title": "3e · Le récit autobiographique",
    "subject": "Français",
    "level": "college",
    "year": "3e",
    "content": "L'AUTOBIOGRAPHIE\nRécit rétrospectif où l'auteur raconte sa propre vie.\nPacte autobiographique : identité entre l'auteur, le narrateur et le personnage principal.\n\nCARACTÉRISTIQUES\nÉcrit à la première personne, avec un narrateur adulte qui se souvient de l'enfant ou de l'adolescent qu'il était.\nDouble énonciation : le « je » passé et le « je » présent qui commente.\nEnjeu : se connaître, se justifier, laisser une trace, expliquer son parcours.\nAuteurs : Rousseau (Les Confessions), Annie Ernaux, Nathalie Sarraute, Romain Gary."
  },
  {
    "title": "3e · La poésie engagée",
    "subject": "Français",
    "level": "college",
    "year": "3e",
    "content": "LA POÉSIE ENGAGÉE\nLe poète met son art au service d'une cause : liberté, justice, paix, résistance, dénonciation de l'oppression.\nLe « je » lyrique rejoint souvent un « nous » collectif.\n\nPROCÉDÉS\nImages fortes, métaphores, personnifications, antithèses, anaphores, rythmes, jeux sur les sonorités.\nLa poésie peut aussi utiliser l'ironie ou la dérision.\n\nEXEMPLES\nLes poètes de la Résistance (Aragon, Éluard, Desnos), la négritude (Césaire, Senghor), la poésie contre la guerre."
  },
  {
    "title": "3e · Théâtre : comédie sociale et tragédie moderne",
    "subject": "Français",
    "level": "college",
    "year": "3e",
    "content": "LA COMÉDIE SOCIALE\nElle met en scène les ridicules, les défauts et les tensions d'une société.\nProcédés : quiproquo, jeu sur les mots, contrastes entre les personnages, ironie.\n\nLA TRAGÉDIE MODERNE\nElle conserve la fatalité et l'angoisse tragique mais s'éloigne des règles classiques.\nPersonnages ordinaires, sujets contemporains, liberté de mise en scène.\n\nLE TEXTE ET LA SCÈNE\nDidascalies, répliques, monologue, aparté, stichomythie.\nLa mise en scène (décor, costumes, jeu) donne sens au texte."
  },
  {
    "title": "3e · Nouvelle réaliste et récit policier",
    "subject": "Français",
    "level": "college",
    "year": "3e",
    "content": "LA NOUVELLE\nRécit bref, souvent centré sur une chute ou un retournement final.\nLe réalisme vise à donner l'illusion du vrai (lieux, dates, descriptions précises).\n\nLE RÉCIT POLICIER\nEnquête autour d'un crime, indices, suspects, détective.\nSuspense et fausses pistes maintiennent l'intérêt.\nNarrateur témoin ou enquêteur ; point de vue limité.\n\nLA CHUTE\nLe dénouement surprend le lecteur et donne un nouveau sens à tout le récit."
  },
  {
    "title": "3e · Argumenter : thèse, arguments et exemples",
    "subject": "Français",
    "level": "college",
    "year": "3e",
    "content": "STRUCTURE DE L'ARGUMENTATION\nThèse (idée défendue) → arguments (raisons) → exemples → conclusion.\n\nTYPES D'ARGUMENTS\nArgument logique, argument de valeur, argument d'autorité, argument par l'exemple, par les conséquences.\n\nPROCÉDÉS DE PERSUASION\nConvaincre : s'adresser à la raison (logique, faits, chiffres).\nPersuader : s'adresser aux émotions (pathétique, appel à la solidarité, questions rhétoriques).\n\nFORME\nLa lettre ouverte, le discours, l'essai, l'article de presse, le pamphlet."
  },
  {
    "title": "3e · Temps du récit et subjonctif",
    "subject": "Français",
    "level": "college",
    "year": "3e",
    "content": "VALEURS DES TEMPS DU RÉCIT\nImparfait : arrière-plan, descriptions, habitudes.\nPassé simple : actions ponctuelles et achevées (premier plan).\nPlus-que-parfait : action antérieure à une autre action passée.\n\nSUBJONCTIF PRÉSENT\nAprès « que » exprimant le souhait, le doute, l'obligation, l'émotion, le but.\nFormation : radical de « ils » au présent + -e, -es, -e, -ions, -iez, -ent.\nEx. : il faut que je fasse, que nous allions, que tu sois.\n\nDISCOURS RAPPORTÉ\nLe passage du discours direct au discours indirect modifie pronoms et temps."
  },
  {
    "title": "3e · Racines carrées et puissances",
    "subject": "Mathématiques",
    "level": "college",
    "year": "3e",
    "content": "RACINE CARRÉE\nLa racine carrée d'un nombre positif a est le nombre positif dont le carré vaut a : (√a)² = a.\n√(a × b) = √a × √b ; √(a / b) = √a / √b (b > 0).\nEx. : √36 = 6 ; √12 = 2√3.\n\nPUISSANCES\naᵐ × aⁿ = aᵐ⁺ⁿ ; aᵐ / aⁿ = aᵐ⁻ⁿ ; (aᵐ)ⁿ = aᵐⁿ.\nPuissances de 10 et notation scientifique : a × 10ⁿ avec 1 ≤ a < 10.\n\nCALCULER AVEC DES RACINES\nOn simplifie la racine puis on additionne les termes semblables : 2√3 + 5√3 = 7√3."
  },
  {
    "title": "3e · Équations, inéquations et calcul littéral",
    "subject": "Mathématiques",
    "level": "college",
    "year": "3e",
    "content": "DÉVELOPPER, FACTORISER\n(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².\nFactoriser : ka + kb = k(a + b).\n\nÉQUATIONS\nRésoudre une équation produit : A × B = 0 → A = 0 ou B = 0.\nÉquation du type ax + b = 0 → x = −b/a.\n\nINÉQUATIONS\nOn isole l'inconnue ; on change le sens de l'inégalité quand on multiplie ou divise par un négatif.\nReprésentation des solutions sur une droite graduée."
  },
  {
    "title": "3e · Pythagore et trigonométrie",
    "subject": "Mathématiques",
    "level": "college",
    "year": "3e",
    "content": "PYTHAGORE\nDans un triangle rectangle : hypoténuse² = somme des carrés des deux autres côtés.\nRéciproque : si l'égalité est vérifiée, le triangle est rectangle.\n\nTRIGONOMÉTRIE\ncos(angle) = adjacent / hypoténuse\nsin(angle) = opposé / hypoténuse\ntan(angle) = opposé / adjacent\nMoyen mnémotechnique : SOH CAH TOA.\nRelations : cos² + sin² = 1 ; tan = sin / cos.\n\nCALCULER\nPour trouver un côté : utiliser la relation adaptée. Pour un angle : utiliser arccos, arcsin ou arctan (calculatrice en degrés)."
  },
  {
    "title": "3e · Thalès et homothétie",
    "subject": "Mathématiques",
    "level": "college",
    "year": "3e",
    "content": "THÉORÈME DE THALÈS\nSi deux droites parallèles coupent deux droites sécantes, les triangles formés sont en configuration de Thalès :\nAB'/AB = AC'/AC = B'C'/BC.\n\nRÉCIPROQUE\nSi les points sont alignés dans le même ordre et si les rapports sont égaux, alors les droites sont parallèles.\n\nHOMOTHÉTIE\nTransformation qui agrandit ou réduit une figure à partir d'un centre et d'un rapport k.\nSi k > 1 : agrandissement ; si 0 < k < 1 : réduction ; si k < 0 : symétrie par rapport au centre.\nLes longueurs sont multipliées par |k|, les aires par k²."
  },
  {
    "title": "3e · Fonctions linéaires et affines",
    "subject": "Mathématiques",
    "level": "college",
    "year": "3e",
    "content": "NOTION DE FONCTION\nUne fonction associe à un nombre x un unique nombre f(x).\nOn peut la représenter par un tableau, une formule ou un graphique.\n\nFONCTION LINÉAIRE\nf(x) = ax : droite passant par l'origine.\na est le coefficient directeur ; si a > 0, f est croissante ; si a < 0, décroissante.\n\nFONCTION AFFINE\nf(x) = ax + b : droite d'ordonnée à l'origine b.\nEx. : f(x) = 2x + 3.\nPour calculer a à partir de deux points : a = (yB − yA)/(xB − xA)."
  },
  {
    "title": "3e · Statistiques et probabilités",
    "subject": "Mathématiques",
    "level": "college",
    "year": "3e",
    "content": "STATISTIQUES\nMoyenne = somme des valeurs ÷ effectif total.\nMoyenne pondérée : (somme valeur × effectif) ÷ effectif total.\nMédiane : valeur qui partage la série en deux effectifs égaux.\nÉtendue = valeur maximale − valeur minimale.\nQuartiles : Q1 et Q3 ; écart interquartile = Q3 − Q1.\n\nPROBABILITÉS\nP(A) = nombre de cas favorables ÷ nombre de cas possibles (équiprobabilité).\n0 ≤ P(A) ≤ 1 ; P(contraire de A) = 1 − P(A).\nArbre de probabilités : on multiplie le long des branches, on additionne les chemins."
  },
  {
    "title": "3e · La Première Guerre mondiale",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "3e",
    "content": "1914–1918 : UNE GUERRE TOTALE\nCauses : nationalismes, alliances (Triple-Entente / Triple-Alliance), course aux armements.\n28 juin 1914 : attentat de Sarajevo ; guerre déclenchée en août 1914.\n\nGRANDES PHASES\nGuerre de mouvement (1914), guerre de tranchées (1915–1917), 1917 : États-Unis entrent en guerre, révolutions russes.\n11 novembre 1918 : armistice. Traité de Versailles (1919) : l'Allemagne jugée responsable.\n\nVIOLENCES ET CONSÉQUENCES\nBombardements, gaz, tranchées, morts massifs (environ 10 millions), gueules cassées.\nMobilisation des civils et des économies (usines, emprunts, propagande).\nFemmes au travail ; bouleversement de l'ordre mondial."
  },
  {
    "title": "3e · L'entre-deux-guerres et les totalitarismes",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "3e",
    "content": "LA CRISE DES ANNÉES 1930\nKrach boursier de Wall Street (1929) → crise économique mondiale, chômage et misère.\nMontée des extrêmes en Europe.\n\nLES TOTALITARISMES\nNazisme en Allemagne (Hitler arrive au pouvoir en 1933) : racisme, antisémitisme, propagande, terreur.\nStalinisme en URSS : dictature de Staline, collectivisation, purges, goulags.\nFascisme en Italie (Mussolini, 1922).\n\nEN FRANCE\nCrise et tensions politiques ; Front populaire (1936) avec Léon Blum : congés payés, réformes sociales.\nMontée des tensions internationales → Seconde Guerre mondiale."
  },
  {
    "title": "3e · La Seconde Guerre mondiale et la Shoah",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "3e",
    "content": "1939–1945 : LE CONFLIT\n1er septembre 1939 : invasion de la Pologne. 1940 : défaite française, appel du 18 juin de De Gaulle, régime de Vichy.\n1941 : opération Barbarossa, Pearl Harbor. 1942–1943 : Stalingrad, Midway, El Alamein.\n6 juin 1944 : débarquement de Normandie. 8 mai 1945 : capitulation allemande ; septembre 1945 : capitulation japonaise (Hiroshima, Nagasaki).\n\nLA SHOAH\nGénocide organisé par l'Allemagne nazie contre les Juifs d'Europe : environ 6 millions de victimes.\nCamps de concentration et d'extermination (Auschwitz, Sobibor...), ghettos, fusillades.\nRésistances et Justes qui ont protégé des Juifs."
  },
  {
    "title": "3e · Guerre froide et décolonisation",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "3e",
    "content": "LA GUERRE FROIDE (1947–1991)\nAffrontement indirect entre les États-Unis et l'URSS sans conflit direct.\n1947 : doctrine Truman et plan Marshall. 1948–1949 : blocus de Berlin. 1961 : mur de Berlin. 1962 : crise des missiles de Cuba.\n1989 : chute du mur ; 1991 : fin de l'URSS.\n\nLA DÉCOLONISATION\nAprès 1945, les empires coloniaux s'effondrent.\n1947 : indépendance de l'Inde ; 1954 : accords de Genève (Indochine) ; 1956 : Maroc et Tunisie ; 1960 : année de l'Afrique.\nGuerre d'Algérie (1954–1962), accords d'Évian.\nConférence de Bandung (1955) : affirmation des pays non alignés."
  },
  {
    "title": "3e · La Ve République et l'Europe",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "3e",
    "content": "LA Ve RÉPUBLIQUE\nFondée en 1958 par Charles de Gaulle (Constitution de la Ve République).\nLe président de la République a un rôle central (chef de l'État, chef des armées, peut dissoudre l'Assemblée).\nLe Premier ministre dirige le gouvernement ; le Parlement vote les lois.\nRévisions : élection du président au suffrage universel direct (1962), décentralisation (1982), quinquennat (2000).\n\nLA CONSTRUCTION EUROPÉENNE\n1951 : CECA ; 1957 : traité de Rome (CEE) ; 1992 : traité de Maastricht (UE) ; 2002 : euro.\nÉlargissements successifs et valeurs démocratiques."
  },
  {
    "title": "3e · La France et l'Union européenne : territoires",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "3e",
    "content": "LA FRANCE DANS L'UE\nLa France est un territoire métropolitain et ultramarin (DROM).\nElle appartient à l'Union européenne et à la zone euro ; elle est membre de l'espace Schengen.\n\nAMÉNAGEMENTS\nLes métropoles (Paris, Lyon, Marseille...) concentrent les activités et les transports.\nLignes à grande vitesse, grands ports, aéroports, zones d'activités.\nLes littoraux et les frontières sont des espaces dynamiques mais fragiles.\n\nINÉGALITÉS\nInégalités entre métropoles et espaces ruraux ou périphériques.\nDisparités entre régions et territoires ultramarins."
  },
  {
    "title": "3e · La France dans le monde et la mondialisation",
    "subject": "Histoire-Géographie",
    "level": "college",
    "year": "3e",
    "content": "LA FRANCE, PUISSANCE MONDIALE\nMembre permanent du Conseil de sécurité de l'ONU, de l'OTAN et de l'UE.\nArme nucléaire, diplomatie active, réseau culturel (Alliances françaises, Institut français), langue française dans le monde.\n\nRAYONNEMENT INTERNATIONAL\nFirmes transnationales, tourisme (1re destination mondiale), DROM et espaces maritimes (ZEE).\nTourisme et patrimoine, exportations agricoles et industrielles.\n\nDÉFIS\nConcurrence internationale, dépendance énergétique, inégalités, changement climatique, influence culturelle à préserver."
  },
  {
    "title": "3e · Droits et devoirs du citoyen",
    "subject": "EMC",
    "level": "college",
    "year": "3e",
    "content": "LA NATIONALITÉ\nElle s'acquiert par la filiation (droit du sang), la naissance en France (droit du sol sous conditions) ou la naturalisation.\nLe citoyen français possède des droits civils et politiques.\n\nDROITS DU CITOYEN\nVoter, être élu, s'exprimer, se réunir, circuler, être protégé par la loi.\nDroits sociaux : éducation, santé, protection sociale.\n\nDEVOIRS DU CITOYEN\nRespecter la loi et les droits d'autrui, payer ses impôts, participer à la défense, protéger l'environnement.\nLe civisme consiste à agir pour le bien commun."
  },
  {
    "title": "3e · Institutions de la Ve République",
    "subject": "EMC",
    "level": "college",
    "year": "3e",
    "content": "SÉPARATION DES POUVOIRS\nPouvoir exécutif : président de la République et Premier ministre.\nPouvoir législatif : Parlement (Assemblée nationale et Sénat) qui vote les lois.\nPouvoir judiciaire : indépendant, rend la justice.\n\nLE PRÉSIDENT DE LA RÉPUBLIQUE\nÉlu pour 5 ans au suffrage universel direct. Il nomme le Premier ministre, peut dissoudre l'Assemblée nationale, commande les armées.\n\nCONSEIL CONSTITUTIONNEL\nVérifie la conformité des lois à la Constitution. Il protège les droits et libertés constitutionnels."
  },
  {
    "title": "3e · Défense nationale et sécurité collective",
    "subject": "EMC",
    "level": "college",
    "year": "3e",
    "content": "LA DÉFENSE NATIONALE\nElle a pour mission de protéger le territoire, les citoyens et les intérêts de la France.\nArmée professionnelle depuis 1996 ; réserve militaire ; Journée défense et citoyenneté (JDC).\n\nFORMES DE DÉFENSE\nDéfense militaire, économique, civile (protection des populations), culturelle.\nLe renseignement et la cybersécurité sont devenus essentiels.\n\nSÉCURITÉ COLLECTIVE\nONU (maintien de la paix), OTAN, Union européenne.\nMenaces actuelles : terrorisme, cyberattaques, prolifération, crises sanitaires et environnementales."
  },
  {
    "title": "3e · Lutte contre les discriminations et le racisme",
    "subject": "EMC",
    "level": "college",
    "year": "3e",
    "content": "DISCRIMINATIONS\nTraiter différemment une personne en raison de son origine, de son sexe, de sa religion, de son handicap, de son orientation sexuelle...\nElles sont interdites par la loi (Code pénal).\n\nPRÉJUGÉS ET STÉRÉOTYPES\nUn préjugé est une opinion toute faite ; un stéréotype est une image simplifiée d'un groupe.\nIls peuvent conduire à la discrimination, au racisme ou au harcèlement.\n\nLUTTER\nConnaître la loi, dénoncer les faits, soutenir les victimes, éduquer et débattre.\nLes associations et les institutions (Défenseur des droits) jouent un rôle."
  },
  {
    "title": "3e · Present perfect et for/since",
    "subject": "Anglais",
    "level": "college",
    "year": "3e",
    "content": "PRESENT PERFECT\nhave/has + participe passé.\nAction passée avec un lien dans le présent, expérience de vie, action récente.\nI have visited London. She has just finished.\n\nFOR ET SINCE\nsince + point de départ (since 2020, since Monday).\nfor + durée (for two years, for three days).\nI have lived here for five years / since 2019.\n\nEVER, NEVER, ALREADY, YET, JUST\nHave you ever been to Spain? I have never seen this film.\nI have already done my homework. I haven't finished yet."
  },
  {
    "title": "3e · Past simple, past perfect et récit",
    "subject": "Anglais",
    "level": "college",
    "year": "3e",
    "content": "PAST SIMPLE\nAction passée terminée. Marqueurs : yesterday, last week, ago, in 2010.\n\nPAST PERFECT\nhad + participe passé : action antérieure à une autre action passée.\nWhen I arrived, she had already left.\nUtilisé dans les récits au passé, avec when, while, because.\n\nCONCORDANCE\nDans un récit, on utilise le past simple pour le premier plan et le past perfect pour l'arrière-plan antérieur.\nWhile indique une action en cours (past continuous)."
  },
  {
    "title": "3e · La voix passive",
    "subject": "Anglais",
    "level": "college",
    "year": "3e",
    "content": "FORMATION\nbe (conjugué au temps voulu) + participe passé.\nLe complément d'agent est introduit par « by ».\n\nEXEMPLES\nThe cake is made by my mother. (présent)\nThe book was written by J.K. Rowling. (past simple)\nThe house has been built. (present perfect)\n\nEMPLOI\nOn utilise le passif quand ce qui compte est l'action ou l'objet, plus que l'agent.\nThe thief was arrested (by the police)."
  },
  {
    "title": "3e · Le discours indirect",
    "subject": "Anglais",
    "level": "college",
    "year": "3e",
    "content": "REPORTED SPEECH\nOn rapporte les paroles de quelqu'un après un verbe comme say, tell, ask.\nLes temps reculent d'un cran (backshift) : present → past, will → would, can → could, past simple → past perfect.\n\nCHANGEMENTS\nPronoms et marqueurs de temps changent : I → he/she, today → that day, tomorrow → the next day.\nHe said: « I am tired. » → He said he was tired.\nShe asked: « Where do you live? » → She asked where I lived.\n\nQUESTIONS ET ORDRES\nQuestions indirectes : ordre de phrase affirmative (sujet + verbe).\nOrdres : tell someone to do something."
  },
  {
    "title": "3e · Modaux et hypothèses",
    "subject": "Anglais",
    "level": "college",
    "year": "3e",
    "content": "MODAUX\ncan (capacité, permission), must (obligation), mustn't (interdiction), should (conseil), may/might/could (possibilité).\n\nHYPOTHÈSE TYPE 1\nIf + présent simple, will + base verbale : If it rains, I will stay home.\n\nHYPOTHÈSE TYPE 2\nIf + past simple, would + base verbale : If I had more time, I would learn guitar.\nIf I were you, I would apologize.\n\nEXPRIMER UN CONSEIL OU UNE PROBABILITÉ\nYou should revise. He might be at home (peut-être). He must be tired (sûrement)."
  },
  {
    "title": "3e · Orientation et métiers",
    "subject": "Anglais",
    "level": "college",
    "year": "3e",
    "content": "PARLER DE SON AVENIR\nI want to become a... ; I would like to work in... ; I am interested in...\nI am good at... / I am not good at...\n\nMÉTIERS ET QUALITÉS\nJobs : engineer, doctor, teacher, lawyer, scientist, developer, nurse, journalist...\nQualities : hard-working, patient, creative, organized, helpful, confident.\n\nÉCOLE ET ORIENTATION\nGo to university, take an exam, pass / fail an exam, apply for a job, an interview.\nEn français : « J'aimerais travailler dans la santé » → I would like to work in healthcare."
  },
  {
    "title": "3e · Diversité et stabilité génétique",
    "subject": "SVT",
    "level": "college",
    "year": "3e",
    "content": "INFORMATION GÉNÉTIQUE\nL'ADN, contenu dans les chromosomes du noyau, porte l'information génétique.\nUn gène est une portion d'ADN qui détermine un caractère.\nLes allèles sont les différentes versions possibles d'un gène.\n\nDIVERSITÉ GÉNÉTIQUE\nChaque individu possède une combinaison unique d'allèles (sauf jumeaux monozygotes).\nOrigine : brassage génétique lors de la reproduction sexuée et mutations.\nLes mutations sont des modifications de la séquence de l'ADN ; elles peuvent être à l'origine de nouvelles versions de gènes.\n\nSTABILITÉ\nMalgré la diversité, l'information génétique est transmise de façon stable au cours des générations."
  },
  {
    "title": "3e · Reproduction sexuée et hérédité",
    "subject": "SVT",
    "level": "college",
    "year": "3e",
    "content": "GAMÈTES ET FÉCONDATION\nCellules reproductrices : spermatozoïde (mâle) et ovule (femelle), portant chacun 23 chromosomes chez l'humain.\nLa fécondation rétablit le nombre de chromosomes de l'espèce : 46 chromosomes (23 paires).\n\nGÉNOTYPE ET PHÉNOTYPE\nGénotype : l'ensemble des allèles d'un individu.\nPhénotype : l'ensemble de ses caractères observables.\nUn allèle dominant s'exprime même à l'état hétérozygote ; un allèle récessif ne s'exprime qu'à l'état homozygote.\n\nÉCHIQUIER DE CROISEMENT\nIl permet de prévoir les proportions de génotypes et de phénotypes de la descendance."
  },
  {
    "title": "3e · Le système immunitaire et les vaccins",
    "subject": "SVT",
    "level": "college",
    "year": "3e",
    "content": "LES DÉFENSES DE L'ORGANISME\nBarrières naturelles : peau, muqueuses, cils.\nRéponse immunitaire innée : phagocytose par les phagocytes (rapide, non spécifique).\nRéponse immunitaire adaptative : lymphocytes B et T, production d'anticorps spécifiques (plus lente, mémoire immunitaire).\n\nVACCINATION\nUn vaccin contient un antigène inoffensif (microbe atténué ou fragment) qui déclenche la production d'anticorps et de cellules mémoire.\nLors d'une rencontre ultérieure avec le microbe, la réponse est plus rapide et efficace.\n\nVIH ET SIDA\nLe VIH détruit les lymphocytes T4 et affaiblit le système immunitaire ; le SIDA est le stade avancé de l'infection."
  },
  {
    "title": "3e · Nutrition des végétaux et photosynthèse",
    "subject": "SVT",
    "level": "college",
    "year": "3e",
    "content": "LA PLANTE AUTOTROPHE\nLes végétaux chlorophylliens fabriquent leur matière organique à partir de matière minérale.\nBesoins : eau, sels minéraux (racines), dioxyde de carbone (feuilles), lumière.\n\nPHOTOSYNTHÈSE\nDans les chloroplastes, grâce à la chlorophylle et à l'énergie lumineuse :\n6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.\nElle produit de la matière organique (glucose, amidon) et libère du dioxygène.\n\nÉCHANGES AVEC LE MILIEU\nLes racines absorbent l'eau et les sels minéraux ; les feuilles échangent les gaz avec l'air.\nLes stomates permettent les échanges gazeux."
  },
  {
    "title": "3e · Planète Terre et activités humaines",
    "subject": "SVT",
    "level": "college",
    "year": "3e",
    "content": "RESSOURCES NATURELLES\nRessources renouvelables (eau, biomasse, énergie solaire) et non renouvelables (pétrole, charbon, minerais).\nL'exploitation des ressources modifie les milieux.\n\nIMPACTS DES ACTIVITÉS HUMAINES\nChangement climatique, pollution, destruction des habitats, perte de biodiversité, épuisement des ressources.\nLes sociétés humaines sont vulnérables aux risques naturels et environnementaux.\n\nDÉVELOPPEMENT DURABLE\nRépondre aux besoins du présent sans compromettre ceux des générations futures.\nActions : économies d'énergie, énergies renouvelables, recyclage, protection des écosystèmes, éducation."
  },
  {
    "title": "3e · Atomes, ions et molécules",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "3e",
    "content": "L'ATOME\nUn atome est constitué d'un noyau (protons + neutrons) et d'électrons en mouvement autour.\nUn atome est électriquement neutre : nombre de protons = nombre d'électrons.\nNuméro atomique Z = nombre de protons.\n\nIONS\nUn ion monoatomique est un atome qui a perdu ou gagné des électrons.\nCation (positif) : perte d'électrons (Na⁺, Ca²⁺). Anion (négatif) : gain d'électrons (Cl⁻, O²⁻).\n\nMOLÉCULES ET FORMULES\nUne molécule est formée d'atomes liés.\nFormule brute : H₂O, CO₂, CH₄, C₆H₁₂O₆."
  },
  {
    "title": "3e · Transformations chimiques et pH",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "3e",
    "content": "TRANSFORMATION CHIMIQUE\nRéactifs → produits. Conservation de la masse et des atomes : il faut équilibrer l'équation.\nEx. : CH₄ + 2 O₂ → CO₂ + 2 H₂O.\n\nACIDES ET BASES\nAcide : libère des ions H⁺ dans l'eau. Base : capte des ions H⁺.\npH < 7 : solution acide ; pH = 7 : neutre ; pH > 7 : basique.\nLe pH mesure l'acidité d'une solution (papier pH ou pH-mètre).\n\nRÉACTION ACIDE + BASE\nAcide + base → sel + eau (réaction de neutralisation)."
  },
  {
    "title": "3e · Tension, intensité, résistance et loi d'Ohm",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "3e",
    "content": "TENSION ET INTENSITÉ\nTension U en volts (V), mesurée en dérivation avec un voltmètre.\nIntensité I en ampères (A), mesurée en série avec un ampèremètre.\n\nLOI D'OHM\nU = R × I (U en V, R en Ω, I en A).\nLa résistance R = U / I.\n\nPUISSANCE ÉLECTRIQUE\nP = U × I (P en watts, W).\nÉnergie E = P × t (en joules si t en secondes ; 1 kWh = 3,6 × 10⁶ J).\n\nSÉCURITÉ\nCourt-circuit, surintensité, fusibles, disjoncteurs, mise à la terre."
  },
  {
    "title": "3e · Mouvement, vitesse et énergie",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "3e",
    "content": "VITESSE\nv = d / t ; unités m/s ou km/h ; 1 m/s = 3,6 km/h.\nMouvement rectiligne uniforme : vitesse constante sur une trajectoire droite.\n\nÉNERGIE CINÉTIQUE ET POTENTIELLE\nEc = ½ × m × v² (J, kg, m/s).\nEp = m × g × h (J, kg, N/kg, m) avec g ≈ 9,8 N/kg.\nÉnergie mécanique Em = Ec + Ep ; sans frottements, elle se conserve.\n\nSÉCURITÉ ROUTIÈRE\nDistance d'arrêt = distance de réaction + distance de freinage.\nElle augmente avec la vitesse et l'état du conducteur."
  },
  {
    "title": "3e · Énergie électrique et économies",
    "subject": "Physique-Chimie",
    "level": "college",
    "year": "3e",
    "content": "PRODUIRE DE L'ÉLECTRICITÉ\nCentrales thermiques (charbon, gaz), nucléaires, hydrauliques, éoliennes, solaires.\nChaque centrale transforme une forme d'énergie en énergie électrique.\n\nTRANSPORT ET CONSOMMATION\nLe réseau électrique transporte l'énergie ; les pertes sont limitées par des lignes à haute tension.\nLa consommation dépend des appareils et des usages (chauffage, éclairage, industrie).\n\nÉCONOMIES ET ENVIRONNEMENT\nÉteindre les appareils en veille, utiliser des ampoules basse consommation, choisir des énergies renouvelables.\nRéduire la consommation diminue les émissions de gaz à effet de serre."
  },
  {
    "title": "3e · Cycle de vie d'un produit et éco-conception",
    "subject": "Technologie",
    "level": "college",
    "year": "3e",
    "content": "CYCLE DE VIE\nExtraction des matières premières → fabrication → distribution → utilisation → fin de vie (recyclage, réemploi, déchets).\nChaque étape a un impact sur l'environnement et la société.\n\nÉCO-CONCEPTION\nIntégrer l'environnement dès la conception : réduire la matière et l'énergie, choisir des matériaux recyclables, faciliter le démontage et la réparation, allonger la durée de vie.\n\nANALYSE DU CYCLE DE VIE (ACV)\nÉvaluer les impacts environnementaux d'un produit sur tout son cycle de vie."
  },
  {
    "title": "3e · Systèmes automatisés et programmation",
    "subject": "Technologie",
    "level": "college",
    "year": "3e",
    "content": "SYSTÈME AUTOMATISÉ\nCapteurs (acquérir l'information), partie commande (traiter), actionneurs (agir), interface (communiquer).\nExemple : une barrière automatique détecte une voiture et actionne un moteur.\n\nPROGRAMMER\nAlgorithmes : séquence, condition (si... alors... sinon...), boucle (répéter... tant que...).\nVariables : stocker une valeur, un compteur, une mesure.\n\nSIMULATION ET VALIDATION\nSimuler le programme et tester le système avant la réalisation.\nCorriger les erreurs et améliorer le fonctionnement."
  },
  {
    "title": "3e · Réseaux, Internet et cybersécurité",
    "subject": "Technologie",
    "level": "college",
    "year": "3e",
    "content": "RÉSEAUX ET INTERNET\nUn réseau relie des appareils ; chaque appareil a une adresse IP.\nInternet est un réseau mondial qui utilise des protocoles (TCP/IP, HTTP/HTTPS).\nLe Web est un service d'Internet (pages, liens, navigateur).\n\nCYBERSÉCURITÉ\nMenaces : virus, phishing (hameçonnage), vol de données, piratage.\nProtection : mots de passe forts, double authentification, mises à jour, sauvegardes, prudence avec les liens et pièces jointes.\n\nDONNÉES PERSONNELLES\nElles sont protégées par le RGPD : droit d'accès, de rectification et de suppression."
  },
  {
    "title": "3e · Projet technique et innovation",
    "subject": "Technologie",
    "level": "college",
    "year": "3e",
    "content": "DÉMARCHE DE PROJET\n1. Identifier le besoin ; 2. Analyser les contraintes ; 3. Rechercher des solutions ; 4. Choisir et concevoir ; 5. Réaliser et tester ; 6. Améliorer et présenter.\n\nOUTILS\nCahier des charges, croquis, maquette, modeleur 3D, impression 3D, simulation.\nLe travail en équipe répartit les rôles et les compétences.\n\nINNOVATION ET SOCIÉTÉ\nUne innovation répond à un besoin ou crée de nouveaux usages.\nElle a des impacts économiques, sociaux et environnementaux ; elle peut être protégée (brevet)."
  },
  {
    "title": "3e · Image, réel et fiction",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "3e",
    "content": "L'ILLUSION\nL'image peut imiter le réel (trompe-l'œil, photographie réaliste) ou créer une illusion.\nLe cadrage, la lumière et le montage peuvent transformer la perception du réel.\n\nRÉEL ET FICTION\nLe photomontage, le trucage et la mise en scène créent une fiction à partir d'éléments réels.\nLe spectateur est invité à douter de ce qu'il voit.\n\nEXEMPLES\nSurréalisme (Magritte, Dalí), photojournalisme, cinéma, publicité."
  },
  {
    "title": "3e · Art urbain et œuvre engagée",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "3e",
    "content": "L'ART URBAIN\nLe street art s'exprime dans l'espace public : graffitis, pochoirs, fresques, mosaïques, installations.\nL'œuvre est éphémère, visible de tous, souvent réalisée sans autorisation.\n\nENGAGEMENT\nL'art urbain peut dénoncer des injustices, interpeller les passants, défendre des causes (écologie, paix, égalité).\nIl dialogue avec le lieu, l'architecture et les habitants.\n\nRÉCEPTION\nLe public n'est pas seulement dans un musée : l'art devient un événement quotidien dans la ville."
  },
  {
    "title": "3e · Couleur et émotion",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "3e",
    "content": "EXPRESSION DES COULEURS\nLes couleurs évoquent des émotions et des idées : rouge (passion, colère), bleu (calme, mélancolie), jaune (joie, lumière)...\nCes associations varient selon les cultures et les contextes.\n\nCONTRASTES ET HARMONIES\nContraste clair/foncé, chaud/froid, complémentaire.\nHarmonie : accords de couleurs qui créent une impression d'unité.\nLa lumière et la matière modifient la perception des couleurs."
  },
  {
    "title": "3e · Portrait et figure humaine",
    "subject": "Arts plastiques",
    "level": "college",
    "year": "3e",
    "content": "REPRÉSENTER LA FIGURE HUMAINE\nLe portrait peut chercher la ressemblance (réalisme) ou l'expression (stylisation, déformation, abstraction).\nLes artistes utilisent le visage, le corps, la posture, le regard.\n\nAUTOPORTRAIT ET IDENTITÉ\nL'artiste se représente pour interroger son identité, ses émotions, son image publique.\nLa photographie, la peinture, la sculpture et la vidéo permettent des approches variées.\n\nCADRAGE ET COMPOSITION\nLe choix du cadrage (gros plan, plan large) et de la lumière donne un sens au portrait."
  },
  {
    "title": "3e · Musiques savantes et populaires",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "3e",
    "content": "MUSIQUE SAVANTE ET POPULAIRE\nMusique savante : écrite, transmise par partition (classique, contemporaine).\nMusique populaire : transmise oralement ou par enregistrement (traditionnelle, variété, rock, rap).\n\nRENCONTRES ET MÉTISSAGES\nLes styles se nourrissent : jazz, blues, world music, chanson française, musiques électroniques.\nLes instruments et les rythmes voyagent et se mélangent.\n\nÉCOUTE\nComparer les timbres, les formes, les rythmes et les contextes sociaux."
  },
  {
    "title": "3e · La chanson engagée",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "3e",
    "content": "UNE CHANSON ENGAGÉE\nLe texte défend une cause : paix, liberté, égalité, écologie, droits sociaux.\nElle s'adresse à un public large et utilise la musique pour renforcer le message.\n\nMOYENS D'EXPRESSION\nRefrain mémorisable, répétitions, apostrophes, images fortes, rythme entraînant ou solennel.\nLe contexte historique et l'interprétation influencent le sens.\n\nEXEMPLES\nChansons de la Résistance, chansons pacifistes, chansons pour les droits civiques, chansons écologistes."
  },
  {
    "title": "3e · Musique, médias et publicité",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "3e",
    "content": "LA MUSIQUE DANS LES MÉDIAS\nGénérique, jingle, bande-son de film, publicité, jeu vidéo.\nLa musique attire l'attention, crée une ambiance et transmet une émotion.\n\nPUBLICITÉ\nLa musique rend un message mémorable et associe un produit à une émotion ou à un univers.\nElle peut influencer le comportement d'achat.\n\nANALYSE\nRepérer le style, le tempo, l'instrumentation et le rapport entre le son et l'image."
  },
  {
    "title": "3e · Création, improvisation et interprétation",
    "subject": "Éducation musicale",
    "level": "college",
    "year": "3e",
    "content": "INTERPRÉTER\nJouer ou chanter une œuvre en respectant le texte musical et en apportant sa propre expression.\nRespecter le tempo, le rythme, les nuances et le caractère de l'œuvre.\n\nIMPROVISER\nCréer de la musique sur le moment à partir de règles ou d'un thème.\nUtiliser des gammes, des riffs, des réponses musicales entre musiciens.\n\nCRÉER\nComposer, arranger, enregistrer, mixer. Les outils numériques élargissent les possibilités de création."
  },
  {
    "title": "3e · Demi-fond et gestion de l'effort",
    "subject": "EPS",
    "level": "college",
    "year": "3e",
    "content": "COURIR EN DEMI-FOND\nCourir une distance donnée au temps ou une durée donnée à allure régulière.\nObjectif : gérer son effort, adapter sa vitesse et respirer correctement.\n\nREPÈRES D'ENTRAÎNEMENT\nAllure (temps par 100 m ou par km), fréquence cardiaque, sensations.\nAlterner courses rapides et récupération active.\nL'échauffement et le retour au calme sont indispensables.\n\nPROGRESSION\nAugmenter progressivement la durée et l'intensité ; noter ses performances pour progresser."
  },
  {
    "title": "3e · Sports collectifs et arbitrage",
    "subject": "EPS",
    "level": "college",
    "year": "3e",
    "content": "RÈGLES ET ARBITRAGE\nChaque sport a ses règles (fautes, sorties, contacts interdits).\nL'arbitre fait respecter les règles et prend des décisions ; les joueurs doivent les accepter.\n\nJOUER COLLECTIVEMENT\nSe répartir les rôles, occuper le terrain, passer, créer des décalages, défendre ensemble.\nLa communication et la prise d'information sont essentielles.\n\nFAIR-PLAY ET GESTION DES ÉMOTIONS\nMaîtriser ses émotions, respecter l'adversaire et l'arbitre, accepter la victoire comme la défaite."
  },
  {
    "title": "3e · Santé, effort et épreuves du brevet",
    "subject": "EPS",
    "level": "college",
    "year": "3e",
    "content": "SE PRÉPARER À L'EFFORT\nÉchauffement progressif, hydratation, alimentation équilibrée, sommeil suffisant.\nAdapter l'effort à ses capacités et respecter la récupération.\n\nÉPREUVES DU BREVET\nÉpreuves d'EPS évaluées en contrôle continu et/ou épreuve ponctuelle selon l'établissement (endurance, activités sportives...).\nDes épreuves adaptées existent pour les élèves à besoins particuliers.\n\nSANTÉ ET BIEN-ÊTRE\nL'activité physique régulière améliore la condition physique, la concentration et le bien-être.\nÉviter le surmenage et respecter les signaux d'alerte du corps."
  },
  {
    "title": "2nde · Le roman et la nouvelle au XIXe siècle",
    "subject": "Français",
    "level": "lycee",
    "year": "2nde",
    "content": "RÉALISME ET NATURALISME\nLe réalisme (milieu XIXe) cherche à représenter le réel avec précision : milieux sociaux, descriptions, personnages ordinaires.\nLe naturalisme (Zola) accentue le réalisme en montrant l'influence du milieu et de l'hérédité.\n\nPROCÉDÉS\nNarrateur omniscient ou interne, focalisation, descriptions détaillées, portraits, discours indirect libre.\nLe roman construit un monde vraisemblable et critique parfois la société.\n\nAUTEURS\nBalzac (La Comédie humaine), Flaubert (Madame Bovary), Maupassant (nouvelles réalistes), Zola (Germinal, L'Assommoir)."
  },
  {
    "title": "2nde · La poésie moderne du XIXe au XXIe siècle",
    "subject": "Français",
    "level": "lycee",
    "year": "2nde",
    "content": "LA MODERNITÉ POÉTIQUE\nBaudelaire (Les Fleurs du mal) invente une poésie du quotidien et de la ville.\nRimbaud et Verlaine renouvellent la langue par les images et la musicalité.\nApollinaire libère le vers (calligrammes, vers libre) ; les surréalistes explorent l'inconscient et l'image.\n\nFORMES ET PROCÉDÉS\nVers libre, poème en prose, calligramme, associations d'images, jeux sonores, rythme.\nLa poésie peut être lyrique, engagée, descriptive ou expérimentale."
  },
  {
    "title": "2nde · Le théâtre du XVIIe au XXIe siècle",
    "subject": "Français",
    "level": "lycee",
    "year": "2nde",
    "content": "TRAGÉDIE ET COMÉDIE\nTragédie classique : fatalité, personnages nobles, registre soutenu, règles (unité, vraisemblance, bienséance).\nComédie : ridicules, satire sociale, dénouement heureux ou moral.\n\nRENOUVELLEMENT\nAu XIXe et XXe siècle, les règles éclatent : drame romantique (Hugo), théâtre de l'absurde (Beckett, Ionesco), mise en scène moderne.\nLe texte théâtral devient un objet de lecture autant qu'une représentation.\n\nLEXIQUE\nDidascalies, réplique, tirade, monologue, aparté, stichomythie, quiproquo."
  },
  {
    "title": "2nde · La littérature d'idées",
    "subject": "Français",
    "level": "lycee",
    "year": "2nde",
    "content": "FORMES DE L'ARGUMENTATION\nFable, conte philosophique, essai, lettre, pamphlet, dialogue philosophique.\nElles visent à convaincre, persuader ou dénoncer.\n\nPROCÉDÉS\nArguments, exemples, connecteurs logiques, ironie, apologue, satyre.\nLe conte philosophique (Voltaire, Candide) utilise la fiction pour critiquer la société.\n\nAUTEURS\nMontaigne (Essais), La Fontaine (Fables), Voltaire (Candide), Rousseau, Diderot."
  },
  {
    "title": "2nde · Autobiographie et écriture de soi",
    "subject": "Français",
    "level": "lycee",
    "year": "2nde",
    "content": "L'ÉCRITURE DE SOI\nAutobiographie, mémoires, journal intime, autoportrait.\nLe pacte autobiographique repose sur l'identité entre auteur, narrateur et personnage.\n\nENJEUX\nSe connaître, se justifier, transmettre une expérience, laisser une trace.\nLe récit mêle souvenirs, commentaires et réflexion.\n\nAUTEURS\nRousseau (Les Confessions), Chateaubriand (Mémoires d'outre-tombe), Annie Ernaux, Romain Gary."
  },
  {
    "title": "2nde · La phrase complexe et les subordonnées",
    "subject": "Français",
    "level": "lycee",
    "year": "2nde",
    "content": "PHRASE SIMPLE ET COMPLEXE\nPhrase simple : un seul verbe conjugué.\nPhrase complexe : plusieurs propositions, juxtaposées, coordonnées ou subordonnées.\n\nSUBORDONNÉES\nRelative : introduite par un pronom relatif (qui, que, dont, où...), complète un nom.\nComplétive : introduite par « que », complète un verbe.\nCirconstancielle : exprime le temps, la cause, la conséquence, le but, l'hypothèse, la concession.\n\nCONCORDANCE DES TEMPS\nDans une subordonnée au subjonctif, le choix du temps dépend du verbe principal et du rapport temporel."
  },
  {
    "title": "2nde · Ensembles de nombres et intervalles",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "2nde",
    "content": "ENSEMBLES DE NOMBRES\nℕ : entiers naturels ; ℤ : entiers relatifs ; ℚ : rationnels ; ℝ : réels.\nChaque ensemble est inclus dans le suivant.\n\nINTERVALLES\n[ a ; b ] : bornes incluses ; ] a ; b [ : bornes exclues.\n[ a ; +∞[ etc. Représentation sur une droite graduée.\nIntersection et réunion d'intervalles.\n\nVALEUR ABSOLUE ET DISTANCE\nLa distance entre deux réels a et b est |a − b|.\n|x − a| ≤ r signifie que x est dans l'intervalle [a − r ; a + r]."
  },
  {
    "title": "2nde · Calcul littéral, équations et inéquations",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "2nde",
    "content": "IDENTITÉS REMARQUABLES\n(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².\n\nÉQUATIONS\nRésoudre une équation produit : A × B = 0 ⇔ A = 0 ou B = 0.\nÉquation du premier degré : ax + b = 0.\n\nINÉQUATIONS ET TABLEAUX DE SIGNES\nÉtudier le signe d'un produit ou d'un quotient avec un tableau de signes.\nLe sens de l'inégalité change si l'on multiplie ou divise par un nombre négatif."
  },
  {
    "title": "2nde · Fonctions : généralités et variations",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "2nde",
    "content": "DÉFINITIONS\nUne fonction f associe à chaque réel x de son domaine un unique réel f(x).\nImage de x par f : f(x). Antécédent de y : x tel que f(x) = y.\n\nREPRÉSENTATION\nCourbe dans un repère : points de coordonnées (x ; f(x)).\nTableau de valeurs.\n\nVARIATIONS ET EXTREMUMS\nFonction croissante : f(x) augmente quand x augmente.\nFonction décroissante : f(x) diminue quand x augmente.\nUn maximum/minimum est la plus grande/plus petite valeur sur un intervalle.\n\nFONCTIONS PAIRES ET IMPAIRES\nFonction paire : pour tout x du domaine, −x appartient au domaine et f(−x) = f(x). Sa courbe est symétrique par rapport à l'axe des ordonnées.\nFonction impaire : pour tout x du domaine, −x appartient au domaine et f(−x) = −f(x). Sa courbe est symétrique par rapport à l'origine du repère.\nExemples : f(x) = x² est paire ; f(x) = x³ ou f(x) = 1/x est impaire."
  },
  {
    "title": "2nde · Fonctions affines et équations de droites",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "2nde",
    "content": "FONCTION AFFINE\nf(x) = ax + b ; a est le coefficient directeur, b l'ordonnée à l'origine.\nSi a > 0, f est croissante ; si a < 0, décroissante ; si a = 0, constante.\n\nÉQUATION D'UNE DROITE\nToute droite non verticale a une équation y = ax + b.\nPour deux points A(xA ; yA) et B(xB ; yB), a = (yB − yA)/(xB − xA).\nPoints alignés : les coefficients directeurs sont égaux."
  },
  {
    "title": "2nde · Statistiques et probabilités",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "2nde",
    "content": "STATISTIQUES\nMoyenne, médiane, étendue, quartiles Q1 et Q3, écart interquartile.\nPlus l'écart interquartile est grand, plus la série est dispersée.\n\nPROBABILITÉS\nProbabilité d'un événement, événement contraire, réunion d'événements.\nP(A ∪ B) = P(A) + P(B) − P(A ∩ B).\nArbre pondéré : on multiplie les probabilités le long d'un chemin et on additionne les chemins."
  },
  {
    "title": "2nde · Vecteurs et géométrie repérée",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "2nde",
    "content": "REPÈRE DU PLAN\nUn point est repéré par ses coordonnées (x ; y).\nDistance AB = √((xB − xA)² + (yB − yA)²).\nMilieu I de [AB] : ((xA + xB)/2 ; (yA + yB)/2).\n\nVECTEURS\nVecteur AB = (xB − xA ; yB − yA).\nNorme ||AB|| = distance AB.\nVecteurs égaux : même direction, même sens, même norme.\nColinéarité : vecteurs u(x ; y) et v(x' ; y') colinéaires si xy' − yx' = 0."
  },
  {
    "title": "2nde · Le monde méditerranéen antique",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "2nde",
    "content": "GRÈCE ET ROME\nLa Méditerranée antique est un carrefour d'échanges commerciaux, culturels et religieux.\nAthènes au Ve siècle av. J.-C. : démocratie directe, philosophie, arts, rayonnement culturel.\nRome : République puis Empire, conquêtes, droit romain, romanisation des territoires conquis.\n\nHÉRITAGES\nLa démocratie, le droit, l'urbanisme, la langue latine, le christianisme.\nLe monde méditerranéen antique est un creuset de cultures (grecque, romaine, orientale)."
  },
  {
    "title": "2nde · Méditerranée médiévale : échanges et conflits",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "2nde",
    "content": "UN ESPACE DE CONTACTS\nEntre le VIIIe et le XVe siècle, la Méditerranée est divisée entre l'Occident chrétien, l'Empire byzantin et le monde musulman.\nÉchanges commerciaux (soie, épices, or), culturels et scientifiques.\n\nCONFLITS ET COEXISTENCE\nCroisades (XIe-XIIIe siècles), Reconquista en Espagne, piraterie.\nCités marchandes (Venise, Gênes, Marseille), foires, marchands.\nLes traductions et les échanges savants entre savants arabes, byzantins et latins enrichissent les connaissances."
  },
  {
    "title": "2nde · Humanisme, Renaissance et réformes",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "2nde",
    "content": "LA RENAISSANCE\nMouvement culturel et artistique des XVe-XVIe siècles (Italie puis Europe).\nRetour aux sources antiques, perspective en peinture, diffusion par l'imprimerie (Gutenberg).\nArtistes : Léonard de Vinci, Michel-Ange, Raphaël.\n\nL'HUMANISME\nPlace l'homme au centre des préoccupations ; éducation, raison, esprit critique.\nÉrasme, Rabelais, Montaigne.\n\nLES RÉFORMES RELIGIEUSES\nLuther (1517) critique l'Église catholique et fonde le protestantisme ; Calvin diffuse le calvinisme.\nLa Contre-Réforme catholique (concile de Trente) réagit."
  },
  {
    "title": "2nde · L'État moderne et la monarchie absolue",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "2nde",
    "content": "L'AFFIRMATION DE L'ÉTAT\nAux XVIe-XVIIe siècles, les rois renforcent leur pouvoir : armée permanente, administration, impôts, justice.\nLa monarchie absolue atteint son apogée en France sous Louis XIV (règne personnel 1661-1715).\nVersailles devient le symbole du pouvoir royal.\n\nLIMITES ET CONTESTATIONS\nLes parlements et les nobles résistent ; les guerres de religion puis les contestations des Lumières fragilisent l'absolutisme.\nEn Angleterre, la monarchie parlementaire limite le pouvoir du roi (Bill of Rights, 1689)."
  },
  {
    "title": "2nde · Les sociétés face aux risques",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "2nde",
    "content": "LES RISQUES NATURELS ET TECHNOLOGIQUES\nRisques naturels : séismes, volcans, inondations, cyclones, sécheresses.\nRisques technologiques : accidents industriels, marées noires, nucléaires.\nUn risque dépend de l'aléa et de la vulnérabilité des populations.\n\nPRÉVENTION ET GESTION\nPrévoir, informer, aménager, secourir.\nPlans de prévention, constructions adaptées, exercices d'évacuation, assurances.\nLes pays riches sont souvent mieux protégés que les pays en développement."
  },
  {
    "title": "2nde · Ressources et développement durable",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "2nde",
    "content": "LES RESSOURCES\nRessources naturelles : eau, énergies fossiles, minerais, terres agricoles, forêts, poissons.\nLeur exploitation est inégale et peut épuiser les stocks.\n\nENJEUX DU DÉVELOPPEMENT DURABLE\nConcilier croissance économique, équité sociale et protection de l'environnement.\nTransition énergétique, économie circulaire, gestion de l'eau, préservation de la biodiversité.\nLes inégalités d'accès aux ressources créent des tensions."
  },
  {
    "title": "2nde · Mondialisation et flux",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "2nde",
    "content": "LA MONDIALISATION\nIntensification des échanges de marchandises, de capitaux, d'informations et de personnes à l'échelle mondiale.\nActeurs : firmes transnationales, États, organisations internationales, individus.\n\nFLUX ET RÉSEAUX\nFlux maritimes (porte-conteneurs), aériens, numériques.\nLes métropoles et les hubs (ports, aéroports) concentrent les flux.\nCertains territoires restent à l'écart (périphéries, pays enclavés).\n\nTENSIONS\nInégalités, dépendances, crises sanitaires et environnementales."
  },
  {
    "title": "2nde · Liberté et droit",
    "subject": "EMC",
    "level": "lycee",
    "year": "2nde",
    "content": "LA LIBERTÉ\nLiberté individuelle et liberté collective.\nLa liberté s'exerce dans le cadre de la loi, qui protège les droits de chacun.\nLa Déclaration des droits de l'homme et du citoyen (1789) proclame les libertés fondamentales.\n\nDROIT ET JUSTICE\nLe droit organise les rapports entre les personnes et avec l'État.\nLa justice garantit le respect des droits et sanctionne les infractions.\nPrésomption d'innocence, droit à un procès équitable."
  },
  {
    "title": "2nde · L'État de droit et la justice",
    "subject": "EMC",
    "level": "lycee",
    "year": "2nde",
    "content": "L'ÉTAT DE DROIT\nLa puissance publique est soumise au droit et respecte les libertés fondamentales.\nLa loi s'applique à tous de la même manière.\n\nL'ORGANISATION DE LA JUSTICE\nJustice civile (litiges entre particuliers), justice pénale (infractions), justice administrative (conflits avec l'administration).\nTribunaux, cours d'appel, Cour de cassation, Conseil d'État.\n\nINDÉPENDANCE DE LA JUSTICE\nLes juges sont indépendants et impartiaux ; ils appliquent la loi au nom du peuple français."
  },
  {
    "title": "2nde · Libertés individuelles et données personnelles",
    "subject": "EMC",
    "level": "lycee",
    "year": "2nde",
    "content": "LIBERTÉS FONDAMENTALES\nLiberté d'expression, de conscience, de circulation, respect de la vie privée.\nLes libertés sont garanties par la Constitution et les textes internationaux.\n\nDONNÉES PERSONNELLES\nToute information permettant d'identifier une personne.\nLe RGPD protège les données des citoyens européens : droit d'accès, de rectification, d'effacement.\nEn ligne, les traces et les algorithmes peuvent influencer les comportements.\n\nPROTÉGER SA VIE NUMÉRIQUE\nParamétrer ses comptes, limiter les données partagées, vérifier les applications et leurs autorisations."
  },
  {
    "title": "2nde · Pluralisme et démocratie",
    "subject": "EMC",
    "level": "lycee",
    "year": "2nde",
    "content": "LE PLURALISME\nPluralisme politique : plusieurs partis et opinions s'expriment.\nPluralisme des médias : plusieurs sources d'information indépendantes.\nIl permet le débat démocratique et évite la pensée unique.\n\nDÉMOCRATIE\nLe peuple est la source du pouvoir ; élections libres et régulières, séparation des pouvoirs, respect des minorités.\nLa société civile (associations, syndicats) participe au débat public.\n\nENGAGEMENT\nVoter, s'informer, débattre, manifester pacifiquement, s'engager dans une association."
  },
  {
    "title": "2nde · Temps et aspects : present perfect et past perfect",
    "subject": "Anglais",
    "level": "lycee",
    "year": "2nde",
    "content": "PRESENT PERFECT SIMPLE ET CONTINUOUS\nPresent perfect simple : have/has + participe passé (bilan, expérience, résultat présent).\nPresent perfect continuous : have/has been + verbe-ing (action commencée dans le passé et qui continue, ou qui vient de s'arrêter).\nI have been learning English for five years.\n\nPAST PERFECT\nhad + participe passé : action antérieure à une autre action passée.\nWhen I arrived, the film had already started.\n\nFOR / SINCE / AGO\nfor + durée ; since + point de départ ; ago + durée dans le passé (two days ago)."
  },
  {
    "title": "2nde · Futur et modaux",
    "subject": "Anglais",
    "level": "lycee",
    "year": "2nde",
    "content": "LES FUTURS\nwill + base verbale : prédiction, décision spontanée, promesse.\nbe going to + base verbale : intention, prédiction basée sur un indice.\nPresent continuous : arrangement futur planifié.\n\nMODAUX\ncan/could (capacité, permission, possibilité), may/might (possibilité), must (obligation, forte probabilité), should (conseil), needn't (pas nécessaire).\nModaux + base verbale sans « to » ; pas de -s à la 3e personne.\n\nEXPRIMER LA CERTITUDE\nHe must be at home (sûrement). He can't be at home (impossible). He might be at home (peut-être)."
  },
  {
    "title": "2nde · Voix passive et discours indirect",
    "subject": "Anglais",
    "level": "lycee",
    "year": "2nde",
    "content": "VOIX PASSIVE\nbe (au temps voulu) + participe passé (+ by + agent).\nThe book was written by a famous author. The results will be published tomorrow.\nEmploi : mettre en valeur l'action ou l'objet subi.\n\nDISCOURS INDIRECT (REPORTED SPEECH)\nBackshift : present simple → past simple ; present perfect/past simple → past perfect ; will → would ; can → could.\nHe said: « I am tired » → He said that he was tired.\nQuestions rapportées : ordre affirmatif (He asked where I lived)."
  },
  {
    "title": "2nde · Propositions relatives et modalisation",
    "subject": "Anglais",
    "level": "lycee",
    "year": "2nde",
    "content": "RELATIVE CLAUSES\nPronoms relatifs : who (personne), which (chose), that (personne ou chose), whose (possession), where (lieu), when (temps).\nDefining relative clause : indispensable au sens (pas de virgules).\nNon-defining relative clause : information supplémentaire (entre virgules).\nThe man who lives next door is a doctor.\n\nMODALISATION\nExprimer le degré de certitude : may, might, could, must, probably, perhaps, maybe, definitely.\nAdverbes de modalisation : perhaps, probably, certainly, obviously.\nLe choix des mots montre le point de vue du locuteur."
  },
  {
    "title": "2nde · Argumenter et connecteurs avancés",
    "subject": "Anglais",
    "level": "lycee",
    "year": "2nde",
    "content": "CONNECTEURS\nAddition : moreover, furthermore, in addition, what is more.\nOpposition : however, nevertheless, on the other hand, whereas, although, even though.\nCause : because of, due to, owing to, since, as.\nConséquence : therefore, thus, consequently, as a result.\nIllustration : for instance, such as, namely.\nConclusion : to sum up, all in all, in conclusion.\n\nEXPRESSIONS UTILES\nIt is widely believed that... / It can be argued that...\nOn the one hand... on the other hand...\nThere is no doubt that... / It is worth noting that..."
  },
  {
    "title": "2nde · Société, médias et environnement",
    "subject": "Anglais",
    "level": "lycee",
    "year": "2nde",
    "content": "VOCABULAIRE DE LA SOCIÉTÉ\nsociety, citizen, equality, inequality, poverty, wealth, discrimination, rights, duty, vote, democracy.\n\nMÉDIAS ET INFORMATION\nmedia, news, newspaper, journalist, headline, fake news, source, social media, advertising.\nTo be aware of, to check sources, to spread information.\n\nENVIRONNEMENT\nclimate change, global warming, pollution, renewable energy, waste, recycling, sustainable development, biodiversity.\nTo reduce, to recycle, to protect, to preserve.\nEx. : We must reduce our carbon footprint."
  },
  {
    "title": "2nde · Biodiversité et organisation du vivant",
    "subject": "SVT",
    "level": "lycee",
    "year": "2nde",
    "content": "LA BIODIVERSITÉ\nDiversité des espèces, des gènes et des écosystèmes.\nElle résulte de l'évolution et des interactions avec les milieux.\n\nCLASSER LE VIVANT\nClassification en groupes emboîtés selon les caractères partagés.\nArbre de parenté : relations de parenté entre espèces.\nÉchelles du vivant : cellule, organisme, population, écosystème, biosphère."
  },
  {
    "title": "2nde · Écosystèmes : flux de matière et d'énergie",
    "subject": "SVT",
    "level": "lycee",
    "year": "2nde",
    "content": "L'ÉCOSYSTÈME\nEnsemble formé par un milieu (biotope) et les êtres vivants (biocénose).\nFlux d'énergie : le soleil est la principale source d'énergie ; l'énergie traverse l'écosystème et se dissipe.\nCycles de matière : le carbone, l'azote, l'eau circulent entre les êtres vivants et le milieu.\n\nSERVICES ÉCOSYSTÉMIQUES\nApprovisionnement (nourriture, eau), régulation (climat, pollinisateurs), culturels (paysages, loisirs).\nLes activités humaines perturbent ces équilibres."
  },
  {
    "title": "2nde · Corps humain : nutrition et reproduction",
    "subject": "SVT",
    "level": "lycee",
    "year": "2nde",
    "content": "NUTRITION ET SANTÉ\nL'organisme a besoin de nutriments (glucides, lipides, protéines, vitamines, minéraux) et d'énergie.\nLe système digestif transforme les aliments en nutriments absorbés dans le sang.\nUne alimentation déséquilibrée peut entraîner des maladies (obésité, diabète, carences).\n\nREPRODUCTION HUMAINE\nPuberté, gamètes, fécondation, grossesse, accouchement.\nContraception et prévention des infections sexuellement transmissibles (IST).\nLe développement de l'embryon et du fœtus dépend de la mère (alimentation, santé, évolution)."
  },
  {
    "title": "2nde · Information génétique et mutations",
    "subject": "SVT",
    "level": "lycee",
    "year": "2nde",
    "content": "L'ADN\nMolécule en double hélice support de l'information génétique.\nUn gène est une portion d'ADN qui code pour un caractère.\nLes allèles sont les versions d'un gène.\n\nMUTATIONS\nModification de la séquence de l'ADN.\nElles peuvent être neutres, bénéfiques ou délétères ; elles sont une source de diversité génétique.\nElles peuvent être transmises à la descendance si elles touchent les cellules reproductrices.\n\nEXPRESSION DU PATRIMOINE GÉNÉTIQUE\nL'information de l'ADN est transcrite puis traduite pour produire des protéines (simplifié)."
  },
  {
    "title": "2nde · La Terre et les risques naturels",
    "subject": "SVT",
    "level": "lycee",
    "year": "2nde",
    "content": "DYNAMIQUE TERRESTRE\nLa tectonique des plaques explique séismes, volcans et formation des montagnes.\nLes aléas naturels sont localisés aux frontières de plaques et dans certaines zones climatiques.\n\nRISQUES NATURELS\nSéismes, éruptions volcaniques, tsunamis, cyclones, inondations.\nLe risque dépend de l'aléa et de la vulnérabilité des sociétés.\n\nPRÉVENTION\nSurveillance, prévision, construction parasismique, éducation, plans d'évacuation.\nLes sociétés doivent s'adapter pour limiter les catastrophes."
  },
  {
    "title": "2nde · Description du mouvement",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "2nde",
    "content": "RÉFÉRENTIEL\nUn mouvement est toujours décrit par rapport à un référentiel (objet de référence).\nUn même objet peut être immobile dans un référentiel et en mouvement dans un autre.\n\nVITESSE\nv = d / t. Vitesse moyenne en m/s ou km/h (1 m/s = 3,6 km/h).\nVecteur vitesse : direction, sens, valeur.\n\nMOUVEMENTS\nRectiligne uniforme : trajectoire droite et vitesse constante.\nCirculaire uniforme : trajectoire circulaire et vitesse constante.\nMouvement varié : la vitesse change."
  },
  {
    "title": "2nde · Forces et principe d'inertie",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "2nde",
    "content": "FORCES\nUne force est modélisée par un vecteur : point d'application, direction, sens, valeur (en newtons).\nPoids : P = m × g (g ≈ 9,8 N/kg) ; vertical vers le bas.\n\nPRINCIPE D'INERTIE (1re loi de Newton)\nSi la somme des forces est nulle, l'objet est immobile ou en mouvement rectiligne uniforme.\nRéciproquement, si l'objet est immobile ou en mouvement rectiligne uniforme, la somme des forces est nulle.\n\nACTIONS RÉCIPROQUES\nSi A exerce une force sur B, B exerce sur A une force opposée de même valeur."
  },
  {
    "title": "2nde · Lumière et lentilles minces",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "2nde",
    "content": "RÉFRACTION ET RÉFLEXION\nLa lumière se propage en ligne droite dans un milieu homogène.\nRéflexion sur un miroir ; réfraction lors du passage d'un milieu à un autre (changement de vitesse).\nLoi de Snell-Descartes : n₁ × sin(i₁) = n₂ × sin(i₂).\n\nLENTILLES MINCES\nLentille convergente : concentre les rayons parallèles en un foyer.\nDistance focale f' ; vergence = 1/f'.\nConstruction d'images : un objet placé avant la lentille donne une image réelle ou virtuelle.\n\nŒIL ET VISION\nL'œil fonctionne comme une lentille convergente ; défauts (myopie, hypermétropie) corrigés par des lentilles."
  },
  {
    "title": "2nde · Solutions et concentration",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "2nde",
    "content": "SOLUTIONS\nUne solution est un mélange homogène : soluté dissous dans un solvant.\nConcentration massique : C = m / V (g/L ou g·L⁻¹).\nEx. : 10 g de sel dans 0,5 L d'eau → C = 20 g/L.\n\nDILUTION\nLors d'une dilution, la quantité de soluté est conservée : C₁ × V₁ = C₂ × V₂.\nOn ajoute du solvant pour diminuer la concentration.\n\nCONCENTRATION ET MASSE VOLUMIQUE\nNe pas confondre concentration massique (masse de soluté / volume de solution) et masse volumique (masse / volume de la solution)."
  },
  {
    "title": "2nde · Transformations chimiques et réactif limitant",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "2nde",
    "content": "ÉQUATION DE RÉACTION\nRéactifs → produits ; l'équation doit être équilibrée.\nEx. : 2 H₂ + O₂ → 2 H₂O.\n\nRÉACTIF LIMITANT\nLors d'une transformation, le réactif entièrement consommé est le réactif limitant ; il détermine la quantité de produit formée.\n\nCONSERVATION\nLa masse et le nombre d'atomes de chaque élément se conservent.\nLes ions spectateurs ne participent pas à la réaction (ex. : Na⁺, Cl⁻ dans certaines réactions)."
  },
  {
    "title": "2nde · La science économique et ses méthodes",
    "subject": "SES",
    "level": "lycee",
    "year": "2nde",
    "content": "L'ÉCONOMIE\nScience qui étudie la production, la répartition et la consommation des richesses.\nLes besoins humains sont illimités alors que les ressources sont limitées : c'est la rareté.\n\nOUTILS\nModélisation, hypothèses, données statistiques, indicateurs (PIB, taux de chômage, inflation).\nLes économistes construisent des théories pour comprendre et prévoir les phénomènes économiques.\n\nACTEURS\nMénages, entreprises, État, banques, reste du monde.\nL'économie est une science sociale qui étudie les choix des individus et des sociétés."
  },
  {
    "title": "2nde · La production et les facteurs de production",
    "subject": "SES",
    "level": "lycee",
    "year": "2nde",
    "content": "LA PRODUCTION\nActivité qui consiste à créer des biens et des services pour satisfaire des besoins.\nValeur ajoutée = chiffre d'affaires − consommations intermédiaires.\n\nFACTEURS DE PRODUCTION\nTravail (main-d'œuvre) et capital (machines, bâtiments, technologies).\nProductivité = production / facteur utilisé.\nL'investissement et le progrès technique augmentent la productivité.\n\nENTREPRISE\nOrganisation qui produit pour vendre et réaliser un profit.\nElle prend des risques et combine les facteurs de production."
  },
  {
    "title": "2nde · Les marchés et les prix",
    "subject": "SES",
    "level": "lycee",
    "year": "2nde",
    "content": "LE MARCHÉ\nLieu (réel ou virtuel) de rencontre entre l'offre et la demande.\nMarché des biens, du travail, des capitaux.\n\nOFFRE ET DEMANDE\nL'offre est croissante avec le prix ; la demande est décroissante avec le prix.\nLe prix d'équilibre est le prix pour lequel l'offre égale la demande.\nUn excès d'offre fait baisser les prix ; un excès de demande les fait monter.\n\nCONCURRENCE ET DÉFAILLANCES\nConcurrence pure et parfaite : atomicité, homogénéité, libre entrée, transparence, mobilité.\nDéfaillances : monopoles, externalités, biens communs, asymétries d'information."
  },
  {
    "title": "2nde · Monnaie et échanges",
    "subject": "SES",
    "level": "lycee",
    "year": "2nde",
    "content": "LES FONCTIONS DE LA MONNAIE\nUnité de compte (mesure la valeur), intermédiaire des échanges (évite le troc), réserve de valeur (épargne).\n\nFORMES DE MONNAIE\nMonnaie marchandise, monnaie métallique, monnaie fiduciaire (billets), monnaie scripturale (comptes bancaires), monnaie électronique.\n\nBANQUES ET CRÉDIT\nLes banques créent de la monnaie en accordant des crédits.\nLa banque centrale régule la quantité de monnaie et les taux d'intérêt.\n\nINFLATION\nHausse générale et durable des prix. Elle réduit le pouvoir d'achat de la monnaie."
  },
  {
    "title": "2nde · Sociologie, groupes et socialisation",
    "subject": "SES",
    "level": "lycee",
    "year": "2nde",
    "content": "LA SOCIOLOGIE\nScience qui étudie les sociétés humaines et les relations sociales.\nElle analyse les groupes, les institutions et les comportements collectifs.\n\nNORMES ET VALEURS\nValeurs : principes partagés (liberté, égalité, réussite...).\nNormes : règles de comportement (règles familiales, scolaires, civiques).\nLa socialisation transmet normes et valeurs par la famille, l'école, les pairs, les médias.\n\nGROUPES SOCIAUX\nGroupe d'appartenance, groupe de référence.\nClasses sociales, catégories socioprofessionnelles, inégalités sociales."
  },
  {
    "title": "2nde · Internet : réseaux et protocoles",
    "subject": "SNT",
    "level": "lycee",
    "year": "2nde",
    "content": "INTERNET\nRéseau mondial de réseaux interconnectés.\nLes données circulent sous forme de paquets selon des protocoles.\n\nPROTOCOLES\nIP : adresse des machines et acheminement des paquets entre routeurs.\nTCP : assure le transport fiable et le réassemblage des paquets.\nHTTP/HTTPS : protocoles du Web.\nDNS : traduit les noms de domaine en adresses IP.\n\nACTEURS ET INFRASTRUCTURES\nFournisseurs d'accès, câbles sous-marins, centres de données, routeurs.\nInternet n'est pas centralisé : il repose sur une architecture distribuée."
  },
  {
    "title": "2nde · Le Web : HTML, CSS et JavaScript",
    "subject": "SNT",
    "level": "lycee",
    "year": "2nde",
    "content": "LE WEB\nService d'Internet qui relie des pages par des liens hypertextes.\nUne page web est un document HTML interprété par un navigateur.\n\nHTML, CSS, JAVASCRIPT\nHTML : structure et contenu (balises, titres, paragraphes, liens, images).\nCSS : mise en forme (couleurs, polices, mise en page).\nJavaScript : interactivité et comportements dynamiques.\n\nURL ET NAVIGATION\nUne URL identifie une ressource : protocole, nom de domaine, chemin.\nLe navigateur envoie une requête HTTP au serveur et affiche la réponse."
  },
  {
    "title": "2nde · Données : collecte, stockage et traitement",
    "subject": "SNT",
    "level": "lycee",
    "year": "2nde",
    "content": "LES DONNÉES NUMÉRIQUES\nUne donnée est une information codée (texte, image, son, nombre).\nLes données sont stockées dans des fichiers ou des bases de données.\n\nCOLLECTE ET TRAITEMENT\nLes données sont collectées par capteurs, formulaires, traceurs, applications.\nElles sont traitées par des programmes et des algorithmes (tri, recherche, statistiques).\nLes données massives (big data) nécessitent des outils puissants.\n\nREPRÉSENTATION\nTableaux, graphiques, cartes, arbres.\nLes données doivent être fiables, vérifiées et comprises pour être utiles."
  },
  {
    "title": "2nde · Vie privée et cybersécurité",
    "subject": "SNT",
    "level": "lycee",
    "year": "2nde",
    "content": "DONNÉES PERSONNELLES\nToute information permettant d'identifier une personne : nom, adresse, photo, localisation, identifiant.\nLe RGPD protège ces données : consentement, droit d'accès, de rectification, d'effacement.\n\nCYBERSÉCURITÉ\nMenaces : virus, phishing, rançongiciel, vol de comptes, désinformation.\nProtection : mots de passe robustes, double authentification, mises à jour, sauvegardes, antivirus.\n\nBONNES PRATIQUES\nNe pas communiquer ses identifiants, vérifier les liens et les expéditeurs, limiter les autorisations des applications."
  },
  {
    "title": "2nde · Conjugaison : présent, futurs et conditionnel",
    "subject": "Espagnol",
    "level": "lycee",
    "year": "2nde",
    "content": "PRÉSENT DE L'INDICATIF\nVerbes en -ar : -o, -as, -a, -amos, -áis, -an.\nVerbes en -er : -o, -es, -e, -emos, -éis, -en.\nVerbes en -ir : -o, -es, -e, -imos, -ís, -en.\nIrréguliers fréquents : ser, estar, ir, tener, hacer, poder, querer.\n\nFUTUR SIMPLE\nInfinitif + terminaisons : -é, -ás, -á, -emos, -éis, -án.\nIrréguliers : tener → tendré, hacer → haré, poder → podré, decir → diré.\n\nCONDITIONNEL\nInfinitif + terminaisons de l'imparfait : -ía, -ías, -ía, -íamos, -íais, -ían."
  },
  {
    "title": "2nde · Subjonctif présent",
    "subject": "Espagnol",
    "level": "lycee",
    "year": "2nde",
    "content": "FORMATION\nRadical de la 1re personne du singulier au présent + terminaisons inversées :\nverbes en -ar : e, es, e, emos, éis, en.\nverbes en -er/-ir : a, as, a, amos, áis, an.\nEx. : hablar → que yo hable ; comer → que yo coma.\n\nEMPLOIS\nVolonté, souhait, émotion, doute, obligation : quiero que vengas (je veux que tu viennes).\nAprès « es necesario que », « ojalá » (pourvu que), « aunque » (bien que).\nIrréguliers : ser → sea, estar → esté, ir → vaya, tener → tenga, hacer → haga."
  },
  {
    "title": "2nde · Passé simple et imparfait",
    "subject": "Espagnol",
    "level": "lycee",
    "year": "2nde",
    "content": "PASSÉ SIMPLE (PRETÉRITO)\nVerbes en -ar : -é, -aste, -ó, -amos, -asteis, -aron.\nVerbes en -er/-ir : -í, -iste, -ió, -imos, -isteis, -ieron.\nIrréguliers : ser/ir → fui, fuiste, fue... ; tener → tuve ; hacer → hice ; decir → dije.\n\nIMPARFAIT\nVerbes en -ar : -aba, -abas, -aba, -ábamos, -abais, -aban.\nVerbes en -er/-ir : -ía, -ías, -ía, -íamos, -íais, -ían.\nIrréguliers : ser → era, ver → veía, ir → iba.\n\nEMPLOI\nPassé simple : actions ponctuelles et achevées.\nImparfait : descriptions, habitudes, arrière-plan du récit."
  },
  {
    "title": "2nde · Vocabulaire : société, voyages et médias",
    "subject": "Espagnol",
    "level": "lycee",
    "year": "2nde",
    "content": "VOYAGES\nel viaje, el avión, el tren, el billete, el hotel, la playa, la montaña, el paisaje, el equipaje.\n¿Dónde está...? / ¿Cómo se va a...?\n\nSOCIÉTÉ\nla sociedad, el ciudadano, los derechos, la igualdad, la pobreza, la educación, el trabajo, la familia.\nLa contaminación, el medio ambiente, el desarrollo sostenible.\n\nMÉDIAS\nlas noticias, el periódico, la televisión, los medios de comunicación, las redes sociales.\nExpresar una opinión : creo que..., en mi opinión..., estoy de acuerdo....\n\nCONNECTEURS\nporque, aunque, sin embargo, además, por lo tanto, primero, luego, finalmente."
  },
  {
    "title": "2nde · Endurance et planification de l'entraînement",
    "subject": "EPS",
    "level": "lycee",
    "year": "2nde",
    "content": "S'ENTRAÎNER RÉGULIÈREMENT\nAlterner efforts et récupération ; respecter les principes de progression (augmenter progressivement la durée/intensité).\nÉchauffement, corps de séance, retour au calme.\n\nINDICATEURS D'EFFORT\nFréquence cardiaque, allure, ressenti (échelle de Borg simplifiée).\nCalculer sa fréquence cardiaque maximale approximative : 220 − âge.\n\nSANTÉ ET RÉGULARITÉ\nL'activité physique régulière améliore l'endurance et la santé.\nÉviter le surentraînement, s'hydrater, dormir suffisamment."
  },
  {
    "title": "2nde · Sports collectifs : projet de jeu et arbitrage",
    "subject": "EPS",
    "level": "lycee",
    "year": "2nde",
    "content": "PROJET DE JEU\nDéfinir ensemble une organisation collective : attaque, défense, transitions.\nChaque joueur a un rôle et des responsabilités.\nObserver, s'adapter, coopérer.\n\nARBITRAGE\nConnaître les règles et les appliquer, gérer les conflits, prendre des décisions rapides.\nRespecter l'arbitre et les décisions prises.\n\nESPRIT SPORTIF\nFair-play, maîtrise de soi, respect de l'adversaire et des partenaires.\nLa défaite permet aussi de progresser."
  },
  {
    "title": "2nde · Expression corporelle et activités artistiques",
    "subject": "EPS",
    "level": "lycee",
    "year": "2nde",
    "content": "EXPRIMER UNE IDÉE AVEC SON CORPS\nUtiliser le corps, le regard, les gestes et le rythme pour créer un message ou une émotion.\nExplorer différentes qualités de mouvement (lent, rapide, ample, sec, fluide).\n\nCRÉATION COLLECTIVE\nImproviser, composer une chorégraphie ou une performance.\nSynchronisation avec le groupe et la musique, occupation de l'espace.\n\nREGARD ET RÉCEPTION\nPrésenter sa création devant un public, donner et recevoir un avis constructif."
  },
  {
    "title": "1re · La poésie du Moyen Âge au XVIIIe siècle",
    "subject": "Français",
    "level": "lycee",
    "year": "1re",
    "content": "FORMES ET COURANTS\nMoyen Âge : chansons de geste, poésie lyrique des troubadours et trouvères.\nRenaissance : poésie amoureuse et savante (Ronsard, Du Bellay, la Pléiade).\nBaroque (fin XVIe–XVIIe) : mouvements, métamorphoses, illusion, goût de l'éphémère.\nClassicisme (XVIIe) : ordre, mesure, clarté, imitation des Anciens (Boileau, Racine).\n\nPROCÉDÉS\nVers réguliers, rimes, sonorités, figures de style, images, registres lyrique et satirique.\nLa poésie sert à célébrer, émouvoir, louer, blâmer ou méditer."
  },
  {
    "title": "1re · La littérature d'idées du XVIe au XVIIIe siècle",
    "subject": "Français",
    "level": "lycee",
    "year": "1re",
    "content": "HUMANISME (XVIe)\nConfiance dans l'homme et la raison, retour aux textes antiques, goût du savoir.\nAuteurs : Rabelais, Montaigne, Érasme.\n\nLUMIÈRES (XVIIIe)\nCritique de l'absolutisme et des préjugés, défense de la tolérance et de la liberté de penser.\nVoltaire, Rousseau, Montesquieu, Diderot et l'Encyclopédie.\n\nFORMES ARGUMENTATIVES\nEssai, lettre philosophique, conte philosophique, dialogue, pamphlet, satire.\nProcédés : ironie, argumentation indirecte, apologue, exemples historiques."
  },
  {
    "title": "1re · Le roman du Moyen Âge au XXIe siècle",
    "subject": "Français",
    "level": "lycee",
    "year": "1re",
    "content": "ÉVOLUTION DU ROMAN\nMoyen Âge : roman de chevalerie (quête, merveilleux).\nXIXe : réalisme et naturalisme (Balzac, Flaubert, Zola) ; roman d'aventures.\nXXe–XXIe : renouvellement des formes (Proust, Céline, Camus, romans contemporains).\n\nPERSONNAGE ET POINT DE VUE\nHéros, anti-héros, narrateur omniscient, focalisation interne ou externe.\nLe roman explore la société, la psychologie et l'écriture.\n\nANALYSE\nÉtudier l'incipit, la description, le dialogue, la construction du personnage et la visée du récit."
  },
  {
    "title": "1re · Le théâtre du XVIIe au XXIe siècle",
    "subject": "Français",
    "level": "lycee",
    "year": "1re",
    "content": "TRAGÉDIE ET COMÉDIE\nTragédie : fatalité, personnages nobles, catharsis, registre soutenu.\nComédie : ridicules, satire sociale, rire, dénouement heureux.\nLe classicisme impose : unité de temps, de lieu, d'action, vraisemblance, bienséance.\n\nTHÉÂTRE MODERNE ET CONTEMPORAIN\nDrame romantique (Hugo), théâtre de l'absurde (Beckett, Ionesco), théâtre engagé (Brecht).\nLa mise en scène et les didascalies prennent une grande importance.\n\nOUTILS D'ANALYSE\nRépliques, monologues, apartés, didascalies, quiproquo, double énonciation."
  },
  {
    "title": "1re · Méthode du commentaire de texte",
    "subject": "Français",
    "level": "lycee",
    "year": "1re",
    "content": "ÉTAPES\n1. Lire plusieurs fois le texte et repérer l'idée principale.\n2. Analyser les procédés : figures de style, champs lexicaux, temps, rythme, sonorités, point de vue, registre.\n3. Construire un plan en deux ou trois axes qui suit le mouvement du texte.\n4. Rédiger une introduction, un développement organisé et une conclusion.\n\nINTRODUCTION\nPrésenter le texte (auteur, œuvre, date, genre), situer le passage, dégager la problématique et annoncer les axes.\n\nDÉVELOPPEMENT\nChaque partie comporte des citations précises analysées et reliées à un effet de sens.\nÉviter la paraphrase et le simple repérage sans interprétation."
  },
  {
    "title": "1re · Méthode de la dissertation littéraire",
    "subject": "Français",
    "level": "lycee",
    "year": "1re",
    "content": "ANALYSER LE SUJET\nRepérer les mots-clés, le type de question (citation, jugement à discuter), formuler une problématique.\n\nCONSTRUIRE UN PLAN\nPlan dialectique : thèse → antithèse → synthèse.\nPlan thématique : plusieurs aspects du sujet.\nChaque partie contient des sous-parties avec arguments et exemples précis.\n\nRÉDIGER\nIntroduction : accroche, analyse des termes, problématique, annonce du plan.\nDéveloppement : idée → argument → exemple littéraire analysé.\nConclusion : réponse claire à la problématique et ouverture.\nTransitions entre les parties."
  },
  {
    "title": "1re · Second degré : polynômes et équations",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "1re",
    "content": "TRINÔME DU SECOND DEGRÉ\nf(x) = ax² + bx + c (a ≠ 0).\nDiscriminant : Δ = b² − 4ac.\n\nRACINES\nSi Δ > 0 : deux racines x₁ = (−b − √Δ)/(2a) et x₂ = (−b + √Δ)/(2a).\nSi Δ = 0 : une racine double x = −b/(2a).\nSi Δ < 0 : aucune racine réelle.\n\nSIGNE ET FORME CANONIQUE\nForme canonique : a(x − α)² + β avec α = −b/(2a).\nSigne : du signe de a à l'extérieur des racines, signe contraire entre les racines.\nLe sommet de la parabole est (α ; β)."
  },
  {
    "title": "1re · Suites numériques",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "1re",
    "content": "SUITES ARITHMÉTIQUES\nuₙ₊₁ = uₙ + r ; terme général uₙ = u₀ + n r.\nSomme des n premiers termes : S = (n+1)(u₀ + uₙ)/2 (de 0 à n).\n\nSUITES GÉOMÉTRIQUES\nuₙ₊₁ = q uₙ ; terme général uₙ = u₀ × qⁿ.\nSomme : S = u₀ × (1 − q^(n+1))/(1 − q) si q ≠ 1.\n\nVARIATIONS\nÉtudier le signe de uₙ₊₁ − uₙ (ou comparer uₙ₊₁/uₙ à 1 si uₙ > 0).\nSens donnés par r pour une suite arithmétique, par q pour une suite géométrique."
  },
  {
    "title": "1re · Dérivation et applications",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "1re",
    "content": "NOMBRE DÉRIVÉ\nf'(a) = lim (f(a+h) − f(a))/h quand h → 0.\nf'(a) est le coefficient directeur de la tangente à la courbe en a.\nÉquation de la tangente : y = f'(a)(x − a) + f(a).\n\nFORMULES\n(xⁿ)' = n xⁿ⁻¹ ; (√x)' = 1/(2√x) ; (1/x)' = −1/x² ; (eˣ)' = eˣ.\n(u+v)' = u'+v' ; (uv)' = u'v + uv' ; (u/v)' = (u'v − uv')/v² ; (u(v))' = u'(v) × v'.\n\nVARIATIONS\nLe signe de f' donne les variations de f ; les changements de signe donnent les extremums."
  },
  {
    "title": "1re · Fonction exponentielle",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "1re",
    "content": "DÉFINITION\nLa fonction exponentielle est l'unique fonction f dérivable telle que f' = f et f(0) = 1.\nNotation exp(x) ou eˣ.\n\nPROPRIÉTÉS\ne^(a+b) = eᵃ × eᵇ ; e^(−a) = 1/eᵃ ; (eᵃ)ⁿ = e^(na).\ne⁰ = 1 ; eˣ > 0 pour tout réel x.\nLa fonction exp est strictement croissante sur ℝ.\nln(eˣ) = x et e^(ln x) = x pour x > 0.\n\nLIMITES ET DÉRIVÉE\nlim (x→+∞) eˣ = +∞ ; lim (x→−∞) eˣ = 0.\n(e^u)' = u' e^u."
  },
  {
    "title": "1re · Trigonométrie et produit scalaire",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "1re",
    "content": "CERCLE TRIGONOMÉTRIQUE\ncos²θ + sin²θ = 1 ; tan θ = sin θ / cos θ.\nValeurs remarquables : 0, π/6, π/4, π/3, π/2.\nFormules d'addition : cos(a+b) = cos a cos b − sin a sin b ; sin(a+b) = sin a cos b + cos a sin b.\n\nPRODUIT SCALAIRE\nu · v = x x' + y y' = ||u|| ||v|| cos(u,v).\nSi u · v = 0, les vecteurs sont orthogonaux."
  },
  {
    "title": "1re · Probabilités et statistiques",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "1re",
    "content": "PROBABILITÉS CONDITIONNELLES\nP(A | B) = P(A ∩ B) / P(B) si P(B) ≠ 0.\nP(A ∩ B) = P(B) × P(A | B).\nArbre pondéré : on multiplie les probabilités le long d'un chemin, on additionne les chemins.\n\nINDÉPENDANCE\nA et B sont indépendants si P(A ∩ B) = P(A) × P(B) (ou P(A | B) = P(A)).\n\nSTATISTIQUES\nÉtudier les séries : moyenne, médiane, quartiles, écart interquartile, diagramme en boîte.\nComparer deux séries et interpréter la dispersion."
  },
  {
    "title": "1re · L'Europe face aux révolutions (1789-1848)",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "1re",
    "content": "RÉVOLUTION FRANÇAISE ET EMPIRE\n1789 : Déclaration des droits de l'homme et du citoyen ; abolition des privilèges.\n1792 : République ; 1793–1794 : Terreur ; 1799 : coup d'État de Bonaparte.\n1804 : Code civil et Empire ; 1815 : chute de Napoléon.\n\nLE PRINTEMPS DES PEUPLES (1848)\nVague de révolutions en Europe contre les monarchies absolues ; revendications nationales et libérales.\nÉchec relatif mais diffusion des idées de liberté et de nation.\nHéritages : droits civiques, souveraineté nationale, nation."
  },
  {
    "title": "1re · La France dans l'entre-deux-guerres",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "1re",
    "content": "UNE FRANCE FRAGILISÉE\nSortie de la Première Guerre mondiale meurtrie (environ 1,4 million de morts), endettée.\nReconstruction économique, mais crises politiques et sociales.\n\nCRISE ET TENSIONS\nCrise de 1929, montée des ligues d'extrême droite, crises économiques et sociales.\nFront populaire (1936) : Léon Blum, accords Matignon (congés payés, semaine de 40 h, augmentation des salaires).\nMontée des tensions internationales à la fin des années 1930 → Seconde Guerre mondiale."
  },
  {
    "title": "1re · La Seconde Guerre mondiale et la reconstruction",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "1re",
    "content": "LE CONFLIT (1939-1945)\n1er septembre 1939 : invasion de la Pologne. 1940 : débâcle française, régime de Vichy, appel du 18 juin de De Gaulle.\n1941 : entrée en guerre de l'URSS et des États-Unis. 1942–1943 : tournant (Stalingrad, Midway, El Alamein).\n6 juin 1944 : débarquement de Normandie. 8 mai 1945 : capitulation allemande.\n\nSHOAH ET BILAN\nGénocide des Juifs d'Europe (environ 6 millions de victimes), camps, ghettos.\nBilan humain et matériel colossal ; première utilisation de la bombe atomique (Hiroshima, Nagasaki).\nReconstruction : ONU (1945), Plan Marshall, construction européenne."
  },
  {
    "title": "1re · Le monde depuis 1945 : guerre froide et décolonisation",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "1re",
    "content": "LA GUERRE FROIDE (1947-1991)\nAffrontement indirect entre les États-Unis et l'URSS : blocs, endiguement, course aux armements.\n1948–1949 : blocus de Berlin ; 1961 : mur de Berlin ; 1962 : crise des missiles de Cuba.\n1989 : chute du mur ; 1991 : fin de l'URSS.\n\nDÉCOLONISATION ET TIERS-MONDE\n1947 : indépendance de l'Inde ; 1955 : conférence de Bandung ; 1960 : indépendances africaines.\nGuerre d'Algérie (1954-1962), accords d'Évian.\nÉmergence du tiers-monde et du mouvement des non-alignés."
  },
  {
    "title": "1re · La métropolisation et les villes",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "1re",
    "content": "MÉTROPOLISATION\nConcentration croissante des populations, des activités et des fonctions de commandement dans les grandes villes.\nLes métropoles mondiales (New York, Londres, Tokyo, Paris...) sont connectées entre elles.\n\nORGANISATION DES VILLES\nCentre d'affaires, quartiers résidentiels, quartiers populaires, périphéries.\nÉtalement urbain et périurbanisation ; mobilités et transports.\nInégalités socio-spatiales et ségrégation.\n\nENJEUX\nDéveloppement durable, logement, transports, qualité de vie, artificialisation des sols."
  },
  {
    "title": "1re · Espaces productifs et flux mondialisés",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "1re",
    "content": "LES ESPACES PRODUCTIFS\nAgriculture, industrie, services et tourisme organisent les territoires.\nLes activités se concentrent dans des pôles dynamiques (métropoles, littoraux, technopôles).\n\nFLUX ET ÉCHANGES\nMarchandises (porte-conteneurs), capitaux, informations et personnes.\nLes firmes transnationales organisent des chaînes de valeur mondiales.\nLes hubs (ports, aéroports, plateformes logistiques) captent les flux.\n\nINÉGALITÉS\nDes territoires intégrés et dynamiques face à des espaces périphériques ou en reconversion.\nDépendance aux marchés mondiaux et vulnérabilité aux crises."
  },
  {
    "title": "1re · Environnement et développement durable",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "1re",
    "content": "ENJEUX ENVIRONNEMENTAUX\nChangement climatique, perte de biodiversité, pollution, épuisement des ressources.\nLes activités humaines sont responsables de ces pressions.\n\nDÉVELOPPEMENT DURABLE\nConcilier croissance économique, justice sociale et protection de l'environnement.\nTransition écologique : énergies renouvelables, sobriété, économie circulaire, adaptation.\n\nACTEURS ET ÉCHELLES\nÉtats, collectivités, entreprises, citoyens, ONG, accords internationaux (COP, Accord de Paris 2015).\nLes solutions varient selon les territoires et les niveaux de développement."
  },
  {
    "title": "1re · La bioéthique et le progrès scientifique",
    "subject": "EMC",
    "level": "lycee",
    "year": "1re",
    "content": "LES ENJEUX BIOÉTHIQUES\nLes progrès scientifiques (génétique, médecine, données de santé) posent des questions éthiques.\nBioéthique : réflexion sur les limites et les valeurs dans les pratiques médicales et biologiques.\n\nLE CADRE FRANÇAIS\nLois de bioéthique (révisées régulièrement) encadrent la recherche, le don d'organes, l'assistance médicale à la procréation, la génétique.\nLe Comité consultatif national d'éthique (CCNE) donne des avis.\n\nDÉBAT CITOYEN\nLes choix bioéthiques concernent toute la société : information, débat public, participation citoyenne."
  },
  {
    "title": "1re · Égalité entre les femmes et les hommes",
    "subject": "EMC",
    "level": "lycee",
    "year": "1re",
    "content": "UNE LONGUE LUTTE\nDroit de vote des femmes (1944), contraception (1967), IVG (1975), parité en politique (loi de 2000).\nL'égalité est un principe constitutionnel.\n\nINÉGALITÉS PERSISTANTES\nÉcarts de salaires, plafond de verre, répartition des tâches domestiques, violences sexistes et sexuelles.\n\nAGIR\nLois et sanctions, éducation à l'égalité, associations, campagnes de sensibilisation.\nLe sexisme et les stéréotypes se combattent dès l'école et dans les médias."
  },
  {
    "title": "1re · Protection de l'environnement et citoyenneté",
    "subject": "EMC",
    "level": "lycee",
    "year": "1re",
    "content": "UN ENJEU PLANÉTAIRE\nChangement climatique, pollution, biodiversité, ressources.\nLa protection de l'environnement est une responsabilité individuelle et collective.\n\nCADRE JURIDIQUE ET POLITIQUE\nCharte de l'environnement (2005), lois sur la transition énergétique, accords internationaux.\nLe principe pollueur-payeur et le principe de précaution.\n\nAGIR EN CITOYEN\nRéduire son empreinte, trier, consommer responsable, s'engager dans une association, participer aux débats publics."
  },
  {
    "title": "1re · Droits humains et solidarité internationale",
    "subject": "EMC",
    "level": "lycee",
    "year": "1re",
    "content": "DROITS HUMAINS\nDéclaration universelle des droits de l'homme (1948), Convention européenne des droits de l'homme.\nDroits civils, politiques, économiques, sociaux et culturels.\n\nORGANISATIONS INTERNATIONALES\nONU, Conseil de l'Europe, Cour européenne des droits de l'homme, ONG (Amnesty International, Médecins sans frontières...).\n\nSOLIDARITÉ INTERNATIONALE\nAide humanitaire, coopération au développement, justice internationale (CPI).\nAgir contre les inégalités mondiales et protéger les plus vulnérables."
  },
  {
    "title": "1re · Present perfect et past perfect approfondis",
    "subject": "Anglais",
    "level": "lycee",
    "year": "1re",
    "content": "PRESENT PERFECT SIMPLE ET CONTINUOUS\nSimple : expérience, bilan, résultat présent.\nContinuous : action commencée dans le passé qui continue ou vient de s'arrêter, insistance sur la durée.\nI have been working here for two years.\n\nPAST PERFECT ET PAST PERFECT CONTINUOUS\nPast perfect : action antérieure à une autre action passée.\nPast perfect continuous : insiste sur la durée ou la continuité d'une action antérieure.\nShe had been waiting for an hour when the bus finally arrived.\n\nMARQUEURS\nfor, since, ago, by the time, when, already, yet, ever, never."
  },
  {
    "title": "1re · Modaux et modalisation",
    "subject": "Anglais",
    "level": "lycee",
    "year": "1re",
    "content": "LES MODAUX\ncan/could, may/might, must, should, ought to, will/would, shall.\nIls expriment capacité, permission, probabilité, obligation, conseil, prévision.\n\nDEGRÉS DE CERTITUDE\nHe must be ill (très probable) ; he may/might be ill (possible) ; he can't be ill (impossible).\nShould + have + participe passé : regret ou reproche (You should have called me).\n\nMODALISATION AVEC LES ADVERBES\nperhaps, probably, certainly, obviously, definitely, likely.\nIt will probably rain tomorrow."
  },
  {
    "title": "1re · Voix passive et discours indirect",
    "subject": "Anglais",
    "level": "lycee",
    "year": "1re",
    "content": "PASSIVE VOICE\nbe + participe passé au temps voulu (+ by + agent).\nThe speech was given by the president. The results will be announced tomorrow.\nOn utilise le passif quand l'agent est inconnu ou sans importance.\n\nREPORTED SPEECH\nBackshift : present → past ; present perfect/past simple → past perfect ; will → would ; can → could ; must → had to.\nQuestions rapportées : ordre affirmatif.\nOrdres rapportés : tell someone to do / not to do.\nHe told me to wait."
  },
  {
    "title": "1re · Propositions relatives et phrase complexe",
    "subject": "Anglais",
    "level": "lycee",
    "year": "1re",
    "content": "RELATIVE CLAUSES\nwho (personne), which (chose), whose (possession), where (lieu), when (temps), that.\nDefining : information essentielle, sans virgules.\nNon-defining : information supplémentaire, entre virgules.\nThe book which I bought yesterday is fascinating.\n\nLIENS LOGIQUES\nalthough, even though, whereas, while, because, since, as, so that (but), in order to.\nConnecteurs de cause, conséquence, but, opposition, concession.\n\nSTRUCTURES\nIt is important that... ; I wish I were... ; so + adjectif + that."
  },
  {
    "title": "1re · Argumenter et débattre",
    "subject": "Anglais",
    "level": "lycee",
    "year": "1re",
    "content": "EXPRESSIONS POUR ARGUMENTER\nIn my view, from my point of view, I strongly believe that...\nIt seems to me that... / On the contrary...\nFirst of all, secondly, finally, in addition, moreover, however, nevertheless.\n\nNUANCER\nIt is true that... but... ; although... ; despite + nom / in spite of + nom.\nOn the one hand... on the other hand...\n\nCONCLUSION\nTo sum up, in conclusion, all things considered, on balance.\nEx. : To sum up, both solutions have advantages, but I believe the first one is more sustainable."
  },
  {
    "title": "1re · Société, environnement et technologies",
    "subject": "Anglais",
    "level": "lycee",
    "year": "1re",
    "content": "SOCIÉTÉ\nequality, diversity, poverty, inequality, social mobility, discrimination, human rights, citizenship.\nTo be aware of, to fight against, to struggle for, to raise awareness.\n\nENVIRONNEMENT\nclimate change, global warming, carbon footprint, renewable energy, deforestation, pollution, biodiversity.\nTo reduce, to recycle, to preserve, to protect, to adapt to.\nSustainable development, ecological transition.\n\nSCIENCES ET TECHNOLOGIES\ninnovation, research, artificial intelligence, data, privacy, ethical issues.\nTo develop, to improve, to replace, to depend on.\nEx. : Artificial intelligence raises important ethical questions."
  },
  {
    "title": "1re · La Terre, les êtres vivants et l'énergie",
    "subject": "SVT",
    "level": "lycee",
    "year": "1re",
    "content": "FLUX D'ÉNERGIE\nLe soleil est la source d'énergie principale des écosystèmes.\nLes végétaux chlorophylliens captent l'énergie lumineuse et produisent de la matière organique (photosynthèse).\nLes autres êtres vivants consomment cette matière organique (respiration).\n\nCYCLE DE LA MATIÈRE\nLe carbone circule entre l'atmosphère, les êtres vivants, les sols et les océans.\nLes décomposeurs recyclent la matière morte.\nLes écosystèmes sont caractérisés par un flux d'énergie et des cycles de matière."
  },
  {
    "title": "1re · Reproduction sexuée et brassage génétique",
    "subject": "SVT",
    "level": "lycee",
    "year": "1re",
    "content": "MÉIOSE\nDivision cellulaire qui produit des cellules reproductrices (gamètes) à moitié du nombre de chromosomes (23 chez l'humain).\nElle mélange les chromosomes et les allèles : brassage génétique.\n\nFÉCONDATION\nRéunion d'un spermatozoïde et d'un ovule : rétablit le nombre de chromosomes (46).\nLa diversité génétique de la descendance vient du brassage inter et intrachromosomique et de la fécondation aléatoire.\n\nCONSÉQUENCES\nChaque individu est génétiquement unique (sauf jumeaux monozygotes)."
  },
  {
    "title": "1re · Le système immunitaire",
    "subject": "SVT",
    "level": "lycee",
    "year": "1re",
    "content": "RÉPONSE IMMUNITAIRE\nInnée : barrières naturelles puis réaction inflammatoire et phagocytose (rapide, non spécifique).\nAdaptative : lymphocytes T et B, production d'anticorps spécifiques, mémoire immunitaire.\nLa coopération entre les deux réponses assure la défense de l'organisme.\n\nVACCINATION\nStimulation de la mémoire immunitaire avec un antigène inoffensif.\nRéponse plus rapide et plus intense lors d'un contact ultérieur avec le pathogène.\n\nDYSFONCTIONNEMENTS\nAllergies (réaction excessive), maladies auto-immunes (attaque du soi), VIH/SIDA (destruction des lymphocytes T4)."
  },
  {
    "title": "1re · Géologie : une planète active",
    "subject": "SVT",
    "level": "lycee",
    "year": "1re",
    "content": "LA TECTONIQUE DES PLAQUES\nLa lithosphère est découpée en plaques mobiles sur l'asthénosphère.\nMouvements : divergence aux dorsales, convergence aux zones de subduction et de collision, coulissage aux failles.\n\nMAGMATISME ET MÉTAMORPHISME\nLe magma se forme par fusion partielle des roches en profondeur.\nVolcanisme aux dorsales et aux zones de subduction.\nMétamorphisme : transformation des roches à l'état solide sous l'effet de la pression et de la température.\n\nCYCLE DES ROCHES\nMagmatiques, sédimentaires et métamorphiques se transforment au cours du temps."
  },
  {
    "title": "1re · Écologie et développement durable",
    "subject": "SVT",
    "level": "lycee",
    "year": "1re",
    "content": "BIODIVERSITÉ ET ÉCOSYSTÈMES\nDiversité des espèces, des milieux et des interactions.\nLes écosystèmes fournissent des services (nourriture, eau, régulation du climat, pollinisation).\n\nPRESSIONS HUMAINES\nPollution, destruction des habitats, surexploitation, changement climatique, espèces envahissantes.\nConséquences sur la biodiversité et les sociétés humaines.\n\nGESTION DURABLE\nAires protégées, gestion des ressources, restauration des milieux, éducation et participation citoyenne.\nLe développement durable concilie protection de l'environnement et besoins des sociétés."
  },
  {
    "title": "1re · Mouvement et forces : deuxième loi de Newton",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "1re",
    "content": "DEUXIÈME LOI DE NEWTON\nΣ F = m × a (somme des forces en N, masse en kg, accélération en m/s²).\nLe vecteur accélération a la même direction et le même sens que la somme des forces.\n\nCHUTE LIBRE\nSans frottements, tous les objets chutent avec la même accélération g ≈ 9,8 m/s².\nLe poids P = m × g.\n\nMOUVEMENT DANS UN CHAMP UNIFORME\nProjectile : vitesse horizontale constante et accélération verticale due à la pesanteur.\nMouvement circulaire uniforme : accélération centripète dirigée vers le centre."
  },
  {
    "title": "1re · Travail, énergie et conservation",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "1re",
    "content": "TRAVAIL D'UNE FORCE\nW = F × d × cos(α) (force constante, en joules).\nTravail moteur si la force favorise le mouvement, résistant sinon.\nLe poids travaille lors d'une chute : W = m g h.\n\nÉNERGIE MÉCANIQUE\nEm = Ec + Ep.\nEc = ½ m v² ; Ep = m g h (près de la Terre).\nSi les forces non conservatives sont négligeables, Em se conserve.\n\nFORCES CONSERVATIVES ET NON CONSERVATIVES\nLe poids est conservatif ; les frottements sont non conservatifs et dissipent de l'énergie sous forme de chaleur."
  },
  {
    "title": "1re · Lumière et spectroscopie",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "1re",
    "content": "SPECTRES LUMINEUX\nSpectre continu (source chaude), spectre de raies d'émission (gaz excité), spectre d'absorption (gaz froid traversé par la lumière).\nChaque élément chimique possède un spectre de raies qui lui est propre : c'est une empreinte.\n\nLONGUEUR D'ONDE ET ÉNERGIE\nLa lumière est une onde ; la longueur d'onde λ caractérise la couleur (visible : environ 400 à 800 nm).\nÉnergie d'un photon : E = h × c / λ (h constante de Planck).\nPlus la longueur d'onde est petite, plus l'énergie est grande.\n\nLOIS DE SNEL-DESCARTES\nRéfraction : n₁ sin(i₁) = n₂ sin(i₂). Indice de réfraction n = c / v."
  },
  {
    "title": "1re · Structure et propriétés des molécules",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "1re",
    "content": "LIAISON COVALENTE\nMise en commun d'électrons entre atomes pour former une molécule.\nLiaison simple, double ou triple selon le nombre de doublets partagés.\nReprésentation de Lewis : atomes, doublets liants et non liants.\n\nGÉOMÉTRIE ET POLARITÉ\nLa géométrie d'une molécule dépend des doublets liants et non liants (modèle VSEPR simplifié).\nMolécule polaire si répartition asymétrique des charges ; apolaire sinon.\nLes interactions entre molécules (liaisons hydrogène, forces de Van der Waals) expliquent les propriétés physiques (solubilité, température d'ébullition).\n\nFONCTIONS ORGANIQUES\nGroupes caractéristiques : alcool, aldéhyde, cétone, acide carboxylique, ester..."
  },
  {
    "title": "1re · Transformations chimiques et avancement",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "1re",
    "content": "TABLEAU D'AVANCEMENT\nIl suit l'évolution des quantités de matière des réactifs et des produits au cours d'une transformation.\nÉtat initial, en cours (avancement x), état final.\n\nRÉACTIF LIMITANT\nLe réactif entièrement consommé en premier limite la transformation.\nL'avancement maximal correspond à l'épuisement du réactif limitant.\n\nRENDEMENT\nRendement = quantité de produit réellement obtenue / quantité maximale théorique.\nLes pertes et réactions parasites réduisent le rendement."
  },
  {
    "title": "1re · Marchés et défaillances du marché",
    "subject": "SES",
    "level": "lycee",
    "year": "1re",
    "content": "LE MARCHÉ CONCURRENTIEL\nOffre et demande déterminent le prix d'équilibre.\nConcurrence pure et parfaite : atomicité, homogénéité, transparence, libre entrée, mobilité des facteurs.\n\nDÉFAILLANCES DU MARCHÉ\nMonopoles et pouvoirs de marché.\nExternalités : effets positifs ou négatifs sur des tiers non compensés par le marché.\nBiens communs (rivalité et non-exclusion) et biens publics.\nAsymétries d'information (sélection adverse, aléa moral).\n\nRÉGULATION\nL'État intervient : lois, taxes, subventions, réglementation, biens publics."
  },
  {
    "title": "1re · Le financement de l'économie",
    "subject": "SES",
    "level": "lycee",
    "year": "1re",
    "content": "LES BESOINS DE FINANCEMENT\nLes agents économiques (entreprises, ménages, États) ont besoin de capitaux pour investir, consommer ou se financer.\nLe financement peut être interne (autofinancement) ou externe.\n\nFINANCEMENT EXTERNE\nFinancement indirect : crédit bancaire (banques).\nFinancement direct : émission d'actions ou d'obligations sur les marchés financiers.\n\nMARCHÉS FINANCIERS\nMarché primaire (émissions) et secondaire (échanges de titres).\nRôle des taux d'intérêt et des anticipations.\nLes bulles spéculatives et crises financières montrent les limites."
  },
  {
    "title": "1re · Monnaie et politique monétaire",
    "subject": "SES",
    "level": "lycee",
    "year": "1re",
    "content": "CRÉATION MONÉTAIRE\nLes banques commerciales créent de la monnaie en accordant des crédits.\nLa banque centrale émet la monnaie fiduciaire et régule la monnaie scripturale.\n\nPOLITIQUE MONÉTAIRE\nLa banque centrale (BCE en zone euro) fixe les taux directeurs pour agir sur l'inflation, la croissance et l'emploi.\nPolitique expansionniste (baisse des taux) ou restrictive (hausse des taux).\n\nINFLATION ET DÉFLATION\nInflation : hausse durable des prix qui érode le pouvoir d'achat.\nDéflation : baisse générale des prix, risque de blocage de l'économie."
  },
  {
    "title": "1re · Socialisation, normes et rôles",
    "subject": "SES",
    "level": "lycee",
    "year": "1re",
    "content": "LA SOCIALISATION\nProcessus par lequel un individu apprend les normes et valeurs de sa société.\nSocialisation primaire (famille, école) et secondaire (travail, pairs, médias).\n\nNORMES, VALEURS ET RÔLES\nValeurs : principes idéaux (liberté, égalité, réussite).\nNormes : règles concrètes de comportement.\nRôles : comportements attendus selon le statut (élève, parent, professionnel).\n\nSOCIALISATION DIFFÉRENCIÉE\nSelon le genre, le milieu social, l'âge.\nStéréotypes et préjugés peuvent être intériorisés puis remis en question."
  },
  {
    "title": "1re · Inégalités et justice sociale",
    "subject": "SES",
    "level": "lycee",
    "year": "1re",
    "content": "INÉGALITÉS ÉCONOMIQUES ET SOCIALES\nInégalités de revenus et de patrimoine ; inégalités scolaires, de santé, de genre, territoriales.\nMesures : rapport interdécile, coefficient de Gini.\n\nJUSTICE SOCIALE\nÉgalité des chances, égalité des droits, équité.\nRedistribution verticale (impôts progressifs, prestations sociales) et horizontale.\nServices collectifs (éducation, santé) réduisent les inégalités.\n\nDÉBATS\nEfficacité économique et équité ; rôle de l'État-providence ; discriminations positives."
  },
  {
    "title": "1re · Représentation des données",
    "subject": "NSI / Informatique",
    "level": "lycee",
    "year": "1re",
    "content": "TYPES DE DONNÉES\nEntiers (int), nombres à virgule flottante (float), chaînes de caractères (str), booléens (bool).\nEn Python, les types sont associés aux valeurs.\n\nREPRÉSENTATION BINAIRE\nUn entier est stocké en binaire (base 2).\nConversion binaire → décimal : somme des puissances de 2.\nUn flottant est une approximation (limites de précision, erreurs d'arrondi).\nUne chaîne est une séquence de caractères codés (Unicode/ASCII).\n\nOPÉRATIONS\nDivision entière //, modulo %, comparaisons, conversions int(), float(), str()."
  },
  {
    "title": "1re · Python : conditions et boucles",
    "subject": "NSI / Informatique",
    "level": "lycee",
    "year": "1re",
    "content": "ALGORITHMIQUE DE BASE\nUne variable stocke une valeur ; une instruction modifie l'état du programme.\nEntrées/sorties : input(), print().\n\nCONDITIONS\nif condition: ... elif ...: ... else: ...\nComparaisons : ==, !=, <, <=, >, >=.\nOpérateurs logiques : and, or, not.\n\nBOUCLES\nfor i in range(n): ... (répétition connue).\nwhile condition: ... (répétition tant que la condition est vraie).\nAttention aux boucles infinies et à l'indentation en Python."
  },
  {
    "title": "1re · Listes et dictionnaires",
    "subject": "NSI / Informatique",
    "level": "lycee",
    "year": "1re",
    "content": "LISTES\nSéquence ordonnée et modifiable d'éléments.\nAccès par indice : liste[0] ; longueur : len(liste).\nParcours : for x in liste: ... ou for i in range(len(liste)): ...\nMéthodes : append(), pop(), remove(), sort().\n\nDICTIONNAIRES\nCollection de couples clé → valeur, sans ordre garanti (ordre d'insertion conservé depuis Python 3.7).\nAccès : d['clé'] ; ajout/modification : d['clé'] = valeur.\nParcours : for cle in d: ... ou d.items().\n\nCOMPLEXITÉ INTUITIVE\nRechercher dans une liste coûte O(n) ; dans un dictionnaire, environ O(1)."
  },
  {
    "title": "1re · Recherche et tri",
    "subject": "NSI / Informatique",
    "level": "lycee",
    "year": "1re",
    "content": "RECHERCHE LINÉAIRE\nParcourir les éléments un par un jusqu'à trouver la valeur.\nComplexité O(n) : le temps augmente avec la taille des données.\n\nRECHERCHE DICHOTOMIQUE\nSur une liste triée : comparer la valeur au milieu et éliminer la moitié à chaque étape.\nComplexité O(log n), beaucoup plus rapide sur de grands tableaux.\n\nTRI\nTri par sélection, tri par insertion, tri par bulles (algorithmes simples).\nTri par comparaison : complexité en O(n log n) pour les algorithmes efficaces (tri fusion, tri rapide).\nUn algorithme de tri échange les éléments jusqu'à obtenir l'ordre croissant."
  },
  {
    "title": "1re · Subjonctif et expressions de volonté",
    "subject": "Espagnol",
    "level": "lycee",
    "year": "1re",
    "content": "SUBJONCTIF PRÉSENT\nFormation : base de la 1re personne du présent + terminaisons inversées.\nIrréguliers : ser → sea, estar → esté, ir → vaya, tener → tenga, hacer → haga, poder → pueda, querer → quiera.\n\nEMPLOIS\nVolonté : quiero que vengas (je veux que tu viennes).\nSouhait : ojalá llueva (pourvu qu'il pleuve).\nÉmotion : me alegra que estés aquí.\nDoute, obligation, but (para que), concession (aunque).\n\nSUBJONCTIF IMPARFAIT\nBase de la 3e personne du pluriel du passé simple + -ra, -ras, -ra, -ramos, -rais, -ran."
  },
  {
    "title": "1re · Temps du passé et récit",
    "subject": "Espagnol",
    "level": "lycee",
    "year": "1re",
    "content": "PASSÉ SIMPLE (PRETÉRITO)\nActions ponctuelles et achevées : ayer fui al cine.\nConjugaison : -é/-aste/-ó/-amos/-asteis/-aron ; -í/-iste/-ió/-imos/-isteis/-ieron.\nIrréguliers : ser/ir (fui...), estar (estuve...), tener (tuve...), hacer (hice...), poder (pude...), decir (dije...).\n\nIMPARFAIT\nDescriptions et habitudes : cuando era niño, jugaba al fútbol.\n-ser → era, ir → iba, ver → veía.\n\nPLUS-QUE-PARFAIT\nhabía + participe passé : action antérieure à une autre action passée.\n\nRÉCIT\nPassé simple pour les actions, imparfait pour le décor et les descriptions."
  },
  {
    "title": "1re · Phrases hypothétiques",
    "subject": "Espagnol",
    "level": "lycee",
    "year": "1re",
    "content": "HYPOTHÈSE RÉELLE\nSi + présent de l'indicatif + futur/présent : Si llueve, cogeré el paraguas.\n\nHYPOTHÈSE POSSIBLE OU IRRÉELLE DANS LE PRÉSENT\nSi + imparfait de l'indicatif + conditionnel présent : Si tuviera dinero, viajaría.\n\nHYPOTHÈSE IRRÉELLE DANS LE PASSÉ\nSi + plus-que-parfait du subjonctif + conditionnel passé (ou plus-que-parfait) :\nSi hubiera sabido, habría venido.\n\nAUTRES EXPRESSIONS\nOjalá + subjonctif (souhait), como si + subjonctif imparfait."
  },
  {
    "title": "1re · Argumenter et débattre",
    "subject": "Espagnol",
    "level": "lycee",
    "year": "1re",
    "content": "EXPRIMER SON OPINION\nCreo que..., pienso que..., me parece que..., en mi opinión...\nEstoy de acuerdo / no estoy de acuerdo. Estoy a favor de / en contra de.\n\nCONNECTEURS\npor un lado... por otro lado... ; además ; sin embargo ; por lo tanto ; aunque ; porque ; ya que.\nPara empezar, luego, por último, en conclusión.\n\nNUANCER\nEs verdad que... pero... ; no cabe duda de que... ; es posible que + subjonctif.\nEx. : Es posible que la solución sea compleja."
  },
  {
    "title": "1re · Planifier et gérer un entraînement",
    "subject": "EPS",
    "level": "lycee",
    "year": "1re",
    "content": "PRINCIPES D'ENTRAÎNEMENT\nSurcharge progressive, récupération, régularité, spécificité, réversibilité.\nAlterner séances intenses et récupération.\n\nCONSTRUIRE UNE SÉANCE\nÉchauffement (général puis spécifique), corps de séance, retour au calme.\nDosage de l'intensité (fréquence cardiaque, ressenti, allure).\n\nSUIVRE SES PROGRÈS\nTenir un carnet d'entraînement, fixer des objectifs réalistes, adapter l'effort.\nPrévenir les blessures et le surentraînement."
  },
  {
    "title": "1re · Stratégie collective et arbitrage",
    "subject": "EPS",
    "level": "lycee",
    "year": "1re",
    "content": "STRATÉGIE D'ÉQUIPE\nDéfinir un projet de jeu : rôles, placement, organisation offensive et défensive.\nS'adapter à l'adversaire et aux situations de jeu.\n\nARBITRAGE\nConnaître les règles, observer, décider et communiquer clairement.\nAccepter les décisions et gérer les tensions.\n\nFAIR-PLAY\nRespecter l'adversaire, les partenaires et l'arbitre.\nL'esprit sportif prime sur le résultat."
  },
  {
    "title": "1re · Activités physiques et santé",
    "subject": "EPS",
    "level": "lycee",
    "year": "1re",
    "content": "BÉNÉFICES DE L'ACTIVITÉ PHYSIQUE\nAméliore la condition physique, le système cardiovasculaire, la santé mentale et le bien-être.\nPrévient certaines maladies et réduit le stress.\n\nHYGIÈNE DE VIE\nAlimentation équilibrée, hydratation, sommeil, absence de tabac/alcool.\nAdapter l'activité à son état de santé.\n\nSÉCURITÉ\nÉchauffement, respect des règles, matériel adapté, connaissance de ses limites.\nEn cas de douleur ou de malaise, arrêter et alerter."
  },
  {
    "title": "Terminale · La conscience et l'inconscient",
    "subject": "Philosophie",
    "level": "lycee",
    "year": "Terminale",
    "content": "LE SUJET ET LA CONSCIENCE\nLa conscience est la capacité de se représenter soi-même et le monde.\nDescartes : le cogito (« je pense donc je suis ») fonde la certitude du sujet.\nLa conscience morale distingue le bien et le mal ; la conscience psychologique permet de se connaître.\n\nL'INCONSCIENT\nFreud montre que l'activité psychique comporte une part inconsciente (rêves, lapsus, refoulement).\nL'inconscient ne signifie pas l'absence de pensée mais une instance qui échappe à la conscience claire.\nNietzsche critique la prétendue transparence du sujet.\n\nPROBLÉMATIQUES\nLe sujet est-il maître de lui-même ? Puis-je être responsable de ce que je ne connais pas de moi ?"
  },
  {
    "title": "Terminale · La liberté et le déterminisme",
    "subject": "Philosophie",
    "level": "lycee",
    "year": "Terminale",
    "content": "LIBRE ARBITRE ET DÉTERMINISME\nLe libre arbitre est la capacité de choisir sans être entièrement déterminé.\nLe déterminisme affirme que tout événement a une cause (nature, société, inconscient).\nSpinoza : la liberté consiste à connaître les causes qui nous déterminent.\n\nEXISTENTIALISME\nSartre : « l'homme est condamné à être libre » ; l'existence précède l'essence, nous sommes responsables de nos choix.\n\nLIBERTÉ ET LOI\nRousseau : obéir à la loi que l'on s'est prescrite, c'est être libre.\nLa liberté politique s'exerce dans le cadre des lois."
  },
  {
    "title": "Terminale · La vérité et la science",
    "subject": "Philosophie",
    "level": "lycee",
    "year": "Terminale",
    "content": "VÉRITÉ ET OPINION\nL'opinion est une croyance non vérifiée ; la vérité suppose la raison et la démonstration.\nPlaton : le monde sensible n'est qu'apparence, la vérité réside dans les Idées.\n\nVÉRITÉ ET SCIENCE\nLa science cherche des lois universelles vérifiables par l'expérience et la raison.\nPopper : une théorie scientifique doit être falsifiable (pouvoir être réfutée).\nLe relativisme soutient que la vérité dépend de chaque culture ou individu ; critique.\n\nVÉRITÉ ET LIBERTÉ\nKant : oser penser par soi-même (les Lumières).\nLa vérité est une valeur qui engage la responsabilité du sujet."
  },
  {
    "title": "Terminale · Morale, devoir et justice",
    "subject": "Philosophie",
    "level": "lycee",
    "year": "Terminale",
    "content": "LA MORALE ET LE DEVOIR\nKant : agir moralement, c'est agir par devoir, selon une règle universalisable (l'impératif catégorique).\nL'utilitarisme (Bentham, Mill) : une action est juste si elle maximise le bien-être du plus grand nombre.\nAristote : la vertu est un juste milieu entre deux excès.\n\nJUSTICE ET DROIT\nLa justice commutative (égalité des échanges) et distributive (répartition équitable).\nRawls : la justice comme équité, derrière un « voile d'ignorance ».\nDroit naturel et droit positif ; la loi peut être injuste."
  },
  {
    "title": "Terminale · Art, bonheur et sens de l'existence",
    "subject": "Philosophie",
    "level": "lycee",
    "year": "Terminale",
    "content": "L'ART\nL'art est création, expression et représentation.\nKant : le beau procure un plaisir désintéressé ; le jugement de goût est universel.\nL'art peut dévoiler une vérité (Heidegger) ou critiquer la société.\n\nLE BONHEUR\nAristote : le bonheur est la fin de l'homme, atteint par la vertu et la contemplation.\nÉpicure : le plaisir est absence de douleur (ataraxie), plaisirs simples et amitié.\nLe désir peut être source de souffrance (Bouddha, Schopenhauer).\n\nSENS DE L'EXISTENCE\nL'homme est un être de désir et de projets ; la question du sens traverse la philosophie."
  },
  {
    "title": "Terminale · Limites et continuité",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "Terminale",
    "content": "LIMITES DE FONCTIONS\nLimite en un point ou à l'infini. Limites usuelles à connaître.\nLimites des fonctions rationnelles, exponentielles, logarithmes.\nAsymptotes : horizontale, verticale, oblique.\n\nCONTINUITÉ\nUne fonction f est continue en a si lim (x→a) f(x) = f(a).\nThéorème des valeurs intermédiaires : si f est continue sur [a ; b] et si k est entre f(a) et f(b), alors l'équation f(x) = k a au moins une solution.\nCorollaire : si f est continue et strictement monotone, la solution est unique."
  },
  {
    "title": "Terminale · Dérivation, convexité et optimisation",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "Terminale",
    "content": "DÉRIVÉE ET VARIATIONS\nLe signe de f' donne les variations de f ; f'(x) = 0 avec changement de signe donne un extremum.\nFonctions composées : (f(ax + b))' = a f'(ax + b).\n\nCONVEXITÉ\nFonction convexe : la courbe est au-dessus de ses tangentes.\nFonction concave : la courbe est en dessous de ses tangentes.\nLe signe de f'' (dérivée seconde) renseigne sur la convexité.\nPoint d'inflexion : la convexité change.\n\nOPTIMISATION\nRechercher un maximum ou minimum sur un intervalle : dérivée, tableau de signes, valeurs aux bornes."
  },
  {
    "title": "Terminale · Logarithme et exponentielle",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "Terminale",
    "content": "LOGARITHME NÉPÉRIEN\nln est la primitive de 1/x qui s'annule en 1.\nln(ab) = ln a + ln b ; ln(a/b) = ln a − ln b ; ln(aⁿ) = n ln a.\nln 1 = 0 ; ln e = 1.\nLimites : lim (x→0+) ln x = −∞ ; lim (x→+∞) ln x = +∞.\n(ln u)' = u'/u.\n\nEXPONENTIELLE\nexp est la fonction réciproque de ln : e^(ln x) = x pour x > 0.\ne^(a+b) = eᵃ eᵇ ; (e^u)' = u' e^u.\nCroissances comparées : eˣ/x → +∞ et ln x / x → 0 quand x → +∞."
  },
  {
    "title": "Terminale · Primitives et intégrales",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "Terminale",
    "content": "PRIMITIVES\nF est une primitive de f sur I si F' = f.\nPrimitives usuelles : xⁿ → xⁿ⁺¹/(n+1), 1/x → ln x, eˣ → eˣ.\nUne primitive est définie à une constante près.\n\nINTÉGRALE\n∫ab f(x) dx = F(b) − F(a) (théorème fondamental).\nPropriétés : linéarité, additivité, positivité.\nL'intégrale représente l'aire sous la courbe (en unités d'aire).\nValeur moyenne de f sur [a;b] : (1/(b−a)) ∫ab f(x) dx.\n\nINTÉGRATION PAR PARTIES\n∫ u'v = [uv] − ∫ uv'."
  },
  {
    "title": "Terminale · Probabilités, échantillonnage et statistiques",
    "subject": "Mathématiques",
    "level": "lycee",
    "year": "Terminale",
    "content": "VARIABLES ALÉATOIRES\nUne variable aléatoire X prend des valeurs avec certaines probabilités.\nEspérance E(X) : valeur moyenne attendue.\nVariance V(X) et écart-type σ(X) mesurent la dispersion.\n\nLOI BINOMIALE\nÉpreuve de Bernoulli (succès/échec, probabilité p) répétée n fois de façon indépendante.\nX ~ B(n ; p) : P(X = k) = C(n,k) pᵏ (1−p)^(n−k).\nE(X) = np ; V(X) = np(1−p).\n\nÉCHANTILLONNAGE ET ESTIMATION\nIntervalle de fluctuation, intervalle de confiance.\nPlus la taille de l'échantillon est grande, plus l'estimation est précise."
  },
  {
    "title": "Terminale · Démocraties et totalitarismes (1919-1939)",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "Terminale",
    "content": "L'APRÈS-GUERRE\nTraité de Versailles (1919), SDN, fragilité des démocraties libérales.\nCrise de 1929 et montée des extrêmes.\n\nTOTALITARISMES\nURSS stalinienne : collectivisation, planification, terreur, goulags, culte du chef.\nAllemagne nazie : IIIe Reich (1933), racisme, antisémitisme, propagande, réarmement.\nItalie fasciste : Mussolini, nationalisme, corporatisme.\n\nDÉMOCRATIES FRAGILISÉES\nFrance : instabilité, ligues, Front populaire (1936).\nRoyaume-Uni et États-Unis : crises mais maintien des institutions démocratiques."
  },
  {
    "title": "Terminale · La Seconde Guerre mondiale et la reconstruction",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "Terminale",
    "content": "LE CONFLIT MONDIAL\n1939–1945 : invasion de la Pologne, guerre éclair, opération Barbarossa (1941), Pearl Harbor.\n1942–1943 : tournant (Stalingrad, Midway, El Alamein).\n1944 : débarquement de Normandie, libération de Paris.\n1945 : capitulations allemande (8 mai) et japonaise (2 septembre), bombes atomiques.\n\nVIOLENCES ET GÉNOCIDES\nShoah : génocide des Juifs d'Europe (environ 6 millions de victimes).\nBombardements massifs, violences contre les civils, résistances.\n\nRECONSTRUCTION ET ORDRE MONDIAL\nONU (1945), procès de Nuremberg, plan Marshall, début de la guerre froide."
  },
  {
    "title": "Terminale · Le monde depuis 1945",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "Terminale",
    "content": "GUERRE FROIDE ET DÉCOLONISATION\n1947–1991 : affrontement Est-Ouest (États-Unis/URSS), blocs, course aux armements.\n1948-1949 : blocus de Berlin ; 1961 : mur ; 1962 : crise de Cuba ; 1989 : chute du mur ; 1991 : fin de l'URSS.\nDécolonisations : Inde (1947), Afrique (1960), Algérie (1962).\n\nMONDIALISATION ET NOUVEL ORDRE MONDIAL\nDepuis 1991 : États-Unis hyperpuissance, émergence de la Chine, multipolarité.\nMondialisation économique, firmes transnationales, migrations, organisations internationales.\nNouvelles tensions : terrorisme, conflits régionaux, crises climatiques."
  },
  {
    "title": "Terminale · Espaces mondialisés : métropoles, littoraux et flux",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "Terminale",
    "content": "MÉTROPOLES MONDIALES\nVilles globales qui concentrent les fonctions de commandement (finance, recherche, culture).\nElles sont connectées par des réseaux (aéroports, câbles sous-marins, bourses).\nInégalités internes et ségrégation socio-spatiale.\n\nLITTORAUX ET FLUX\nConcentration des populations et activités sur les littoraux.\nGrands ports et routes maritimes ; conteneurisation.\nLes espaces les mieux intégrés captent les flux ; les périphéries restent à l'écart."
  },
  {
    "title": "Terminale · Environnement, ressources et climat",
    "subject": "Histoire-Géographie",
    "level": "lycee",
    "year": "Terminale",
    "content": "CHANGEMENT CLIMATIQUE\nCauses anthropiques : émissions de gaz à effet de serre, déforestation, agriculture, transport.\nConséquences : hausse des températures, fonte des glaces, montée des eaux, événements extrêmes.\n\nRESSOURCES ET TENSIONS\nEau, énergies fossiles, minerais, terres agricoles.\nInégalités d'accès et risques de conflits.\nTransition énergétique et énergies renouvelables.\n\nGOUVERNANCE MONDIALE\nCOP, Accord de Paris (2015), objectifs de développement durable (ODD).\nLes États, entreprises et citoyens doivent agir ensemble."
  },
  {
    "title": "Terminale · Démocratie et défiance citoyenne",
    "subject": "EMC",
    "level": "lycee",
    "year": "Terminale",
    "content": "LA DÉMOCRATIE REPRÉSENTATIVE\nLe peuple élit des représentants qui votent les lois et gouvernent.\nSéparation des pouvoirs, pluralisme, élections libres, État de droit.\n\nCRISE DE LA DÉMOCRATIE ?\nAbstention, défiance envers les institutions, populisme, désinformation.\nCauses : inégalités, sentiment de ne pas être représenté, complexité des décisions.\n\nRÉPONSES\nParticipation citoyenne (conseils citoyens, référendums, budgets participatifs), transparence, éducation aux médias."
  },
  {
    "title": "Terminale · Bioéthique et progrès scientifiques",
    "subject": "EMC",
    "level": "lycee",
    "year": "Terminale",
    "content": "PROGRÈS ET RESPONSABILITÉ\nLes sciences (génétique, neurosciences, IA, santé) posent des questions éthiques.\nIl faut concilier liberté de la recherche et protection des personnes.\n\nBIOÉTHIQUE\nEncadrement des pratiques médicales : don d'organes, AMP, tests génétiques, fin de vie.\nLe CCNE et les lois de bioéthique organisent le débat.\n\nDÉBAT PUBLIC\nLes citoyens doivent être informés et participer aux choix de société."
  },
  {
    "title": "Terminale · Laïcité et libertés",
    "subject": "EMC",
    "level": "lycee",
    "year": "Terminale",
    "content": "LA LAÏCITÉ FRANÇAISE\nSéparation des Églises et de l'État (loi de 1905).\nLiberté de conscience, égalité des citoyens, neutralité de l'État.\nÀ l'école, la laïcité garantit la liberté de croire ou de ne pas croire.\n\nLIBERTÉS ET LIMITES\nLiberté d'expression, de culte, de réunion ; limites : ordre public, droits d'autrui.\nLa laïcité protège les libertés et permet le vivre-ensemble.\n\nDÉFIS\nDiscriminations, replis identitaires, respect du pluralisme."
  },
  {
    "title": "Terminale · Solidarité et droits humains dans le monde",
    "subject": "EMC",
    "level": "lycee",
    "year": "Terminale",
    "content": "DROITS HUMAINS\nDéclaration universelle (1948), Convention européenne des droits de l'homme, droits de l'enfant.\nDroits civils, politiques, sociaux, économiques et culturels.\n\nORGANISATIONS ET ACTIONS\nONU, ONG, Cour européenne des droits de l'homme, Cour pénale internationale.\nAide humanitaire, coopération, protection des réfugiés (HCR).\n\nENGAGEMENT CITOYEN\nSolidarité locale et internationale, bénévolat, éducation au développement durable.\nAgir pour l'égalité et la dignité de tous."
  },
  {
    "title": "Terminale · Maîtriser les temps et la modalisation",
    "subject": "Anglais",
    "level": "lycee",
    "year": "Terminale",
    "content": "TEMPS ET ASPECTS\nPresent perfect simple/continuous ; past perfect ; future perfect (will have + participe passé).\nBy 2030, we will have reduced our emissions.\nLe choix du temps exprime le point de vue du locuteur sur l'action (achevée, en cours, antérieure).\n\nMODALISATION\nModaux : must, might, could, should, would, can't.\nAdverbes : probably, certainly, obviously, perhaps, likely.\nExpressions : be likely to, be bound to, seem to.\n\nNUANCER\nIt seems that..., it appears to..., there is no doubt that...\nLe degré de certitude varie selon le choix des modaux."
  },
  {
    "title": "Terminale · Argumenter et nuancer à l'écrit",
    "subject": "Anglais",
    "level": "lycee",
    "year": "Terminale",
    "content": "STRUCTURE D'UN ESSAI ARGUMENTATIF\nIntroduction : présenter le sujet et annoncer la problématique.\nDéveloppement : deux ou trois paragraphes avec arguments et exemples.\nConclusion : bilan et ouverture.\n\nCONNECTEURS AVANCÉS\nMoreover, furthermore, in addition, what is more.\nHowever, nevertheless, on the other hand, whereas, although.\nTherefore, consequently, as a result.\nAs far as... is concerned... ; not only... but also...\n\nNUANCER\nIt is true that... yet... ; while... ; despite + nom ; in spite of + nom.\nSome people argue that... whereas others believe...\nTo some extent... ; on the whole...."
  },
  {
    "title": "Terminale · Compétences de compréhension et synthèse",
    "subject": "Anglais",
    "level": "lycee",
    "year": "Terminale",
    "content": "COMPRÉHENSION ORALE\nRepérer l'idée principale, le contexte, le ton et les détails.\nIdentifier les connecteurs, les mots de liaison et les mots-clés.\nPrendre des notes pendant l'écoute.\n\nSYNTHÈSE DE DOCUMENTS\nComparer plusieurs documents (textes, images, audio) sur un même thème.\nDégager une problématique commune, les points communs et les différences.\nOrganiser la réponse : introduction, confrontation des documents, conclusion.\n\nEXPRESSION\nReformuler sans recopier, citer brièvement, structurer son propos."
  },
  {
    "title": "Terminale · Thèmes de société : mondialisation, environnement, droits",
    "subject": "Anglais",
    "level": "lycee",
    "year": "Terminale",
    "content": "MONDIALISATION\nglobalisation, trade, multinational companies, inequality, migration, interdependence.\nBenefits and drawbacks : economic growth vs social and environmental costs.\n\nENVIRONNEMENT\nclimate change, global warming, carbon emissions, renewable energy, biodiversity, deforestation.\nTo tackle, to mitigate, to adapt, to raise awareness.\n\nDROITS ET SOCIÉTÉ\nhuman rights, equality, freedom of speech, discrimination, citizen, protest, democracy.\nTo stand up for, to fight for, to defend, to denounce.\nEx. : Young people are increasingly aware of environmental issues."
  },
  {
    "title": "Terminale · Culture anglophone : littérature, histoire et arts",
    "subject": "Anglais",
    "level": "lycee",
    "year": "Terminale",
    "content": "LITTÉRATURE ANGLOPHONE\nShakespeare (théâtre), Dickens (roman victorien), Orwell (dystopie), Virginia Woolf, Toni Morrison.\nGenres : théâtre, roman, poésie, dystopie, nouvelle.\n\nHISTOIRE DES PAYS ANGLOPHONES\nMagna Carta (1215), Révolution anglaise (1688), Empire britannique, indépendance américaine (1776).\nÉtats-Unis : guerre de Sécession, droits civiques (Martin Luther King), société multiculturelle.\n\nARTS ET CULTURE\nMusique (Beatles, jazz, pop), cinéma (Hollywood), peinture, architecture.\nLa langue anglaise est une langue mondiale avec de nombreuses variantes."
  },
  {
    "title": "Terminale · Génétique et évolution",
    "subject": "SVT",
    "level": "lycee",
    "year": "Terminale",
    "content": "MUTATIONS ET DIVERSIFICATION\nLes mutations modifient la séquence de l'ADN et créent de nouveaux allèles.\nElles peuvent être neutres, favorables ou défavorables.\nLa sélection naturelle favorise les allèles avantageux selon le milieu.\n\nÉVOLUTION DES POPULATIONS\nFréquence allélique, dérive génétique, sélection naturelle, migrations.\nL'isolement reproducteur peut conduire à la formation de nouvelles espèces (spéciation).\nArbres de parenté et histoire évolutive du vivant."
  },
  {
    "title": "Terminale · La plante domestiquée et l'agroécologie",
    "subject": "SVT",
    "level": "lycee",
    "year": "Terminale",
    "content": "DOMESTICATION DES PLANTES\nL'homme sélectionne depuis des millénaires des plantes selon leurs caractères utiles (graines, fruits, résistance).\nLa sélection artificielle réduit la diversité génétique des variétés cultivées.\n\nAMÉLIORATION DES PLANTES\nCroisements, sélection, biotechnologies, transgénèse.\nObjectifs : rendement, résistance aux maladies, adaptation au climat.\n\nAGROÉCOLOGIE\nRéduire les intrants (engrais, pesticides), préserver les sols et la biodiversité, diversifier les cultures.\nConcilier production alimentaire et protection de l'environnement."
  },
  {
    "title": "Terminale · Climat et variations climatiques",
    "subject": "SVT",
    "level": "lycee",
    "year": "Terminale",
    "content": "PALÉOCLIMATS\nLes carottes de glace, les sédiments et les fossiles permettent de reconstituer les climats du passé.\nAlternance de périodes glaciaires et interglaciaires.\n\nMÉCANISMES DU CLIMAT\nParamètres astronomiques (cycles de Milankovitch), effet de serre, courants océaniques, activité volcanique.\nLe climat actuel se réchauffe rapidement à cause des émissions humaines de gaz à effet de serre.\n\nCONSÉQUENCES ET ADAPTATION\nFonte des glaciers, montée des eaux, événements extrêmes, déplacements de populations.\nAtténuation (réduire les émissions) et adaptation."
  },
  {
    "title": "Terminale · Système nerveux et cerveau",
    "subject": "SVT",
    "level": "lycee",
    "year": "Terminale",
    "content": "NEURONE ET SYNAPSE\nLe neurone conduit un message nerveux sous forme de potentiel d'action.\nLa synapse transmet le signal entre deux neurones grâce à des messagers chimiques (neurotransmetteurs).\n\nORGANISATION DU SYSTÈME NERVEUX\nEncéphale (cerveau, cervelet, tronc cérébral), moelle épinière, nerfs.\nLe cortex cérébral est le siège des fonctions supérieures (perception, mémoire, langage, décision).\n\nPLASTICITÉ CÉRÉBRALE\nLe cerveau se réorganise tout au long de la vie (apprentissage, mémoire).\nSubstances psychoactives et troubles neurologiques."
  },
  {
    "title": "Terminale · Écosystèmes et changements globaux",
    "subject": "SVT",
    "level": "lycee",
    "year": "Terminale",
    "content": "CHANGEMENTS GLOBAUX\nRéchauffement climatique, pollution, destruction des habitats, espèces envahissantes, surexploitation.\nCes pressions modifient le fonctionnement des écosystèmes et la biodiversité.\n\nSERVICES ÉCOSYSTÉMIQUES\nApprovisionnement, régulation, services culturels.\nLa biodiversité renforce la résilience des écosystèmes.\n\nGESTION ET CONSERVATION\nAires protégées, restauration écologique, gestion durable des ressources.\nÉducation, sensibilisation et participation citoyenne."
  },
  {
    "title": "Terminale · Thermodynamique et énergie chimique",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "Terminale",
    "content": "ÉNERGIE ET ENTHALPIE\nUne transformation chimique peut libérer (exothermique) ou absorber (endothermique) de l'énergie.\nEnthalpie de réaction ΔH : énergie échangée à pression constante.\nΔH < 0 : réaction exothermique ; ΔH > 0 : endothermique.\n\nÉNERGIE DE LIAISON\nRupture de liaisons : consomme de l'énergie ; formation de liaisons : libère de l'énergie.\nL'énergie totale dépend des liaisons formées et rompues.\n\nCALORIMÉTRIE\nQ = m × c × ΔT (chaleur échangée, capacité thermique massique c).\nApplication : mesurer l'énergie libérée par une combustion."
  },
  {
    "title": "Terminale · Cinétique et équilibre chimique",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "Terminale",
    "content": "VITESSE DE RÉACTION\nLa vitesse volumique de réaction dépend des concentrations et de la température.\nFacteurs cinétiques : température, concentration des réactifs, catalyseur, surface de contact.\n\nÉQUILIBRE CHIMIQUE\nRéaction limitée : les réactifs et produits coexistent à l'équilibre.\nConstante d'équilibre K (dépend de la température).\nPrincipe de Le Chatelier : une perturbation de l'équilibre est compensée par un déplacement dans le sens opposé.\n\nCATALYSE\nUn catalyseur accélère la réaction sans être consommé ; il n'intervient pas dans l'équilibre final."
  },
  {
    "title": "Terminale · Ondes et signaux",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "Terminale",
    "content": "ONDES MÉCANIQUES ET LUMINEUSES\nUne onde transporte de l'énergie sans transport de matière.\nOnde progressive, célérité v, longueur d'onde λ, période T, fréquence f : v = λf.\n\nPHÉNOMÈNES ONDULATOIRES\nRéflexion, réfraction, diffraction (lorsque l'onde rencontre un obstacle de taille comparable à λ).\nInterférences : superposition d'ondes ; interférences constructives ou destructives.\n\nEFFET DOPPLER\nModification apparente de la fréquence lorsqu'une source et un récepteur sont en mouvement relatif.\nApplications : radar, astronomie, échographie."
  },
  {
    "title": "Terminale · Mécanique : mouvements et Newton",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "Terminale",
    "content": "LOIS DE NEWTON\n1re loi : si ΣF = 0, l'objet est immobile ou en mouvement rectiligne uniforme.\n2e loi : ΣF = m × a.\n3e loi : actions réciproques opposées.\n\nMOUVEMENT DANS UN CHAMP UNIFORME\nChute libre : accélération g, trajectoire parabolique si vitesse initiale non verticale.\nProjectile : mouvement horizontal uniforme et mouvement vertical uniformément accéléré.\n\nMOUVEMENT CIRCULAIRE\nAccélération centripète a = v²/r dirigée vers le centre.\nSatellites et gravitation : F = G m₁m₂/d²."
  },
  {
    "title": "Terminale · Chimie organique et synthèses",
    "subject": "Physique-Chimie",
    "level": "lycee",
    "year": "Terminale",
    "content": "MOLÉCULES ORGANIQUES\nLe carbone forme quatre liaisons ; les chaînes carbonées peuvent être linéaires, ramifiées ou cycliques.\nGroupes caractéristiques : alcool, aldéhyde, cétone, acide carboxylique, ester, amine, amide.\n\nRÉACTIONS ORGANIQUES\nSubstitution, addition, élimination, oxydoréduction.\nSynthèse d'un ester (estérification) : acide carboxylique + alcool ⇌ ester + eau.\n\nSTRATÉGIE DE SYNTHÈSE\nChoix des réactifs, protection de fonctions, rendement, purification et analyse.\nLa chimie organique permet de fabriquer médicaments, matériaux et parfums."
  },
  {
    "title": "Terminale · Croissance et développement",
    "subject": "SES",
    "level": "lycee",
    "year": "Terminale",
    "content": "CROISSANCE ÉCONOMIQUE\nAugmentation durable de la production (PIB).\nMesures : PIB, PIB par habitant, taux de croissance.\nSources : accumulation du capital, travail, progrès technique (productivité globale des facteurs).\n\nDÉVELOPPEMENT\nAmélioration des conditions de vie : revenu, éducation, santé, environnement.\nIndicateurs : IDH, indice de développement durable.\nLa croissance ne garantit pas automatiquement le développement ni la protection de l'environnement.\n\nLIMITES\nÉpuisement des ressources, inégalités, externalités environnementales ; débats sur la croissance verte et la décroissance."
  },
  {
    "title": "Terminale · Commerce international et protectionnisme",
    "subject": "SES",
    "level": "lycee",
    "year": "Terminale",
    "content": "ÉCHANGES INTERNATIONAUX\nFondés sur les avantages comparatifs : chaque pays se spécialise dans ce qu'il produit le plus efficacement relativement.\nGains : baisse des prix, variété, croissance.\nCoûts : délocalisations, dépendances, pressions sur l'environnement.\n\nPROTECTIONNISME\nBarrières tarifaires (droits de douane) et non tarifaires (normes, quotas).\nJustifications : protection des industries naissantes, sécurité alimentaire, environnement, emploi.\nRisques : guerres commerciales, hausse des prix, représailles.\n\nINSTITUTIONS\nOMC, accords de libre-échange, zones régionales."
  },
  {
    "title": "Terminale · Emploi et chômage",
    "subject": "SES",
    "level": "lycee",
    "year": "Terminale",
    "content": "MARCHÉ DU TRAVAIL\nRencontre entre l'offre de travail (ménages) et la demande de travail (entreprises).\nFacteurs : salaire, qualifications, coût du travail, institutions.\n\nCHÔMAGE\nChômage conjoncturel (lié à la croissance), structurel (inadéquation compétences/emplois), frictionnel.\nMesure : taux de chômage, halo autour du chômage, précarité.\nCauses : coût du travail, rigidités, progrès technique, mondialisation.\n\nPOLITIQUES DE L'EMPLOI\nPolitiques actives (formation, aide à l'embauche) et passives (indemnisation).\nRéduire le chômage tout en luttant contre la précarité et les inégalités."
  },
  {
    "title": "Terminale · Politiques économiques et sociales",
    "subject": "SES",
    "level": "lycee",
    "year": "Terminale",
    "content": "POLITIQUE BUDGÉTAIRE\nActions de l'État sur les dépenses et les recettes publiques.\nRelance (dépenses) ou rigueur (réduction du déficit).\nEffets multiplicateurs et limites (dette publique, délais).\n\nPOLITIQUE MONÉTAIRE\nAction de la banque centrale sur les taux d'intérêt et la masse monétaire.\nObjectif : stabilité des prix, soutien à l'activité.\n\nPOLITIQUES SOCIALES ET REDISTRIBUTION\nProtection sociale, minima sociaux, services collectifs.\nObjectifs : réduire les inégalités, lutter contre la pauvreté et l'exclusion.\nÉvaluation des politiques publiques."
  },
  {
    "title": "Terminale · Changements sociaux et inégalités",
    "subject": "SES",
    "level": "lycee",
    "year": "Terminale",
    "content": "CHANGEMENT SOCIAL\nTransformations des structures sociales (famille, travail, mobilité, valeurs).\nCauses : évolutions économiques, techniques, culturelles et démographiques.\n\nINÉGALITÉS ET MOBILITÉ\nInégalités de revenus, de patrimoine, d'éducation, de santé, de genre.\nMobilité sociale ascendante, descendante ou immobile ; reproduction sociale.\nMesure : tables de mobilité, origine sociale.\n\nJUSTICE SOCIALE\nRedistribution, égalité des chances, discriminations positives.\nDébats sur l'efficacité et l'équité des politiques."
  },
  {
    "title": "Terminale · Structures de données : arbres et graphes",
    "subject": "NSI / Informatique",
    "level": "lycee",
    "year": "Terminale",
    "content": "ARBRES\nStructure hiérarchique formée de nœuds reliés par des arêtes.\nRacine, feuilles, parents, enfants, profondeur, hauteur.\nArbre binaire : chaque nœud a au plus deux enfants (gauche, droite).\nParcours : préfixe, infixe, suffixe.\n\nGRAPHIQUES\nEnsemble de sommets reliés par des arêtes (orientées ou non), pondérées ou non.\nReprésentation par matrice d'adjacence ou listes d'adjacence.\nAlgorithmes : parcours en largeur (BFS), parcours en profondeur (DFS), plus court chemin (Dijkstra)."
  },
  {
    "title": "Terminale · Programmation orientée objet",
    "subject": "NSI / Informatique",
    "level": "lycee",
    "year": "Terminale",
    "content": "CLASSES ET OBJETS\nUne classe définit des attributs (données) et des méthodes (comportements).\nUn objet est une instance de classe.\nConstructeur : méthode appelée à la création de l'objet (__init__ en Python).\n\nENCAPSULATION\nAttributs et méthodes protégés ou privés ; interface publique.\nModéliser un problème par des objets qui interagissent.\nExemple : classe Compte avec attribut solde et méthodes deposer, retirer.\n\nHÉRITAGE ET POLYMORPHISME\nUne classe fille hérite des attributs et méthodes d'une classe mère.\nRedéfinition de méthodes ; polymorphisme."
  },
  {
    "title": "Terminale · Bases de données et SQL",
    "subject": "NSI / Informatique",
    "level": "lycee",
    "year": "Terminale",
    "content": "BASES DE DONNÉES RELATIONNELLES\nEnsemble de tables reliées par des clés.\nClé primaire : identifie de façon unique une ligne.\nClé étrangère : référence la clé primaire d'une autre table.\n\nREQUÊTES SQL\nSELECT, FROM, WHERE, ORDER BY, GROUP BY, HAVING, JOIN.\nEx. : SELECT nom FROM eleves WHERE age > 15 ORDER BY nom.\nUPDATE, INSERT INTO, DELETE pour modifier les données.\n\nMODÉLISATION\nSchéma relationnel : tables, attributs, relations.\nContraintes d'intégrité et normalisation pour éviter les incohérences."
  },
  {
    "title": "Terminale · Algorithmes et complexité",
    "subject": "NSI / Informatique",
    "level": "lycee",
    "year": "Terminale",
    "content": "ALGORITHMIQUE\nDécomposition d'un problème en sous-problèmes.\nAlgorithmes classiques : recherche, tri, parcours, programmation dynamique, diviser pour régner.\nRécursivité : une fonction qui s'appelle elle-même avec un cas de base.\n\nCOMPLEXITÉ\nComplexité temporelle : nombre d'opérations en fonction de n.\nNotations O(1), O(log n), O(n), O(n log n), O(n²).\nComplexité spatiale : mémoire utilisée.\n\nOPTIMISATION\nChoisir le bon algorithme et la bonne structure de données selon la taille du problème et les contraintes."
  },
  {
    "title": "Terminale · Réseaux, architecture et sécurité",
    "subject": "NSI / Informatique",
    "level": "lycee",
    "year": "Terminale",
    "content": "ARCHITECTURE MATÉRIELLE\nProcesseur, mémoire vive, mémoires de masse, périphériques.\nSystème d'exploitation : gère les ressources et les processus.\n\nRÉSEAUX\nModèle client-serveur, adresses IP, routeurs, protocoles TCP/IP, HTTP.\nLe Web : HTML, CSS, JavaScript ; serveurs et navigateurs.\n\nSÉCURITÉ INFORMATIQUE\nMenaces : virus, phishing, injections, déni de service, fuites de données.\nProtection : chiffrement, pare-feu, authentification forte, sauvegardes.\nÉthique et protection des données personnelles (RGPD)."
  },
  {
    "title": "Terminale · Maîtriser le subjonctif et les temps du passé",
    "subject": "Espagnol",
    "level": "lycee",
    "year": "Terminale",
    "content": "SUBJONCTIF PRÉSENT ET IMPARFAIT\nPrésent : volonté, souhait, émotion, doute, obligation, but, concession.\nImparfait : base de la 3e personne du pluriel du passé simple + -ra, -ras, -ra, -ramos, -rais, -ran.\nIrréguliers : ser → sea / fuera ; haber → haya / hubiera ; tener → tenga / tuviera.\n\nTEMPS DU PASSÉ\nPassé simple : actions ponctuelles.\nImparfait : descriptions, habitudes.\nPlus-que-parfait : había + participe passé.\nPassé simple en contexte littéraire.\n\nCONCORDANCE\nQuiero que vengas (présent) / Quería que vinieras (imparfait).\nNo creo que haya terminado."
  },
  {
    "title": "Terminale · Exprimer l'opinion et le débat",
    "subject": "Espagnol",
    "level": "lycee",
    "year": "Terminale",
    "content": "DONNER SON AVIS\nCreo que..., pienso que..., me parece que..., en mi opinión..., según...\nDesde mi punto de vista... / A mi juicio...\n\nRÉAGIR ET NUANCER\nEstoy de acuerdo / no estoy de acuerdo. Tienes razón en parte.\nPor un lado... por otro lado... ; sin embargo... ; aunque... ; es verdad que... pero...\n\nLE DÉBAT\nPara empezar, luego, además, por último, en conclusión.\nEx. : En mi opinión, la educación es la clave del desarrollo."
  },
  {
    "title": "Terminale · Littérature et arts hispaniques",
    "subject": "Espagnol",
    "level": "lycee",
    "year": "Terminale",
    "content": "LITTÉRATURE ESPAGNOLE\nLe Siècle d'or (XVIe-XVIIe) : Cervantès (Don Quichotte), Lope de Vega, Calderón.\nLe romantisme et le réalisme au XIXe siècle.\nXXe siècle : García Lorca, Alberti (Génération de 27), Cela, Vargas Llosa, Gabriel García Márquez (réalisme magique).\n\nARTS\nPeinture : Le Greco, Vélasquez, Goya, Picasso, Dalí.\nArchitecture : Alhambra, Gaudi (Sagrada Familia).\nLe cinéma hispanique (Almodóvar, del Toro).\n\nANALYSE D'UNE ŒUVRE\nContexte historique, thèmes, procédés, point de vue et engagement."
  },
  {
    "title": "Terminale · Société et actualité hispaniques",
    "subject": "Espagnol",
    "level": "lycee",
    "year": "Terminale",
    "content": "THÈMES DE SOCIÉTÉ\nMémoire historique (guerre civile, franquisme), immigration, droits humains, égalité femmes-hommes, environnement.\nAmérique latine : inégalités, métropoles, ressources, mouvements sociaux.\n\nEXPRIMER UNE CAUSE OU UNE CONSÉQUENCE\nporque, ya que, como, puesto que, gracias a, debido a, por eso, por lo tanto, así que.\n\nENGAGEMENT\nLos movimientos sociales, las ONG, los derechos de los pueblos indígenas.\nLos jóvenes y el activismo por el clima.\nEx. : La transición democrática española comienza tras la muerte de Franco (1975)."
  },
  {
    "title": "Terminale · Traduction et reformulation",
    "subject": "Espagnol",
    "level": "lycee",
    "year": "Terminale",
    "content": "TRADUIRE DU FRANÇAIS À L'ESPAGNOL\nRepérer les temps, les modes et les structures idiomatiques.\nAttention aux faux amis et aux différences de construction.\nLire et comprendre le sens global avant de traduire phrase par phrase.\n\nREFORMULER\nReformuler une idée avec d'autres mots pour montrer qu'on a compris.\nUtiliser des synonymes, changer la structure grammaticale.\n\nEXPRESSIONS IDIOMATIQUES\n« Il faut que » → es necesario que / hay que.\n« Je viens de » → acabo de + infinitif.\n« Être en train de » → estar + gérondif."
  },
  {
    "title": "Terminale · Concevoir et conduire un projet d'entraînement",
    "subject": "EPS",
    "level": "lycee",
    "year": "Terminale",
    "content": "FIXER DES OBJECTIFS\nObjectifs à court, moyen et long terme ; objectifs SMARTER (spécifiques, mesurables, atteignables, réalistes, temporisés).\nAdapter l'entraînement à son niveau et à ses contraintes.\n\nCONSTRUIRE UN PROGRAMME\nAlterner intensité et récupération ; progression régulière.\nÉvaluer ses capacités initiales, planifier les séances, suivre ses progrès.\n\nAUTONOMIE\nSavoir s'échauffer, doser son effort, s'auto-évaluer et adapter son entraînement.\nPrévenir blessures et surentraînement."
  },
  {
    "title": "Terminale · Évaluation, arbitrage et fair-play",
    "subject": "EPS",
    "level": "lycee",
    "year": "Terminale",
    "content": "ÉVALUER SA PERFORMANCE\nMesurer, comparer, interpréter ses résultats pour progresser.\nUtiliser des repères objectifs (temps, distance, score, fréquence cardiaque).\n\nARBITRAGE ET RESPONSABILITÉ\nConnaître et appliquer les règles, gérer les conflits, prendre des décisions justes.\nAccepter les décisions et respecter les adversaires.\n\nFAIR-PLAY\nRespect, loyauté, maîtrise de soi, esprit d'équipe.\nLe sport contribue à la citoyenneté et au vivre-ensemble."
  },
  {
    "title": "Terminale · Santé, bien-être et activité physique durable",
    "subject": "EPS",
    "level": "lycee",
    "year": "Terminale",
    "content": "ACTIVITÉ PHYSIQUE ET SANTÉ\nRéduit les risques de maladies chroniques (cardiovasculaires, diabète...), améliore le sommeil et la santé mentale.\nRecommandations : au moins 30 minutes d'activité modérée par jour.\n\nBIEN-ÊTRE\nÉquilibre entre activité physique, alimentation, sommeil et gestion du stress.\nÉviter la sédentarité et les comportements à risque (tabac, alcool, drogues).\n\nACTIVITÉ DURABLE\nChoisir des activités accessibles et respectueuses de l'environnement.\nMaintenir une pratique régulière tout au long de la vie."
  },
  {
    "title": "2nde · Déclinaisons : nominatif, accusatif, datif",
    "subject": "Allemand",
    "level": "lycee",
    "year": "2nde",
    "content": "GENRES ET ARTICLES DÉFINIS\nMasculin : der ; féminin : die ; neutre : das ; pluriel : die.\nAccusatif : seul le masculin change (den) ; die/das/die restent.\nDatif : masculin et neutre → dem ; féminin → der ; pluriel → den + -n au nom.\n\nARTICLES INDÉFINIS ET NÉGATION\nNominatif : ein (m.), eine (f.), ein (n.).\nAccusatif : einen (m.), eine (f.), ein (n.).\nDatif : einem (m./n.), einer (f.), + -n au pluriel (keinen).\nNégation : kein/keine/kein au nominatif et accusatif, keinem/keiner/keinen au datif.\n\nEXEMPLES\nIch sehe den Mann. Wir helfen dem Freund. Sie spricht mit einer Lehrerin."
  },
  {
    "title": "2nde · Conjugaison : présent, parfait et futur",
    "subject": "Allemand",
    "level": "lycee",
    "year": "2nde",
    "content": "PRÉSENT\nTerminaisons régulières : -e, -st, -t, -en, -t, -en.\nVerbes forts : fahren → du fährst, er fährt ; lesen → du liest, er liest ; sprechen → du sprichst, er spricht ; nehmen → du nimmst, er nimmt.\nAuxiliaires : sein (bin, bist, ist, sind, seid, sind), haben (habe, hast, hat, haben, habt, haben), werden (werde, wirst, wird, werden, werdet, werden).\n\nPARFAIT (PERFEKT)\nAuxiliaire haben ou sein au présent + participe passé en fin de phrase.\nAvec sein : verbes de déplacement et changement d'état (gehen, fahren, kommen, werden).\nParticipe régulier : ge-...-t (gemacht) ; irrégulier : ge-...-en (gelernt, gegangen).\nEx. : Ich habe meine Hausaufgaben gemacht. / Ich bin nach Berlin gefahren.\n\nFUTUR\nwerden au présent + infinitif en fin de phrase : Ich werde morgen lernen.\nLe présent + indication de temps suffit souvent : Morgen lerne ich."
  },
  {
    "title": "2nde · Verbes de modalité et verbes séparables",
    "subject": "Allemand",
    "level": "lycee",
    "year": "2nde",
    "content": "VERBES DE MODALITÉ\nkönnen (pouvoir/savoir), müssen (devoir), wollen (vouloir), sollen (devoir selon consigne), dürfen (avoir le droit), mögen (aimer).\nPrésent : ich kann, du kannst, er kann ; wir können, ihr könnt, sie können. müssen : ich muss, du musst, er muss.\nL'infinitif se place en fin de proposition : Ich muss meine Hausaufgaben machen.\n\nVERBES SÉPARABLES\nPréfixe séparable (auf-, ab-, an-, aus-, ein-, mit-, zu-...) : il se détache au présent et se place en fin de phrase.\naufstehen → Ich stehe um 7 Uhr auf.\neinkaufen → Wir kaufen im Supermarkt ein.\nAu parfait : aufgestanden, eingekauft.\n\nÀ RETENIR\nAprès un verbe de modalité, pas de « zu » devant l'infinitif : Ich will Deutsch lernen."
  },
  {
    "title": "2nde · Syntaxe : place du verbe et subordonnées",
    "subject": "Allemand",
    "level": "lycee",
    "year": "2nde",
    "content": "PROPOSITION PRINCIPALE\nLe verbe conjugué est en deuxième position : Ich lerne Deutsch. / Heute lerne ich Deutsch.\nAprès un complément placé en tête, le sujet vient après le verbe : Am Montag habe ich Deutsch.\n\nQUESTIONS\nQuestion fermée : verbe en première position (Lernst du Deutsch ?).\nQuestion ouverte : mot interrogatif + verbe (Wann lernst du Deutsch ?).\n\nCONNECTEURS\nCoordination (position 0) : und, aber, denn, oder, sondern → le verbe reste en position 2.\nSubordination : weil (parce que), dass (que), wenn (si/quand), ob (si) → verbe conjugué en fin de phrase.\nIch bleibe zu Hause, weil ich krank bin. / Ich bleibe zu Hause, denn ich bin krank.\n\nINFINITIF AVEC ZU\nAprès certains verbes et expressions : Ich versuche, pünktlich zu kommen."
  },
  {
    "title": "2nde · Vocabulaire : école, ville et société",
    "subject": "Allemand",
    "level": "lycee",
    "year": "2nde",
    "content": "ÉCOLE ET FORMATION\ndas Gymnasium, die Schule, das Schulfach, die Note, die Hausaufgabe, die Prüfung, der Austausch / der Schüleraustausch.\nIch nehme an einem Schüleraustausch teil. / Ich bereite mich auf die Prüfung vor.\n\nVILLE ET TRANSPORTS\ndie Stadt, der Stadtteil, das Zentrum, die Straße, die Haltestelle, der Bahnhof, die U-Bahn, die öffentlichen Verkehrsmittel.\nWie komme ich zum Bahnhof? / Ich fahre mit dem Bus.\n\nSOCIÉTÉ ET ENVIRONNEMENT\ndie Gesellschaft, die Umwelt, der Klimawandel, die Energie, die Medien, die Meinung.\ndie Umwelt schützen / sich für etwas engagieren.\nMeiner Meinung nach... / Ich bin der Meinung, dass...\n\nEXPRIMER SON AVIS\nIch finde, dass... ; Ich glaube, dass... ; Einerseits..., andererseits..."
  }
]
