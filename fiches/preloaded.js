// Fiches de révision préremplies, réservées à la version payante.
// Contenus inspirés des programmes du collège et du lycée.
const PRELOADED_SHEETS = [
  {
    title: "Théorème de Pythagore et trigonométrie",
    level: "college",
    subject: "Mathématiques",
    content: `THÉORÈME DE PYTHAGORE
Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés :
a² + b² = c² (c = hypoténuse).

Réciproque : si a² + b² = c², alors le triangle est rectangle.
Contraposée : si a² + b² ≠ c², le triangle n'est pas rectangle.

TRIGONOMÉTRIE (triangle rectangle)
cos(angle) = côté adjacent / hypoténuse
sin(angle) = côté opposé / hypoténuse
tan(angle) = côté opposé / côté adjacent
Relations utiles : cos² + sin² = 1 ; tan = sin / cos.

Valeurs à connaître : cos 0° = 1, cos 60° = 0,5 ; sin 30° = 0,5, sin 90° = 1 ; tan 45° = 1.`
  },
  {
    title: "Fonctions linéaires et affines",
    level: "lycee",
    subject: "Mathématiques",
    content: `FONCTION LINÉAIRE
f(x) = ax : la droite passe par l'origine (0 ; 0).
a est le coefficient directeur : si a > 0 la fonction est croissante, si a < 0 elle est décroissante.

FONCTION AFFINE
f(x) = ax + b : la droite coupe l'axe des ordonnées en (0 ; b).
b est l'ordonnée à l'origine.
Pour calculer a à partir de deux points A(xA ; yA) et B(xB ; yB) :
a = (yB − yA) / (xB − xA).

EXEMPLES
f(x) = 2x + 3 : a = 2, b = 3.
Tableau de valeurs : x = 0 → 3 ; x = 1 → 5 ; x = −1 → 1.
Sens de variation : f(x) = −3x + 1 est décroissante car a < 0.`
  },
  {
    title: "Équations, inéquations et systèmes",
    level: "college",
    subject: "Mathématiques",
    content: `RÉSOUDRE UNE ÉQUATION
On peut ajouter, soustraire, multiplier ou diviser (par un nombre non nul) les deux membres par un même nombre.
Exemple : 3x − 5 = 7 → 3x = 12 → x = 4.

INÉQUATIONS
Même méthode, mais si on multiplie ou divise par un nombre négatif, on change le sens de l'inégalité.
Exemple : −2x > 6 → x < −3.

SYSTÈMES D'ÉQUATIONS
Méthode par substitution ou par combinaison.
Exemple : x + y = 10 et x − y = 2 → en additionnant : 2x = 12 donc x = 6, puis y = 4.
Solution : (6 ; 4).

ÉQUATION PRODUIT
A × B = 0 équivaut à A = 0 ou B = 0.`
  },
  {
    title: "Statistiques et probabilités",
    level: "college",
    subject: "Mathématiques",
    content: `STATISTIQUES
Moyenne = somme des valeurs ÷ effectif total.
Médiane = valeur qui partage la série en deux effectifs égaux.
Étendue = valeur maximale − valeur minimale.
Quartiles : Q1 et Q3 partagent la série en quatre parties de même effectif ; écart interquartile = Q3 − Q1.

PROBABILITÉS
Probabilité d'un événement = nombre de cas favorables ÷ nombre de cas possibles (équiprobabilité).
0 ≤ P(A) ≤ 1.
P(événement contraire) = 1 − P(A).
P(A ou B) = P(A) + P(B) − P(A et B).
Un arbre pondéré aide à calculer des probabilités conditionnelles : on multiplie le long des branches, on additionne les chemins.`
  },
  {
    title: "Dérivation et étude de fonctions",
    level: "lycee",
    subject: "Mathématiques",
    content: `NOMBRE DÉRIVÉ
f'(a) est le coefficient directeur de la tangente à la courbe de f au point d'abscisse a.
Équation de la tangente : y = f'(a)(x − a) + f(a).

DÉRIVÉES USUELLES
(xⁿ)' = n xⁿ⁻¹ ; (1/x)' = −1/x² ; (√x)' = 1/(2√x)
(eˣ)' = eˣ ; (ln x)' = 1/x
(u + v)' = u' + v' ; (uv)' = u'v + uv' ; (u/v)' = (u'v − uv') / v².

ÉTUDE D'UNE FONCTION
Signe de f' → variations de f : f' > 0 ⇒ f croissante ; f' < 0 ⇒ f décroissante.
Un changement de signe de f' donne un extremum (maximum ou minimum).
Limites et tableau de variations permettent de tracer la courbe.`
  },
  {
    title: "Suites numériques",
    level: "lycee",
    subject: "Mathématiques",
    content: `DÉFINITIONS
Une suite (uₙ) associe à chaque entier naturel n un nombre réel uₙ.
Suite croissante : uₙ₊₁ ≥ uₙ ; décroissante : uₙ₊₁ ≤ uₙ.

SUITE ARITHMÉTIQUE
On ajoute toujours la même raison r : uₙ₊₁ = uₙ + r.
Terme général : uₙ = u₀ + n r.
Somme des n premiers termes : S = (nombre de termes) × (premier + dernier) / 2.

SUITE GÉOMÉTRIQUE
On multiplie toujours par la même raison q : uₙ₊₁ = q uₙ.
Terme général : uₙ = u₀ × qⁿ.
Somme : S = u₀ × (1 − q^(n+1)) / (1 − q) si q ≠ 1.

Moyens : démontrer par récurrence, étudier le signe de uₙ₊₁ − uₙ ou comparer uₙ₊₁ / uₙ à 1.`
  },
  {
    title: "Les figures de style",
    level: "college",
    subject: "Français",
    content: `FIGURES D'ANALOGIE
Comparaison : rapproche deux éléments avec un outil (comme, tel que, semblable à).
Métaphore : rapproche deux éléments sans outil de comparaison.
Personnification : attribue des traits humains à une chose ou un animal.
Allégorie : représente une idée abstraite sous une forme concrète.

FIGURES D'INSISTANCE
Hyperbole : exagération.
Anaphore : répétition d'un mot ou groupe en début de phrase ou de vers.
Gradation : énumération d'intensité croissante ou décroissante.
Répétition / parallélisme.

FIGURES D'OPPOSITION
Antithèse : oppose deux idées ou deux mots.
Oxymore : rapproche deux termes de sens contraire dans le même groupe.
Litote : dit moins pour faire entendre plus (« Va, je ne te hais point »).
Euphémisme : atténue une idée désagréable.

FIGURES DE SONORITÉ
Allitération : répétition de consonnes. Assonance : répétition de voyelles.
Onomatopée : mot imitant un bruit.`
  },
  {
    title: "Registres littéraires",
    level: "lycee",
    subject: "Français",
    content: `REGISTRE LYRIQUE
Exprime des sentiments personnels (amour, mélancolie, joie) ; marques : première personne, exclamations, rythme musical.

REGISTRE PATHÉTIQUE
Cherche à émouvoir et à faire naître la compassion du lecteur (souffrance, malheur).

REGISTRE TRAGIQUE
Montre un héros confronté à un destin inéluctable, à la fatalité, à la mort ; inspire terreur et pitié.

REGISTRE COMIQUE
Fait rire : comique de mots (jeux de mots), de gestes, de situation, de caractère, de mœurs.

REGISTRE SATIRIQUE
Se moque pour critiquer les défauts d'une personne ou d'une société ; ironie, caricature.

REGISTRE ÉPIQUE
Célèbre des exploits héroïques dans un cadre grandiose ; amplification, hyperboles.

REGISTRE FANTASTIQUE
Introduit un élément surnaturel dans un cadre réaliste et laisse le lecteur hésiter.

REGISTRE RÉALISTE
Représente le réel avec précision et objectivité (descriptions détaillées, personnages ordinaires).`
  },
  {
    title: "Genres littéraires",
    level: "college",
    subject: "Français",
    content: `LE ROMAN
Récit de fiction en prose, long, avec personnages, intrigue et cadre. Sous-genres : réaliste, policier, historique, science-fiction, autobiographique, d'aventure.

LA NOUVELLE
Récit bref, souvent centré sur une chute ou un retournement final ; peu de personnages.

LE CONTE ET LA FABLE
Conte : récit merveilleux ou fantastique, souvent destiné à la jeunesse.
Fable : court récit (souvent en vers) qui se termine par une morale ; personnages souvent des animaux.

LE THÉÂTRE
Texte destiné à la représentation : comédie (rire, dénouement heureux) et tragédie (destin, mort, catharsis). Les didascalies donnent les indications de mise en scène.

LA POÉSIE
Texte en vers ou en prose poétique ; importance du rythme, des sonorités, des images. Formes : sonnet, ballade, poème en prose.

L'AUTOBIOGRAPHIE
L'auteur raconte sa propre vie ; pacte autobiographique (identité auteur/narrateur/personnage).

L'ESSAI
Texte argumentatif en prose qui expose et défend une thèse.`
  },
  {
    title: "Conjugaison et valeurs des temps",
    level: "college",
    subject: "Français",
    content: `PRÉSENT
Emplois : énonciation (action en cours), vérité générale, habitude, narration (présent de narration), futur proche.

IMPARFAIT
Formation : radical du présent avec « nous » + terminaisons -ais, -ais, -ait, -ions, -iez, -aient.
Valeurs : description, arrière-plan, habitude dans le passé, action en cours.

PASSÉ SIMPLE
Actions ponctuelles et achevées dans un récit au passé ; premier plan.

PASSÉ COMPOSÉ
Action passée terminée liée au présent (passé composé = auxiliaire avoir/être au présent + participe passé).

PLUS-QUE-PARFAIT
Action antérieure à une autre action passée (auxiliaire à l'imparfait + participe passé).

FUTUR SIMPLE / FUTUR ANTÉRIEUR
Futur simple : action à venir ; futur antérieur : action future antérieure à une autre action future.

CONDITIONNEL PRÉSENT
Souhait, hypothèse, politesse, futur dans le passé.

SUBJONCTIF PRÉSENT
Après « que » exprimant le souhait, le doute, l'obligation, l'émotion (il faut que, je veux que...).`
  },
  {
    title: "Méthode du commentaire de texte",
    level: "lycee",
    subject: "Français",
    content: `1. LIRE ET COMPRENDRE
Lire le texte plusieurs fois, repérer le genre, le type de texte, l'auteur, le contexte éventuel et l'idée principale.

2. ANALYSER
Repérer les procédés : figures de style, champs lexicaux, registres, temps verbaux, rythme des phrases, sonorités, point de vue, ponctuation. Toujours relier un procédé à un effet de sens.

3. CONSTRUIRE UN PLAN
Choisir un plan en deux ou trois axes qui suit le mouvement du texte (exemple : description → émotion → réflexion). Chaque partie contient des sous-parties avec citations.

4. RÉDIGER
Introduction : présentation du texte (auteur, genre, date), situation du passage, problématique, annonce du plan.
Développement : une idée par paragraphe, appuyée par une citation analysée.
Conclusion : bilan et ouverture.

CONSEIL
Réutiliser les citations entre guillemets et expliquer leur effet ; éviter la paraphrase.`
  },
  {
    title: "Méthode de la dissertation",
    level: "lycee",
    subject: "Français",
    content: `1. ANALYSER LE SUJET
Repérer les mots-clés, les consignes (« discutez », « illustrez », « vous demandez-vous si... »), dégager la problématique.

2. TROUVER DES IDÉES
Mobiliser les œuvres, la culture personnelle et les lectures ; noter exemples et citations.

3. ORGANISER SON PLAN
Plan dialectique : thèse (réponse 1) → antithèse (réponse 2) → synthèse/dépassement.
Plan thématique : plusieurs aspects du sujet.
Chaque partie comporte plusieurs paragraphes argumentés.

4. RÉDIGER
Introduction : accroche, définition des termes, problématique, annonce du plan.
Développement : idée → argument → exemple précis (référence culturelle) → analyse.
Conclusion : réponse à la problématique + ouverture.
Transitions entre les parties.

ILLUSTRER
Les exemples peuvent venir de la littérature, du cinéma, des Sciences humaines ; ils doivent être précis et analysés.`
  },
  {
    title: "L'argumentation",
    level: "lycee",
    subject: "Français",
    content: `FILET D'UNE ARGUMENTATION
Thèse (idée défendue) → arguments (raisons) → exemples (faits, citations) → conclusion.

TYPES D'ARGUMENTS
Argument de valeur, argument logique, argument d'autorité (citation, spécialiste), argument par l'exemple, argument par les conséquences.

CONNECTEURS LOGIQUES
Addition : de plus, en outre, par ailleurs.
Opposition : mais, cependant, toutefois, néanmoins.
Cause : car, parce que, puisque, en effet.
Conséquence : donc, ainsi, par conséquent.
Illustration : par exemple, notamment, ainsi.
Conclusion : en conclusion, en définitive, finalement.

REGISTRES ET PROCÉDÉS
Convaincre : s'adresser à la raison (logique, exemples, chiffres).
Persuader : s'adresser aux sentiments (registre pathétique, éthique, appel à la solidarité).
Procédés : questions rhétoriques, hyperboles, apostrophes, exclamations, ironie.`
  },
  {
    title: "Repères historiques du collège",
    level: "college",
    subject: "Histoire-Géographie",
    content: `ANTIQUITÉ
IIIe millénaire av. J.-C. : début de l'écriture. Athènes au Ve siècle av. J.-C. : apogée de la démocratie grecque. 52 av. J.-C. : Alésia, victoire de César sur Vercingétorix. 476 : chute de l'Empire romain d'Occident.

MOYEN ÂGE
496 : baptême de Clovis. 800 : couronnement de Charlemagne. XIIe siècle : âge d'or de la féodalité, essor des villes et du commerce. 1453 : chute de Constantinople.

ÉPOQUE MODERNE
1492 : Christophe Colomb atteint l'Amérique. 1572 : massacre de la Saint-Barthélemy. 1598 : édit de Nantes. 1661–1715 : règne personnel de Louis XIV.

RÉVOLUTIONS ET XIXe SIÈCLE
1789 : Révolution française. 1815 : congrès de Vienne. 1848 : abolition de l'esclavage en France. 1885 : loi Jules Ferry sur l'école.`
  },
  {
    title: "La Révolution française et l'Empire",
    level: "college",
    subject: "Histoire-Géographie",
    content: `1789 : DÉCLENCHEMENT
Mai : États généraux. 20 juin : serment du Jeu de paume. 14 juillet : prise de la Bastille. 4 août : abolition des privilèges. 26 août : Déclaration des droits de l'homme et du citoyen.

1791–1792 : RÉVOLUTION POLITIQUE
1791 : première Constitution ; monarchie constitutionnelle.
1792 : proclamation de la République (21 septembre) ; bataille de Valmy.

1793–1794 : LA TERREUR
Exécution de Louis XVI (21 janvier 1793). Robespierre et le Comité de salut public. Chute de Robespierre : 9 thermidor an II (28 juillet 1794).

1795–1799 : LE DIRECTOIRE
Régime instable ; montée en puissance de Napoléon Bonaparte.

1799–1815 : NAPOLÉON
Coup d'État du 18 brumaire (1799) ; Consulat ; sacre de Napoléon empereur (1804) ; Code civil (1804).
Défaite de Waterloo (1815) : fin de l'Empire.`
  },
  {
    title: "Les deux Guerres mondiales",
    level: "college",
    subject: "Histoire-Géographie",
    content: `PREMIÈRE GUERRE MONDIALE (1914–1918)
Causes : nationalismes, alliances (Triple-Entente / Triple-Alliance), course aux armements. 28 juin 1914 : assassinat de François-Ferdinand à Sarajevo.
Guerre de tranchées, guerre totale, mobilisation des civils et des économies. 1917 : entrée en guerre des États-Unis, révolution russe. 11 novembre 1918 : armistice. Traité de Versailles (1919).

SECONDE GUERRE MONDIALE (1939–1945)
1er septembre 1939 : invasion de la Pologne ; 1939–1945 : conflit mondial.
Régimes totalitaires : nazisme, fascisme. Shoah : génocide des Juifs d'Europe par les nazis (environ 6 millions de victimes), camps de concentration et d'extermination.
1940 : défaite française, appel du 18 juin du général de Gaulle, Régime de Vichy.
1941 : opération Barbarossa, attaque de Pearl Harbor. 1942–1943 : tournant (Stalingrad, Midway, débarquement en Afrique du Nord). 6 juin 1944 : débarquement de Normandie. 8 mai 1945 : capitulation allemande ; 2 septembre 1945 : capitulation japonaise.`
  },
  {
    title: "Guerre froide et décolonisation",
    level: "lycee",
    subject: "Histoire-Géographie",
    content: `LA GUERRE FROIDE (1947–1991)
Affrontement indirect entre les États-Unis (bloc de l'Ouest, capitaliste) et l'URSS (bloc de l'Est, communiste).
1947 : doctrine Truman et plan Marshall. 1948–1949 : blocus de Berlin. 1961 : mur de Berlin. 1962 : crise des missiles de Cuba. 1989 : chute du mur de Berlin. 1991 : disparition de l'URSS.

DÉCOLONISATION
Après 1945, les empires coloniaux s'effondrent. 1947 : indépendance de l'Inde. 1954 : fin de la guerre d'Indochine (accords de Genève). 1956 : indépendance du Maroc et de la Tunisie. 1960 : indépendance de nombreux pays africains. 1962 : accords d'Évian, fin de la guerre d'Algérie.

NON-ALIGNEMENT
Conférence de Bandung (1955) : affirmation des jeunes États indépendants face aux deux blocs.`
  },
  {
    title: "La construction européenne",
    level: "lycee",
    subject: "Histoire-Géographie",
    content: `1950 : déclaration Schuman proposant de mettre en commun le charbon et l'acier.
1951 : traité de Paris → CECA (Communauté européenne du charbon et de l'acier) entre 6 pays fondateurs : France, RFA, Italie, Belgique, Pays-Bas, Luxembourg.
1957 : traité de Rome → CEE (Communauté économique européenne) et Euratom.
1992 : traité de Maastricht → création de l'Union européenne et projet de monnaie unique.
1995 : espace Schengen (libre circulation des personnes).
2002 : mise en circulation de l'euro.
Traité de Lisbonne (2007, en vigueur 2009) : réforme des institutions, personnalité juridique de l'UE.
Brexit : référendum britannique de 2016 ; sortie du Royaume-Uni de l'UE en 2020.

VALEURS
Paix, respect des droits de l'homme, démocratie, État de droit, solidarité.`
  },
  {
    title: "Mondialisation et métropoles",
    level: "lycee",
    subject: "Histoire-Géographie",
    content: `MONDIALISATION
Processus de mise en relation croissante des territoires, des économies et des sociétés à l'échelle mondiale.
Acteurs : firmes transnationales, États, organisations internationales, ONG, individus.
Flux : marchandises, capitaux, informations, personnes.
Espaces : pôles dominants (Triade : Amérique du Nord, Europe, Asie orientale), pays émergents, régions marginalisées.

MÉTROPOLES
Grandes villes qui concentrent les activités et les fonctions de commandement. La métropolisation renforce les inégalités entre quartiers et entre villes.

LITTORALISATION
Concentration des populations et des activités sur les littoraux, facteur de tensions et d'enjeux environnementaux.

INÉGALITÉS
Fracture numérique, inégalités de développement, dépendance aux matières premières.`
  },
  {
    title: "Développement durable et climat",
    level: "college",
    subject: "Histoire-Géographie",
    content: `DÉVELOPPEMENT DURABLE
Développement qui répond aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs (rapport Brundtland, 1987).
Trois piliers : économique, social, environnemental.

CHANGEMENT CLIMATIQUE
Causes : émissions de gaz à effet de serre liées aux activités humaines (énergies fossiles, déforestation, agriculture, transport).
Conséquences : hausse des températures, fonte des glaciers, montée des eaux, événements extrêmes, atteintes à la biodiversité.
Coopération internationale : COP, Accord de Paris (2015) visant à limiter le réchauffement bien en dessous de 2 °C.

SOLUTIONS
Transition énergétique, énergies renouvelables, sobriété, adaptation des territoires, protection des écosystèmes.`
  },
  {
    title: "Valeurs et symboles de la République",
    level: "college",
    subject: "EMC",
    content: `DEVISE ET SYMBOLES
Liberté, Égalité, Fraternité.
Drapeau tricolore (bleu, blanc, rouge), Marseillaise, Marianne, devise, 14 juillet, coq gaulois.

LAÏCITÉ
Principe de séparation des Églises et de l'État, garanti par la loi de 1905. Elle assure la liberté de conscience et l'égalité de tous devant la loi.

DROITS ET DEVOIRS DU CITOYEN
Droits : liberté d'expression, de vote, de circulation, droit à l'éducation, à la santé, à la protection sociale.
Devoirs : respecter la loi et les autres, payer ses impôts, participer à la défense, voter.

ÉTAT DE DROIT
La puissance publique est soumise au droit ; la justice est indépendante et protège les libertés.`
  },
  {
    title: "Les temps en anglais",
    level: "lycee",
    subject: "Anglais",
    content: `PRESENT SIMPLE
Habitudes, vérités générales : I play tennis every Sunday. He works in London.
Négation : do/does not + verbe. Question : Do/Does + sujet + verbe ?

PRESENT CONTINUOUS
Action en cours ou temporaire : be + verbe-ing. I am reading now. They are staying in Paris this week.

PAST SIMPLE
Action passée terminée : I visited Rome last year. Verbes irréguliers : go → went, see → saw.
Négation : didn't + base verbale. Question : Did + sujet + base verbale ?

PRESENT PERFECT
Action passée dont le résultat compte au présent : have/has + participe passé. I have lost my keys.
Avec : just, already, yet, ever, never, since, for.

FUTUR
will + base verbale : décision spontanée, prédiction.
be going to + base verbale : intention, prédiction fondée sur un indice.

MODAUX
can (capacité), must (obligation), should (conseil), may (permission/possibilité).`
  },
  {
    title: "Verbes irréguliers essentiels",
    level: "college",
    subject: "Anglais",
    content: `be – was/were – been (être)
have – had – had (avoir)
do – did – done (faire)
go – went – gone (aller)
see – saw – seen (voir)
come – came – come (venir)
take – took – taken (prendre)
give – gave – given (donner)
get – got – got (obtenir)
make – made – made (fabriquer)
know – knew – known (savoir)
think – thought – thought (penser)
say – said – said (dire)
tell – told – told (raconter)
find – found – found (trouver)
lose – lost – lost (perdre)
leave – left – left (quitter)
feel – felt – felt (se sentir)
buy – bought – bought (acheter)
bring – brought – brought (apporter)
speak – spoke – spoken (parler)
write – wrote – written (écrire)
read – read – read (lire)
eat – ate – eaten (manger)
drink – drank – drunk (boire)
sleep – slept – slept (dormir)
run – ran – run (courir)
sing – sang – sung (chanter)
swim – swam – swum (nager)
teach – taught – taught (enseigner)`
  },
  {
    title: "Connecteurs et vocabulaire utile en anglais",
    level: "lycee",
    subject: "Anglais",
    content: `CONNECTEURS LOGIQUES
Addition : moreover, furthermore, in addition, also.
Opposition : however, nevertheless, on the other hand, whereas.
Cause : because, since, as, due to.
Conséquence : therefore, thus, as a result, consequently.
Exemple : for example, for instance, such as.
Conclusion : to sum up, in conclusion, finally.

EXPRESSIONS UTILES
In my opinion... / I think that... (à mon avis)
First of all... / Firstly... (tout d'abord)
On the one hand... on the other hand... (d'une part... d'autre part...)
It is important to note that... (il est important de noter que)
According to... (selon...)

VOCABULAIRE DE LA CLASSE
homework (devoirs), subject (matière), exam (examen), to revise (réviser), to improve (améliorer), knowledge (connaissances), skills (compétences), goal (objectif).`
  },
  {
    title: "La cellule, l'ADN et la génétique",
    level: "college",
    subject: "SVT",
    content: `LA CELLULE
Unité structurale et fonctionnelle du vivant. Elle possède une membrane plasmique, un cytoplasme et, chez les eucaryotes, un noyau.
Mitose : division cellulaire qui produit deux cellules filles identiques (même nombre de chromosomes).

ADN ET GÈNES
L'ADN est le support de l'information génétique. Il est constitué de deux brins enroulés en double hélice.
Un gène est une portion d'ADN qui détermine un caractère.
Les chromosomes sont constitués d'ADN et de protéines ; l'espèce humaine possède 46 chromosomes (23 paires).

GÉNÉTIQUE
Allèle : version d'un gène. Génotype : ensemble des allèles d'un individu. Phénotype : ensemble des caractères observables.
Allèle dominant / récessif. Croisement : échiquier de croisement.
Mutation : modification de la séquence de l'ADN, source de diversité génétique.`
  },
  {
    title: "Photosynthèse et respiration cellulaire",
    level: "college",
    subject: "SVT",
    content: `PHOTOSYNTHÈSE
Les végétaux chlorophylliens fabriquent de la matière organique à partir de matière minérale (eau, dioxyde de carbone) et d'énergie lumineuse, en présence de chlorophylle (chloroplastes).
Équation simplifiée : 6 CO₂ + 6 H₂O + lumière → C₆H₁₂O₆ + 6 O₂.
Elle se déroule dans les chloroplastes et libère du dioxygène.

RESPIRATION CELLULAIRE
Dégradation de la matière organique (glucose) en présence de dioxygène pour produire de l'énergie utilisable par la cellule.
Équation simplifiée : C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + énergie.
Elle se déroule dans les mitochondries et se produit chez tous les êtres vivants (végétaux compris).

LIEN
La photosynthèse produit la matière organique et le dioxygène ; la respiration les consomme pour libérer l'énergie nécessaire au fonctionnement des cellules.`
  },
  {
    title: "Géologie : plaques, séismes et volcans",
    level: "college",
    subject: "SVT",
    content: `TECTONIQUE DES PLAQUES
La lithosphère est découpée en plaques mobiles qui se déplacent de quelques centimètres par an.
Frontières divergentes : écartement (dorsales océaniques), création de croûte océanique.
Frontières convergentes : subduction (une plaque plonge sous une autre) ou collision (chaînes de montagnes).
Frontières transformantes : coulissage (failles).

SÉISMES
Rupture de roches en profondeur (foyer), libération d'énergie, ondes sismiques. L'épicentre est le point en surface. Les séismes se concentrent aux frontières de plaques.

VOLCANISME
Magma remonte en surface. Volcan effusif (lave fluide, coulées) et volcan explosif (lave visqueuse, nuées ardentes, cendres). Volcans situés surtout aux zones de subduction et aux dorsales.

ROCHES
Magmatiques (granite, basalte), sédimentaires (calcaire, grès), métamorphiques (marbre). Cycle des roches.`
  },
  {
    title: "Écologie et biodiversité",
    level: "college",
    subject: "SVT",
    content: `ÉCOSYSTÈME
Ensemble formé par un milieu (biotope) et les êtres vivants qui l'habitent (biocénose), ainsi que leurs interactions.

CHAÎNES ALIMENTAIRES
Producteurs primaires (plantes photosynthétiques) → consommateurs primaires (herbivores) → consommateurs secondaires (carnivores) → décomposeurs.
Chaque niveau transfère une partie de l'énergie ; une grande partie est perdue.

CYCLES
Cycle de la matière (carbone, azote, eau) assuré par les échanges entre êtres vivants et milieu.
Flux d'énergie : origine solaire pour presque tous les écosystèmes.

BIODIVERSITÉ
Diversité des espèces, des gènes et des écosystèmes. Menaces : destruction des habitats, pollution, surexploitation, changement climatique.
Protection : aires protégées, réduction des pollutions, développement durable.`
  },
  {
    title: "Électricité : lois et grandeurs",
    level: "college",
    subject: "Physique-Chimie",
    content: `GRANDEURS ET UNITÉS
Tension U en volts (V), intensité I en ampères (A), résistance R en ohms (Ω), puissance P en watts (W), énergie E en joules (J) ou en kilowattheures (kWh).

LOI D'OHM
U = R × I. La résistance R = U / I.

PUISSANCE ET ÉNERGIE
P = U × I (en courant continu) ; E = P × t (t en secondes pour obtenir des joules).
1 kWh = 3,6 × 10⁶ J.

CIRCUITS
Loi des nœuds : la somme des intensités qui arrivent à un nœud est égale à la somme de celles qui en repartent.
Loi des mailles : la somme des tensions le long d'une maille est nulle.
Circuit en série : même intensité partout ; en dérivation : même tension aux bornes de chaque branche.

SÉCURITÉ
Court-circuit, surintensité, fusibles, disjoncteur, mise à la terre.`
  },
  {
    title: "Mouvement, vitesse et énergie",
    level: "college",
    subject: "Physique-Chimie",
    content: `VITESSE
v = d / t (distance parcourue divisée par la durée). Unités : m/s ou km/h. 1 m/s = 3,6 km/h.
Mouvement rectiligne uniforme : vitesse constante, trajectoire droite.

ÉNERGIE CINÉTIQUE
Ec = ½ × m × v² (m en kg, v en m/s, Ec en J). Elle augmente avec la masse et le carré de la vitesse.

ÉNERGIE POTENTIELLE DE PESANTEUR
Ep = m × g × h (g ≈ 9,8 N/kg sur Terre ; h en mètres). Elle augmente avec l'altitude.

ÉNERGIE MÉCANIQUE
Em = Ec + Ep. En l'absence de frottements, l'énergie mécanique se conserve : quand Ec diminue, Ep augmente (et inversement).

TRANSFERTS D'ÉNERGIE
L'énergie ne se crée pas et ne disparaît pas : elle se transfère et se transforme (travail, chaleur, rayonnement).`
  },
  {
    title: "Atomes, ions et molécules",
    level: "college",
    subject: "Physique-Chimie",
    content: `L'ATOME
Constitué d'un noyau (protons chargés positivement + neutrons neutres) et d'électrons (charge négative) qui se déplacent autour.
Numéro atomique Z = nombre de protons = nombre d'électrons dans un atome neutre.
Un atome est électriquement neutre.

TABLEAU PÉRIODIQUE
Les éléments sont classés par numéro atomique croissant ; une ligne = période, une colonne = famille (même nombre d'électrons sur la couche externe).

IONS
Un ion monoatomique est un atome qui a perdu ou gagné un ou plusieurs électrons.
Cation (charge positive) : perte d'électrons (ex. Na⁺). Anion (charge négative) : gain d'électrons (ex. Cl⁻).
Un ion monoatomique porte une charge égale à la différence entre protons et électrons.

MOLÉCULES
Un atome ou groupe d'atomes liés. Formule brute indique la nature et le nombre d'atomes (H₂O, CO₂, CH₄).`
  },
  {
    title: "Transformations chimiques et pH",
    level: "college",
    subject: "Physique-Chimie",
    content: `TRANSFORMATION CHIMIQUE
Les réactifs sont consommés et les produits sont formés. Équation : réactifs → produits.
Conservation de la masse et de la charge : l'équation doit être équilibrée (même nombre de chaque type d'atomes de part et d'autre).

COMBUSTION
Combustion du méthane : CH₄ + 2 O₂ → CO₂ + 2 H₂O. Une combustion a besoin de dioxygène ; elle libère de l'énergie.

pH ET SOLUTIONS
Le pH mesure l'acidité d'une solution (échelle de 0 à 14).
pH < 7 : acide ; pH = 7 : neutre ; pH > 7 : basique.
Ion H⁺ (ion hydrogène) responsable de l'acidité, ion OH⁻ (hydroxyde) responsable de la basicité.
Acide : libère des ions H⁺ dans l'eau. Base : capte des ions H⁺.
Réaction acide + base → sel + eau (neutralisation).`
  },
  {
    title: "Lois de Newton et gravitation",
    level: "lycee",
    subject: "Physique-Chimie",
    content: `PREMIÈRE LOI (PRINCIPE D'INERTIE)
Si la somme des forces s'exerçant sur un objet est nulle, alors l'objet est immobile ou en mouvement rectiligne uniforme. Réciproquement, si le mouvement est rectiligne uniforme ou l'objet immobile, la somme des forces est nulle.

DEUXIÈME LOI
Σ F = m × a (somme des forces en N, masse en kg, accélération en m/s²).
Le vecteur accélération a la même direction et le même sens que la somme des forces.

TROISIÈME LOI (ACTIONS RÉCIPROQUES)
Si A exerce une force sur B, alors B exerce sur A une force de même valeur, même direction et sens opposé : F(A→B) = −F(B→A).

GRAVITATION UNIVERSELLE
F = G × (m₁ × m₂) / d². La force est attractive, proportionnelle aux masses et inversement proportionnelle au carré de la distance.
Poids : P = m × g ; g ≈ 9,8 N/kg à la surface de la Terre.`
  },
  {
    title: "Agents économiques et marché",
    level: "lycee",
    subject: "SES",
    content: `LES AGENTS ÉCONOMIQUES
Ménages : consomment et épargnent ; fournissent le travail.
Entreprises : produisent des biens et services, investissent, embauchent.
État et administrations publiques : produisent des services publics, prélèvent impôts et cotisations, redistribuent.
Banques et institutions financières : financent les agents économiques.
Reste du monde : échanges internationaux.

LE CIRCUIT ÉCONOMIQUE
Les agents échangent sur des marchés : marché des biens et services, marché du travail, marché des capitaux. Les flux réels (biens, travail) et monétaires (paiements, revenus) circulent en sens inverse.

MARCHÉ ET PRIX
Sur un marché concurrentiel, l'offre est croissante avec le prix et la demande décroissante. L'équilibre se situe à l'intersection de l'offre et de la demande.
Facteurs de déplacement : revenus, préférences, coûts de production, nombre d'offreurs, innovations.
Défaillances du marché : monopoles, externalités, biens communs, asymétries d'information.`
  },
  {
    title: "Philosophie : méthode et notions",
    level: "lycee",
    subject: "Philosophie",
    content: `MÉTHODE DE LA DISSERTATION
1. Analyser le sujet : définir chaque terme, repérer les présupposés, formuler une problématique.
2. Construire un plan : thèse → antithèse → synthèse, ou plan progressif.
3. Argumenter : chaque partie mobilise des arguments philosophiques et des exemples précis, avec des références (Platon, Descartes, Kant, Rousseau, Nietzsche, Sartre...).
4. Conclusion : réponse claire à la problématique, sans ouverture artificielle.

NOTIONS À CONNAÎTRE
La liberté : libre arbitre, déterminisme, liberté politique.
La vérité : opinion, raison, vérité scientifique, relativisme.
La conscience : sujet, identité, inconscient.
Le bonheur : désir, plaisir, devoir, sagesse.
La justice : loi, égalité, mérite, droit naturel.
L'art : imitation, création, beauté, jugement de goût.

CONSEIL
Toujours relier une notion à une thèse et à un exemple ; éviter les généralités vagues.`
  },
  {
    title: "SNT : Internet, web et données",
    level: "lycee",
    subject: "SNT",
    content: `INTERNET ET LE WEB
Internet est un réseau de réseaux ; le Web est un service qui utilise Internet (pages reliées par des liens hypertextes).
Une URL permet d'accéder à une ressource. Le protocole HTTP(S) permet l'échange entre client et serveur.

ADRESSES ET ROUTAGE
Chaque machine possède une adresse IP. Le DNS traduit les noms de domaine en adresses IP.
Les données circulent par paquets, acheminés par des routeurs selon des protocoles (TCP/IP).

PAGES WEB
HTML décrit la structure et le contenu ; CSS met en forme ; JavaScript ajoute de l'interactivité.
Un document HTML est constitué de balises (head, body, titres, paragraphes, liens, images).

DONNÉES PERSONNELLES
Collecte, traitement et protection (RGPD, CNIL). Bonnes pratiques : mots de passe solides, attention aux traces laissées en ligne, consentement éclairé.`
  },
  {
    title: "Espagnol : bases et conjugaison",
    level: "college",
    subject: "Espagnol",
    content: `PRÉSENT DE L'INDICATIF
Verbes en -ar : hablo, hablas, habla, hablamos, habláis, hablan.
Verbes en -er : como, comes, come, comemos, coméis, comen.
Verbes en -ir : vivo, vives, vive, vivimos, vivís, viven.
Verbes irréguliers : ser (soy, eres, es, somos, sois, son), estar (estoy, estás, está, estamos, estáis, están), ir (voy, vas, va, vamos, vais, van), tener (tengo, tienes, tiene, tenemos, tenéis, tienen).

SER OU ESTAR ?
Ser : identité, profession, nationalité, caractéristique durable.
Estar : état passager, localisation, sentiment ponctuel.

AUTRES BASES
Hay = il y a (invariable).
Gustar : me gusta / me gustan (aimer).
Futur proche : ir a + infinitif (voy a estudiar).
Passé composé : haber au présent + participe passé (he estudiado).
Question : ¿...? avec ¿qué?, ¿dónde?, ¿cuándo?, ¿cómo?, ¿por qué?`
  }
]
