// Shared core, included by every page.

if ('serviceWorker' in navigator) navigator.serviceWorker.register(new URL('sw.js', document.currentScript.src))

// Installation de l'application sur mobile (PWA).
let installPrompt = null

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault()
  installPrompt = event
  document.dispatchEvent(new Event('app:installable'))
})

window.addEventListener('appinstalled', () => {
  installPrompt = null
  document.dispatchEvent(new Event('app:installed'))
})

window.appInstallable = () => !!installPrompt

window.appDejaInstallee = () =>
  matchMedia('(display-mode: standalone)').matches || navigator.standalone === true

// Ouvre la boîte de dialogue d'installation ; renvoie false si indisponible.
window.installerApp = async () => {
  if (!installPrompt) return false
  installPrompt.prompt()
  await installPrompt.userChoice
  installPrompt = null
  document.dispatchEvent(new Event('app:installed'))
  return true
}

// Data of all pages: JSON in localStorage, keys prefixed with "mbx:".
const store = {
  prefix: 'mbx:',

  get (key, fallback) {
    const value = localStorage.getItem(this.prefix + key)
    return value === null ? fallback : JSON.parse(value)
  },

  set (key, value) {
    localStorage.setItem(this.prefix + key, JSON.stringify(value))
  },

  keys () {
    return Object.keys(localStorage).filter(k => k.startsWith(this.prefix)).map(k => k.slice(this.prefix.length))
  },

  download () {
    const data = Object.fromEntries(this.keys().map(k => [k, this.get(k)]))
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    a.download = `moubillixyz-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
  },

  async restore (file) {
    const data = JSON.parse(await file.text())
    if (!confirm('Remplacer toutes les données de cet appareil ?')) return
    this.keys().forEach(k => localStorage.removeItem(this.prefix + k))
    Object.entries(data).forEach(([k, v]) => this.set(k, v))
    location.reload()
  }
}

// Suivi des révisions : temps passé, cartes révisées, quiz et défi du jour.
function progresJourKey (date = new Date()) {
  return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0')
}

function chargerProgres () {
  const progres = store.get('progres', { days: {} })
  if (!progres.days) progres.days = {}
  return progres
}

function enregistrerActivite (type, valeur = 1) {
  const progres = chargerProgres()
  const key = progresJourKey()
  const jour = { secondes: 0, cartes: 0, quiz: 0, defi: 0, ...(progres.days[key] || {}) }
  jour[type] = (jour[type] || 0) + valeur
  progres.days[key] = jour
  store.set('progres', progres)
}

function progresSerie (progres) {
  const days = (progres && progres.days) || {}
  const actif = (key) => {
    const jour = days[key]
    return !!jour && (
      (jour.secondes || 0) > 0 ||
      (jour.cartes || 0) > 0 ||
      (jour.quiz || 0) > 0 ||
      (jour.defi || 0) > 0 ||
      typeof jour.score === 'number' ||
      typeof jour.total === 'number'
    )
  }
  const date = new Date()
  if (!actif(progresJourKey(date))) date.setDate(date.getDate() - 1)
  let serie = 0
  while (actif(progresJourKey(date))) {
    serie++
    date.setDate(date.getDate() - 1)
  }
  return serie
}

function formaterDuree (secondes) {
  const totalMinutes = Math.floor((secondes || 0) / 60)
  if (totalMinutes < 1) return '0 min'
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  if (!h) return m + ' min'
  return h + ' h' + (m ? ' ' + m + ' min' : '')
}

function telechargerFichier (nom, contenu, type) {
  const url = URL.createObjectURL(new Blob([contenu], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = nom
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function csvDepuisLignes (lignes) {
  const echapper = (valeur) => {
    const texte = String(valeur ?? '')
    return /[";\n\r]/.test(texte) ? '"' + texte.replace(/"/g, '""') + '"' : texte
  }
  return lignes.map((ligne) => ligne.map(echapper).join(',')).join('\r\n')
}

function lignesDepuisCsv (texte) {
  const src = String(texte || '').replace(/^\uFEFF/, '')
  const premiereLigne = src.split(/\r?\n/)[0] || ''
  const separateur = premiereLigne.split(';').length > premiereLigne.split(',').length ? ';' : ','
  const lignes = []
  let ligne = []
  let cellule = ''
  let entreGuillemets = false
  for (let i = 0; i < src.length; i++) {
    const ch = src[i]
    if (entreGuillemets) {
      if (ch === '"') {
        if (src[i + 1] === '"') { cellule += '"'; i++ } else entreGuillemets = false
      } else cellule += ch
    } else if (ch === '"') {
      entreGuillemets = true
    } else if (ch === separateur) {
      ligne.push(cellule)
      cellule = ''
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++
      ligne.push(cellule)
      cellule = ''
      if (ligne.some((c) => c.trim() !== '')) lignes.push(ligne)
      ligne = []
    } else {
      cellule += ch
    }
  }
  if (cellule !== '' || ligne.length) {
    ligne.push(cellule)
    if (ligne.some((c) => c.trim() !== '')) lignes.push(ligne)
  }
  return lignes
}

// Compte le temps passé sur les pages de révision (attribut data-temps-revision).
function activerSuiviTemps () {
  const body = document.body
  if (!body || !body.hasAttribute('data-temps-revision')) return
  let dernier = Date.now()
  const enregistrer = () => {
    const maintenant = Date.now()
    const secondes = Math.floor((maintenant - dernier) / 1000)
    if (secondes <= 0) return
    dernier += secondes * 1000
    enregistrerActivite('secondes', secondes)
  }
  setInterval(() => {
    if (document.visibilityState === 'visible') enregistrer()
    else dernier = Date.now()
  }, 10000)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) enregistrer()
    else dernier = Date.now()
  })
  window.addEventListener('pagehide', enregistrer)
}

// Traduction de l'interface (français par défaut, anglais au choix).
const LANG = store.get('lang', 'fr') === 'en' ? 'en' : 'fr'
const LEVEL_YEARS = { college: ['6e', '5e', '4e', '3e'], lycee: ['2nde', '1re', 'Terminale'] }
const LEVEL = store.get('level', 'college') === 'lycee' ? 'lycee' : 'college'
const YEAR = (() => {
  const saved = store.get('year', '')
  return LEVEL_YEARS[LEVEL].includes(saved) ? saved : LEVEL_YEARS[LEVEL][0]
})()

function setLevel (level) {
  const next = level === 'lycee' ? 'lycee' : 'college'
  store.set('level', next)
  store.set('year', LEVEL_YEARS[next][0])
  location.reload()
}

function setYear (year) {
  if (LEVEL_YEARS[LEVEL].includes(year)) store.set('year', year)
  location.reload()
}
window.LEVEL = LEVEL
window.YEAR = YEAR
window.setLevel = setLevel
window.setYear = setYear

const EN = {
  // Accueil
  'Réviser': 'Review',
  'Rechercher un deck': 'Search decks',
  'Rechercher un deck ou une carte': 'Search decks or cards',
  'Rechercher un deck, un sous-deck ou une carte': 'Search decks, subdecks or cards',
  'Rechercher une carte': 'Search cards',
  'Rechercher un sous-deck': 'Search subdecks',
  'Aucune carte ne correspond à ta recherche.': 'No cards match your search.',
  'Aucun sous-deck ne correspond à ta recherche.': 'No subdecks match your search.',
  'Toutes les matières': 'All subjects',
  'Sans matière': 'No subject',
  'Matière': 'Subject',
  "Aucun deck ne correspond à ta recherche.": 'No decks match your search.',
  'Aucun résultat.': 'No results.',
  'Quiz - StudyMaster': 'Quiz - StudyMaster',
  'Quiz - StudyMaster Pro': 'Quiz - StudyMaster Pro',
  'Source': 'Source',
  'Fiches': 'Sheets',
  'Mode': 'Mode',
  'QCM': 'Multiple choice',
  'Saisie libre': 'Free typing',
  'Nombre de questions': 'Number of questions',
  'Toutes': 'All',
  'Matières': 'Subjects',
  'Aucune': 'None',
  'Choisis les matières sur lesquelles porte le quiz :': 'Choose the subjects for the quiz:',
  'Aucune matière disponible.': 'No subject available.',
  'Commencer le quiz': 'Start quiz',
  'Quel est le titre de cette fiche ?': 'What is the title of this sheet?',
  'Ta réponse': 'Your answer',
  'Valider': 'Check',
  'Bonne réponse ✓': 'Correct ✓',
  'Mauvaise réponse': 'Wrong answer',
  'Réponse attendue :': 'Expected answer:',
  'Question suivante': 'Next question',
  'Voir le score': 'See score',
  'Quiz terminé ✓': 'Quiz complete ✓',
  'Retour aux réglages': 'Back to settings',
  'Aucune fiche disponible pour le quiz.': 'No sheets available for the quiz.',
  'Aucune carte disponible pour le quiz.': 'No cards available for the quiz.',
  "Aucune carte avec une réponse assez courte pour la saisie libre. Essaie le mode QCM.": 'No card with a short enough answer for free typing. Try multiple choice mode.',
  'Planificateur de révision': 'Revision planner',
  'Planificateur de révision - StudyMaster': 'Revision planner - StudyMaster',
  'Planificateur de révision - StudyMaster Pro': 'Revision planner - StudyMaster Pro',

  'Pomodoro': 'Pomodoro',
  'Travail': 'Focus',
  'Repos': 'Break',
  "Travail terminé, place à la pause !": 'Focus session done, time for a break!',
  "Pause terminée, prêt pour un nouveau cycle.": 'Break over, ready for a new cycle.',
  "Sessions aujourd'hui": "Today's sessions",
  "Temps de travail aujourd'hui": "Focus time today",
  'Total': 'Total',
  'Sessions': 'Sessions',
  'Aucune session terminée pour l\'instant.': 'No completed session yet.',
  'Cycle : 25 min de travail, 5 min de pause.': 'Cycle: 25 min focus, 5 min break.',
  "Date de l'examen": 'Exam date',
  'Matières à réviser': 'Subjects to revise',
  'Tout sélectionner': 'Select all',
  'Tout désélectionner': 'Deselect all',
  'Générer le planning': 'Generate schedule',
  "Choisis une date d'examen.": 'Choose an exam date.',
  "La date d'examen doit être dans le futur.": 'The exam date must be in the future.',
  'Choisis au moins une matière.': 'Choose at least one subject.',
  "Planning jusqu'au": 'Schedule until',
  "Aucun planning pour l'instant. Choisis une date et des matières puis génère ton planning.": "No schedule yet. Choose an exam date and subjects, then generate your schedule.",
  "Aujourd'hui": 'Today',
  'Demain': 'Tomorrow',
  'Fiches de révision': 'Revision sheets',
  'Compte à rebours': 'Countdown',
  'Installer sur mobile': 'Install on mobile',
  "Installer l'application": 'Install the app',
  "Android : ouvrir cette page dans Chrome, puis menu ⋮ → « Installer l'application ».": 'Android: open this page in Chrome, then menu ⋮ → “Install app”.',
  "iPhone : ouvrir cette page dans Safari, puis Partager → « Sur l'écran d'accueil ».": 'iPhone: open this page in Safari, then Share → “Add to Home Screen”.',
  'Faire un don': 'Donate',
  'Faire un don à StudyMaster': 'Donate to StudyMaster',
  'Faire un don à StudyMaster Pro': 'Donate to StudyMaster Pro',
  'Laisser un feedback sur StudyMaster': 'Give feedback on StudyMaster',
  'Ouvrir le compte à rebours': 'Open countdown',

  // Titres des pages
  'Fiches de révision - StudyMaster': 'Revision sheets - StudyMaster',
  'Fiches de révision - StudyMaster Pro': 'Revision sheets - StudyMaster Pro',
  'Compte à rebours - StudyMaster': 'Countdown - StudyMaster',
  'Compte à rebours - StudyMaster Pro': 'Countdown - StudyMaster Pro',
  'Faire un don - StudyMaster': 'Donate - StudyMaster',
  'Faire un don - StudyMaster Pro': 'Donate - StudyMaster Pro',
  'Laisser un feedback - StudyMaster': 'Leave feedback - StudyMaster',

  // FlashCards
  'Nouveau deck': 'New deck',
  'Mes decks': 'My decks',
  'Année': 'Year',
  'Collège': 'Middle school',
  'Lycée': 'High school',
  'Mes fiches': 'My sheets',
  'Fiches préremplies': 'Preloaded sheets',
  'Aucune fiche ne correspond à ta recherche.': 'No sheets match your search.',
  'Decks préremplis': 'Preloaded decks',
  "Aucun deck créé pour l'instant.": 'No custom decks yet.',
  'Nom': 'Name',
  'Créer le deck': 'Create deck',
  "Aucun deck pour l'instant.": 'No decks yet.',
  'Supprimer': 'Delete',
  'Modifier': 'Edit',
  'Modifier la carte': 'Edit card',
  'Nouvelle carte': 'New card',
  'Recto': 'Front',
  'Verso': 'Back',
  'recto': 'front',
  'verso': 'back',
  'Ajouter une image': 'Add image',
  "Adresse de l'image (": 'Image URL (',
  'Insérer': 'Insert',
  'Annuler': 'Cancel',
  'Enregistrer': 'Save',
  'Ajouter': 'Add',
  'Cartes': 'Cards',
  'Sous-decks': 'Subdecks',
  'Afficher les sous-decks': 'Show subdecks',
  'Masquer les sous-decks': 'Hide subdecks',
  'Aucun sous-deck.': 'No subdecks.',
  'Nouveau sous-deck': 'New subdeck',
  'Créer le sous-deck': 'Create subdeck',
  'Arrêter': 'Stop',
  'Recto → Verso': 'Front → Back',
  'Verso → Recto': 'Back → Front',
  'Afficher la réponse': 'Show answer',
  'À revoir': 'Again',
  'Difficile': 'Hard',
  'Bien': 'Good',
  'Facile': 'Easy',
  'Terminé ✓': 'Done ✓',
  'Retour aux cartes': 'Back to cards',

  // Fiches
  'Rechercher': 'Search',
  'Nouvelle fiche': 'New sheet',
  'Modifier la fiche': 'Edit sheet',
  "Aucune fiche pour l'instant.": 'No sheets yet.',
  'Titre': 'Title',
  'Matière (optionnel)': 'Subject (optional)',
  'Contenu': 'Content',
  "Adresse de l'image (https://...)": 'Image URL (https://...)',
  '← Retour': '← Back',
  '← Fiches': '← Sheets',

  // Compte à rebours
  'Durée (minutes)': 'Duration (minutes)',
  'Temps écoulé ✓': "Time's up ✓",
  'Recommencer': 'Restart',
  'Démarrer': 'Start',
  'Réinitialiser': 'Reset',
  "Le compte à rebours s'arrête automatiquement si tu quittes l'application.": 'The countdown stops automatically if you leave the app.',

  // Dons
  'StudyMaster est gratuit, sans publicité et sans compte à créer. Si tu veux soutenir le projet, tu peux faire un don du montant de ton choix et nous laisser un message.': "StudyMaster is free, ad-free and requires no account. If you'd like to support the project, you can donate any amount and leave us a message.",
  'StudyMaster Pro est sans publicité et sans compte à créer. Si tu veux soutenir le projet, tu peux faire un don du montant de ton choix et nous laisser un message.': "StudyMaster Pro is ad-free and requires no account. If you'd like to support the project, you can donate any amount and leave us a message.",
  'Paiement via PayPal :': 'Payment via PayPal:',
  'ton message est enregistré, puis tu finalises ton don directement sur PayPal.': 'your message is saved, then you complete your donation directly on PayPal.',
  'Tu préfères Ko-fi ? Tu peux aussi faire un don directement sur Ko-fi.': 'Prefer Ko-fi? You can also donate directly on Ko-fi.',
  '♥ Faire un don sur Ko-fi': '♥ Donate on Ko-fi',
  'Montant du don': 'Donation amount',
  'Autre montant (€)': 'Other amount (€)',
  'Ex. : 15': 'e.g. 15',
  'Ex. : Alex': 'e.g. Alex',
  'Le montant minimum est de 1 €.': 'The minimum amount is €1.',
  'Ton message': 'Your message',
  'Prénom ou pseudo (optionnel)': 'First name or nickname (optional)',
  'Message (optionnel)': 'Message (optional)',
  "Un mot d'encouragement, une idée, un bug…": 'A few words of encouragement, an idea, a bug…',
  "Enregistrement…": 'Saving…',
  'Continuer vers PayPal': 'Continue to PayPal',
  'Choisis un montant': 'Choose an amount',
  'Tu vas être redirigé vers PayPal pour finaliser ton don en toute sécurité.': 'You will be redirected to PayPal to complete your donation securely.',
  'Merci pour ton soutien': 'Thank you for your support',
  'Don ponctuel de': 'One-time donation of',
  'Ton message :': 'Your message:',
  'Message enregistré ✓': 'Message saved ✓',
  'Don enregistré ✓': 'Donation saved ✓',
  "Ton message n'a pas pu être enregistré (serveur indisponible), mais tu peux quand même faire ton don sur PayPal.": "Your message couldn't be saved (server unavailable), but you can still make your donation on PayPal.",
  'Le serveur est indisponible, mais tu peux quand même faire ton don sur PayPal.': 'The server is unavailable, but you can still make your donation on PayPal.',
  'Payer': 'Pay',
  'avec PayPal': 'with PayPal',
  'Tu vas ouvrir PayPal dans cet onglet pour finaliser le paiement en toute sécurité.': 'PayPal will open in this tab so you can complete the payment securely.',
  'Modifier mon don': 'Edit my donation',
  'À quoi sert ton don ?': 'What is your donation used for?',
  "Garder l'application gratuite et sans publicité": 'Keep the app free and ad-free',
  "Soutenir le développement de l'application": 'Support the development of the app',
  "Financer l'hébergement du site": 'Fund the site hosting',
  'Développer de nouvelles fonctionnalités': 'Develop new features',

  // Feedback
  'Laisser un feedback': 'Leave feedback',
  "Une idée d'amélioration, un bug à signaler, un avis ? Envoie-nous ton feedback : il sert directement à améliorer StudyMaster.": "An idea for improvement, a bug to report, an opinion? Send us your feedback: it directly helps improve StudyMaster.",
  'Type de feedback': 'Feedback type',
  'Idée': 'Idea',
  'Bug': 'Bug',
  'Autre': 'Other',
  "Une idée, un bug, un avis sur l'application…": 'An idea, a bug, feedback about the app…',
  'Envoi…': 'Sending…',
  'Envoyer mon feedback': 'Send feedback',
  "Ton feedback n'a pas pu être envoyé (serveur indisponible). Réessaie dans un instant.": "Your feedback couldn't be sent (server unavailable). Please try again in a moment.",
  'Pas de compte à créer : ton feedback est envoyé anonymement, sauf si tu signes avec ton prénom ou pseudo.': 'No account needed: your feedback is sent anonymously unless you sign with your name or nickname.',
  'Merci pour ton feedback': 'Thank you for your feedback',
  'Message envoyé ✓': 'Message sent ✓',
  'Ton feedback': 'Your feedback',
  'Envoyer un autre feedback': 'Send another feedback',
  'Envie de soutenir le projet ?': 'Want to support the project?',
  'Tu peux aussi': 'You can also',
  'faire un don': 'make a donation',
  'pour aider StudyMaster à rester gratuit et sans publicité.': 'to help keep StudyMaster free and ad-free.',
  // Défi du jour et statistiques
  'Défi du jour': 'Daily challenge',
  'Défi du jour - StudyMaster Pro': 'Daily challenge - StudyMaster Pro',
  '8 questions mélangées entre plusieurs matières. Un nouveau défi chaque jour !': '8 mixed questions across several subjects. A new challenge every day!',
  'Réponds à 8 questions mélangées pour garder ta série de jours et améliorer ton score.': 'Answer 8 mixed questions to keep your day streak and improve your score.',
  "Ton score et ta série de jours seront enregistrés à la fin du défi.": 'Your score and day streak will be saved at the end of the challenge.',
  'Défi terminé ✓': 'Challenge complete ✓',
  'Refaire le défi du jour': "Replay today's challenge",
  'Commencer le défi du jour': "Start today's challenge",
  '8 questions mélangées et une série de jours à faire grandir.': '8 mixed questions and a day streak to grow.',
  'Statistiques': 'Statistics',
  'Statistiques - StudyMaster Pro': 'Statistics - StudyMaster Pro',
  'Suis tes cartes maîtrisées, ta série de jours et ton temps de révision.': 'Track your mastered cards, day streak and revision time.',
  'Regarde tes progrès : les cartes que tu maîtrises, ta série de jours et le temps passé à réviser.': 'Look at your progress: mastered cards, day streak and time spent revising.',
  '7 derniers jours': 'Last 7 days',
  'Minutes de révision par jour': 'Revision minutes per day',
  'Cartes maîtrisées :': 'Mastered cards:',
  "cartes révisées avec un intervalle d'au moins 4 jours.": 'cards reviewed with an interval of at least 4 days.',
  'Temps de révision :': 'Revision time:',
  'temps passé sur les flashcards, les fiches, le quiz, le défi et les sessions Pomodoro.': 'time spent on flashcards, sheets, quiz, challenge and Pomodoro sessions.',
  // Import / export
  'Importer / exporter mes fiches': 'Import / export my sheets',
  'Importer / exporter mes decks': 'Import / export my decks',
  'Exporte tes fiches pour les partager ou les transférer sur un autre appareil. Formats acceptés : JSON et CSV.': 'Export your sheets to share them or transfer them to another device. Supported formats: JSON and CSV.',
  'Exporte tes decks pour les partager ou les transférer sur un autre appareil. Formats acceptés : JSON et CSV.': 'Export your decks to share them or transfer them to another device. Supported formats: JSON and CSV.',
  'Exporter en JSON': 'Export as JSON',
  'Exporter en CSV': 'Export as CSV',
  'Importer un fichier (JSON ou CSV)': 'Import a file (JSON or CSV)',
  // Mode test des fiches
  'Je me teste': 'Test myself',
  'Quitter le mode test': 'Exit test mode',
  'Essaie de réciter la fiche de mémoire, puis clique pour vérifier.': 'Try to recite the sheet from memory, then tap to check.',
  'Le contenu de la fiche est masqué.': 'The sheet content is hidden.',
  'Afficher la fiche': 'Show sheet',
  'Masquer à nouveau': 'Hide again',
  // Rejouer les erreurs du quiz
  'Bravo, aucune erreur !': 'Well done, no mistakes!',
  'Erreurs à revoir :': 'Mistakes to review:',
  'Refaire seulement les questions ratées': 'Replay only the missed questions',
  // Réglages Pomodoro
  'Réglages Pomodoro': 'Pomodoro settings',
  'Travail (min)': 'Focus (min)',
  'Pause (min)': 'Break (min)',
  'Retour': 'Back',
  'Défi du jour - StudyMaster': 'Daily challenge - StudyMaster',
  'Statistiques - StudyMaster': 'Statistics - StudyMaster',
  '8 questions mélangées à partir de tes cartes et de tes fiches. Un nouveau défi chaque jour !': '8 mixed questions from your cards and sheets. A new challenge every day!',
  'Regarde tes progrès : les cartes que tu maîtrises, ta série de jours et le temps passé à réviser.': 'Look at your progress: mastered cards, day streak and time spent revising.',
  '7 derniers jours': 'Last 7 days',
  'Minutes de révision par jour': 'Revision minutes per day',
  'Cartes maîtrisées :': 'Mastered cards:',
  "cartes révisées avec un intervalle d'au moins 4 jours.": 'cards reviewed with an interval of at least 4 days.',
  'Temps de révision :': 'Revision time:',
  'temps passé sur les flashcards, les fiches, le quiz, le défi et les sessions Pomodoro.': 'time spent on flashcards, sheets, quiz, challenge and Pomodoro sessions.',
}

function t (fr) {
  return LANG === 'en' && EN[fr] ? EN[fr] : fr
}


// Matières scolaires communes (fiches, decks, planificateur).
var STUDY_SUBJECTS = [
  'Français', 'Mathématiques', 'Histoire-Géographie', 'EMC', 'Philosophie', 'Anglais',
  'Espagnol', 'Allemand', 'Italien', 'Latin', 'Grec ancien', 'SVT', 'Physique-Chimie',
  "Sciences de l'ingénieur", 'Enseignement scientifique', 'SNT', 'NSI / Informatique',
  'Technologie', 'SES', 'Économie', 'Droit', 'Arts plastiques', 'Éducation musicale', 'EPS', 'Autre'
]
var SUBJECTS_EN = {
  'Français': 'French', 'Mathématiques': 'Mathematics', 'Histoire-Géographie': 'History-Geography',
  'EMC': 'Civic education', 'Philosophie': 'Philosophy', 'Anglais': 'English', 'Espagnol': 'Spanish',
  'Allemand': 'German', 'Italien': 'Italian', 'Latin': 'Latin', 'Grec ancien': 'Ancient Greek',
  'SVT': 'Biology-Geology', 'Physique-Chimie': 'Physics-Chemistry',
  "Sciences de l'ingénieur": 'Engineering science', 'Enseignement scientifique': 'Scientific education',
  'SNT': 'Digital sciences', 'NSI / Informatique': 'Computer science', 'Technologie': 'Technology',
  'SES': 'Economics-Sociology', 'Économie': 'Economics', 'Droit': 'Law', 'Arts plastiques': 'Visual arts',
  'Éducation musicale': 'Music', 'EPS': 'PE', 'Autre': 'Other'
}
function subjectLabel (subject) {
  return LANG === 'en' ? (SUBJECTS_EN[subject] || subject) : subject
}

function setLang (lang) {
  store.set('lang', lang === 'en' ? 'en' : 'fr')
  location.reload()
}

// Affiche les deux boutons Collège / Lycée dans les pages qui ont un conteneur [data-level-switch].
function renderLevelSwitches () {
  document.querySelectorAll('[data-level-switch]').forEach((container) => {
    container.innerHTML = ''
    ;[['college', 'Collège'], ['lycee', 'Lycée']].forEach(([value, label]) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = label
      if (value === LEVEL) button.className = 'on'
      button.onclick = () => setLevel(value)
      container.appendChild(button)
    })
  })
}

function renderYearSwitches () {
  document.querySelectorAll('[data-year-switch]').forEach((container) => {
    container.innerHTML = ''
    const label = document.createElement('label')
    label.className = 'year-switch'
    const span = document.createElement('span')
    span.className = 'dim text-sm'
    span.textContent = 'Année'
    const select = document.createElement('select')
    select.setAttribute('aria-label', 'Année')
    LEVEL_YEARS[LEVEL].forEach((year) => {
      const option = document.createElement('option')
      option.value = year
      option.textContent = year
      if (year === YEAR) option.selected = true
      select.appendChild(option)
    })
    select.onchange = () => setYear(select.value)
    label.append(span, select)
    container.appendChild(label)
  })
}

// Traduit les textes statiques de la page (le contenu créé par l'utilisateur est ignoré).
function applyI18n () {
  document.documentElement.lang = LANG
  document.title = t(document.title)
  renderLevelSwitches()
  renderYearSwitches()
  if (!document.querySelector('.lang-switch')) {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'lang-switch'
    btn.textContent = LANG === 'fr' ? 'EN' : 'FR'
    const label = LANG === 'fr' ? 'Switch to English' : 'Passer en français'
    btn.title = label
    btn.setAttribute('aria-label', label)
    btn.onclick = () => setLang(LANG === 'fr' ? 'en' : 'fr')
    document.body.appendChild(btn)
  }
  if (LANG !== 'en') return
  const walk = (root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    const nodes = []
    while (walker.nextNode()) nodes.push(walker.currentNode)
    for (const node of nodes) {
      const parent = node.parentElement
      if (parent && parent.closest('script,style,textarea,code,pre,[x-text],.lang-switch')) continue
      const value = node.nodeValue
      const m = value.match(/^(\s*)([\s\S]*?)(\s*)$/)
      if (m && EN[m[2]]) node.nodeValue = m[1] + EN[m[2]] + m[3]
    }
    const elements = root.nodeType === 1 ? [root, ...root.querySelectorAll('*')] : [...root.querySelectorAll('*')]
    for (const el of elements) {
      for (const attr of ['placeholder', 'aria-label', 'title']) {
        const val = el.getAttribute && el.getAttribute(attr)
        if (val && EN[val]) el.setAttribute(attr, EN[val])
      }
    }
    root.querySelectorAll && root.querySelectorAll('template').forEach((tpl) => walk(tpl.content))
  }
  walk(document.body || document)
  document.querySelectorAll('template').forEach((tpl) => walk(tpl.content))
}

window.t = t
window.LANG = LANG
window.setLang = setLang

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyI18n)
else applyI18n()

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', activerSuiviTemps)
else activerSuiviTemps()

// Pages using Alpine get $store.profile, saved on every change.
document.addEventListener('alpine:init', () => {
  Alpine.store('profile', { name: '', sex: '', ...store.get('profile', {}) })
  Alpine.effect(() => store.set('profile', Alpine.store('profile')))
})
