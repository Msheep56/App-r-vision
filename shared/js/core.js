// Shared core, included by every page (version gratuite et Pro).

const APP_VARIANTE = document.currentScript && document.currentScript.dataset.app === 'gratuit' ? 'gratuit' : 'payant'

function determinerBaseApplication () {
  const chemin = location.pathname
  for (const dossier of ['/payant/', '/gratuit/']) {
    const position = chemin.indexOf(dossier)
    if (position !== -1) {
      const racine = location.protocol === 'file:' ? 'file://' : location.origin
      return racine + chemin.slice(0, position + dossier.length)
    }
  }
  const script = document.currentScript
  if (script && script.dataset.base) return new URL(script.dataset.base, script.src).href
  return (location.protocol === 'file:' ? 'file://' : location.origin) + '/'
}

const APP_BASE_URL = determinerBaseApplication()

if ('serviceWorker' in navigator) {
  const avaitControleur = !!navigator.serviceWorker.controller
  // Quand une nouvelle version de l'app prend le contrôle, on recharge pour l'afficher tout de suite.
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (avaitControleur) location.reload()
  })
  navigator.serviceWorker.register(new URL('sw.js', APP_BASE_URL))
}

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

// Accès protégé de la version payante : code d'accès à déverrouiller une fois sur l'appareil.
const ACCES_BASE = APP_BASE_URL
const ACCES_CLE = 'majormind-pro-acces-v2'
const ACCES_ANCIENNE_CLE = 'studymaster-pro-acces-v2'
const ACCES_HASH = '0d4f92a24f93de' // hash du code d'accès

function accesHash (valeur) {
  const text = valeur.trim().toUpperCase()
  let h1 = 0xdeadbeef
  let h2 = 0x41c6ce57
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, '0')
}

function accesDebloque () {
  if (APP_VARIANTE !== 'payant') return true
  if (localStorage.getItem(ACCES_CLE) === 'ok') return true
  if (localStorage.getItem(ACCES_ANCIENNE_CLE) === 'ok') {
    localStorage.setItem(ACCES_CLE, 'ok')
    localStorage.removeItem(ACCES_ANCIENNE_CLE)
    return true
  }
  return false
}

function afficherPorteAcces () {
  if (document.getElementById('porte-acces')) return
  const porte = document.createElement('main')
  porte.id = 'porte-acces'
  porte.className = 'porte-acces'
  porte.innerHTML = `
    <img src="${new URL('logo.png', ACCES_BASE).href}" alt="">
    <h1>MajorMind Pro</h1>
    <p>${t("Cette version est réservée aux personnes qui ont un code d'accès.")}</p>
    <form>
      <label class="block">
        <span class="dim">${t("Code d'accès")}</span>
        <input type="password" name="code" required autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" aria-label="${t("Code d'accès")}">
      </label>
      <button class="w-full mt-3 btn-principal" type="submit">${t('Déverrouiller')}</button>
      <p class="erreur" role="alert" hidden>${t('Code incorrect. Vérifie et réessaie.')}</p>
    </form>
  `
  document.body.appendChild(porte)
  const form = porte.querySelector('form')
  const input = porte.querySelector('input')
  const erreur = porte.querySelector('.erreur')
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (accesHash(input.value) === ACCES_HASH) {
      localStorage.setItem(ACCES_CLE, 'ok')
      location.reload()
    } else {
      erreur.hidden = false
      input.select()
    }
  })
  input.addEventListener('input', () => { erreur.hidden = true })
  setTimeout(() => input.focus(), 50)
}

if (APP_VARIANTE === 'payant' && !accesDebloque()) {
  document.documentElement.classList.add('acces-verrouille')
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', afficherPorteAcces)
  else afficherPorteAcces()
}

// Data of all pages: JSON in localStorage, keys prefixed with "mbx:".
const store = {
  // Stockage séparé entre la version gratuite et la version payante.
  prefix: APP_VARIANTE === 'payant' ? 'mbx-payant:' : 'mbx:',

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
    a.download = `majormind-${new Date().toISOString().slice(0, 10)}.json`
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


// Clé stable d'une fiche de révision (les fiches préremplies n'ont pas d'identifiant fixe).
function cleFicheRevision (sheet, estPreset) {
  if (!sheet) return ''
  const preset = estPreset === undefined ? !!sheet.preset : estPreset
  return preset ? 'pre:' + (sheet.subject || '') + '||' + (sheet.title || '') : 'fiche:' + sheet.id
}

// Suivi des révisions : temps passé, cartes révisées, quiz et défi du jour.
function progresJourKey (date = new Date()) {
  return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0')
}

function chargerProgres () {
  const progres = store.get('progres', { days: {} })
  if (!progres.days) progres.days = {}
  if (!progres.matieres) progres.matieres = {}
  return progres
}

function enregistrerStatMatiere (matiere, { secondes = 0, reponses = 0, bonnes = 0 } = {}) {
  const cle = matiere || 'Sans matière'
  const progres = chargerProgres()
  const stats = { secondes: 0, reponses: 0, bonnes: 0, ...(progres.matieres[cle] || {}) }
  stats.secondes += Math.max(0, Math.round(secondes || 0))
  stats.reponses += Math.max(0, reponses || 0)
  stats.bonnes += Math.max(0, Math.min(reponses || 0, bonnes || 0))
  progres.matieres[cle] = stats
  store.set('progres', progres)
}

// Matière (deck racine) et chapitre (sous-deck) d'une carte.
function sujetDeDeck (deck, decksParId) {
  let courant = deck
  while (courant && courant.parentId && decksParId && decksParId.has(courant.parentId)) {
    courant = decksParId.get(courant.parentId) || courant
  }
  return (courant && (courant.subject || courant.name)) || 'Sans matière'
}

function chapitreDeDeck (deck, decksParId) {
  if (!deck) return 'Sans matière'
  const chaine = []
  const visites = new Set()
  let courant = deck
  while (courant && !visites.has(courant.id)) {
    visites.add(courant.id)
    chaine.unshift(courant)
    courant = courant.parentId && decksParId ? decksParId.get(courant.parentId) : null
  }
  const noms = chaine.map(d => d.name).filter(Boolean)
  if (!noms.length) return 'Sans matière'
  return noms.length > 1 ? noms.slice(1).join(' / ') : noms[0]
}

// Texte affiché sous la correction d'une question de quiz ou de défi.
function explicationReponse (question) {
  if (!question) return ''
  if (question.explication) return question.explication
  if (question.kind === 'sheet') {
    if (question.contenu) {
      const texte = question.contenu.length > 600 ? question.contenu.slice(0, 600) + '…' : question.contenu
      return t('Contenu de la fiche :') + '\n' + texte
    }
    return ''
  }
  if (question.kind === 'card') {
    const contexte = question.paquetLabel || (question.subject ? subjectLabel(question.subject) : '')
    const prefixe = contexte
      ? (LANG === 'en' ? 'Card from “' + contexte + '”. ' : 'Carte du chapitre « ' + contexte + ' ». ')
      : ''
    return prefixe + t('Réponse complète :') + ' ' + (question.answer || '')
  }
  return ''
}

function enregistrerActivite (type, valeur = 1) {
  const progres = chargerProgres()
  const key = progresJourKey()
  const jour = { secondes: 0, cartes: 0, quiz: 0, defi: 0, ...(progres.days[key] || {}) }
  jour[type] = (jour[type] || 0) + valeur
  progres.days[key] = jour
  store.set('progres', progres)
  afficherObjectifQuotidien()
  verifierBadges()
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
  if (!accesDebloque()) return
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


// Badges, objectif quotidien, confort de lecture et petits encouragements.
const BADGES = [
  { id: 'cartes10', icone: '🃏', titre: '10 cartes révisées', description: 'Réviser 10 cartes au total.', test: s => s.cartes >= 10 },
  { id: 'cartes50', icone: '🎴', titre: '50 cartes révisées', description: 'Réviser 50 cartes au total.', test: s => s.cartes >= 50 },
  { id: 'cartes100', icone: '💯', titre: '100 cartes révisées', description: 'Réviser 100 cartes au total.', test: s => s.cartes >= 100 },
  { id: 'cartes250', icone: '🪄', titre: '250 cartes révisées', description: 'Réviser 250 cartes au total.', test: s => s.cartes >= 250 },
  { id: 'cartes500', icone: '🚀', titre: '500 cartes révisées', description: 'Réviser 500 cartes au total.', test: s => s.cartes >= 500 },
  { id: 'serie3', icone: '🔥', titre: "3 jours d'affilée", description: 'Réviser 3 jours de suite.', test: s => s.serie >= 3 },
  { id: 'serie7', icone: '🏅', titre: "7 jours d'affilée", description: 'Réviser 7 jours de suite.', test: s => s.serie >= 7 },
  { id: 'serie14', icone: '🗓️', titre: "14 jours d'affilée", description: 'Réviser 14 jours de suite.', test: s => s.serie >= 14 },
  { id: 'serie30', icone: '👑', titre: "30 jours d'affilée", description: 'Réviser 30 jours de suite.', test: s => s.serie >= 30 },
  { id: 'quizParfait', icone: '🎯', titre: 'Quiz parfait', description: "Répondre correctement à toutes les questions d'un quiz.", test: s => s.quizParfaits >= 1 },
  { id: 'quiz10', icone: '🧠', titre: '10 quiz terminés', description: 'Terminer 10 quiz au total.', test: s => s.quiz >= 10 },
  { id: 'quiz50', icone: '🧩', titre: '50 quiz terminés', description: 'Terminer 50 quiz au total.', test: s => s.quiz >= 50 },
  { id: 'quiz100', icone: '🎓', titre: '100 quiz terminés', description: 'Terminer 100 quiz au total.', test: s => s.quiz >= 100 },
  { id: 'defi1', icone: '🏆', titre: 'Défi relevé', description: 'Terminer un défi du jour.', test: s => s.defi >= 1 },
  { id: 'defi10', icone: '🥇', titre: '10 défis relevés', description: 'Terminer 10 défis du jour.', test: s => s.defi >= 10 },
  { id: 'revision30', icone: '⏱️', titre: '30 minutes de révision', description: 'Cumuler 30 minutes de révision.', test: s => s.secondes >= 1800 },
  { id: 'revision120', icone: '📚', titre: '2 heures de révision', description: 'Cumuler 2 heures de révision.', test: s => s.secondes >= 7200 },
  { id: 'revision600', icone: '🌟', titre: '10 heures de révision', description: 'Cumuler 10 heures de révision.', test: s => s.secondes >= 36000 },
  { id: 'revision3000', icone: '🏔️', titre: '50 heures de révision', description: 'Cumuler 50 heures de révision.', test: s => s.secondes >= 180000 }
]

function statistiquesProgression () {
  const progres = chargerProgres()
  const jours = Object.values(progres.days || {})
  const total = { cartes: 0, secondes: 0, quizParfaits: 0, quiz: 0, defi: 0 }
  for (const jour of jours) {
    total.cartes += jour.cartes || 0
    total.secondes += jour.secondes || 0
    total.quizParfaits += jour.quizParfaits || 0
    total.quiz += jour.quiz || 0
    total.defi += jour.defi || 0
  }
  total.serie = progresSerie(progres)
  return total
}

function badgesObtenus () {
  return store.get('badges', { ids: [] }).ids || []
}

function afficherToastBadge (badge) {
  if (typeof document === 'undefined' || !document.body || document.getElementById('porte-acces')) return
  let zone = document.getElementById('toast-badges')
  if (!zone) {
    zone = document.createElement('div')
    zone.id = 'toast-badges'
    zone.className = 'toast-badges'
    document.body.appendChild(zone)
  }
  const toast = document.createElement('div')
  toast.className = 'toast-badge'
  toast.setAttribute('role', 'status')
  const icone = document.createElement('span')
  icone.className = 'toast-badge-icone'
  icone.textContent = badge.icone
  const texte = document.createElement('span')
  const titre = document.createElement('strong')
  titre.textContent = t('Badge débloqué :') + ' ' + t(badge.titre)
  const desc = document.createElement('span')
  desc.className = 'toast-badge-desc'
  desc.textContent = t(badge.description)
  texte.append(titre, desc)
  toast.append(icone, texte)
  zone.appendChild(toast)
  setTimeout(() => { toast.classList.add('partir') }, 4200)
  setTimeout(() => { toast.remove() }, 4700)
}

function verifierBadges (silencieux = false) {
  const stats = statistiquesProgression()
  const deja = new Set(badgesObtenus())
  const nouveaux = []
  for (const badge of BADGES) {
    if (!deja.has(badge.id) && badge.test(stats)) {
      deja.add(badge.id)
      nouveaux.push(badge)
    }
  }
  if (nouveaux.length) {
    store.set('badges', { ids: [...deja] })
    if (!silencieux) nouveaux.forEach(afficherToastBadge)
  }
  return nouveaux
}

function objectifQuotidienHTML () {
  const progres = chargerProgres()
  const cartes = ((progres.days || {})[progresJourKey()] || {}).cartes || 0
  const objectif = 10
  const pourcentage = Math.min(100, Math.round(cartes * 100 / objectif))
  const atteint = cartes >= objectif
  const titre = LANG === 'en'
    ? 'Daily goal: ' + Math.min(cartes, objectif) + ' / ' + objectif + ' cards reviewed'
    : 'Objectif du jour : ' + Math.min(cartes, objectif) + ' / ' + objectif + ' cartes révisées'
  const message = atteint
    ? (LANG === 'en' ? 'Goal reached, well done! 🎉' : 'Objectif atteint, bravo ! 🎉')
    : (LANG === 'en'
      ? (objectif - cartes) + ' more card' + (objectif - cartes > 1 ? 's' : '') + ' to reach your goal.'
      : 'Encore ' + (objectif - cartes) + ' carte' + (objectif - cartes > 1 ? 's' : '') + ' pour atteindre ton objectif.')
  return '<p class="objectif-titre">' + titre + '</p>'
    + '<div class="barre-progression" role="progressbar" aria-valuemin="0" aria-valuemax="' + objectif + '" aria-valuenow="' + Math.min(cartes, objectif) + '">'
    + '<div class="barre-progression-remplie" style="width:' + pourcentage + '%"></div></div>'
    + '<p class="objectif-message">' + message + '</p>'
}

function afficherObjectifQuotidien () {
  const zone = document.querySelector('[data-objectif-quotidien]')
  if (zone) zone.innerHTML = objectifQuotidienHTML()
}

function encouragementQuiz (score, total) {
  if (!total) return ''
  if (score === total) return t('Parfait, sans faute ! Tu maîtrises ce chapitre. 🏆')
  const pourcentage = score / total
  if (pourcentage >= 0.8) return t('Excellent travail, continue comme ça ! 🌟')
  if (pourcentage >= 0.5) return t('Bon effort ! Revois tes erreurs et tu progresseras encore. 💪')
  return t("Ne lâche rien : chaque essai t'aide à mieux retenir. 🌱")
}

function encouragementRevision () {
  return t('Bravo pour cette séance de révision ! Chaque carte revue renforce ta mémoire. 💪')
}

function encouragementSession (cartes, reussis, total) {
  if (!total) return cartes > 0 ? encouragementRevision() : ''
  return encouragementQuiz(reussis, total)
}

function appliquerAffichage () {
  const reglages = store.get('affichage', {})
  const html = document.documentElement
  if (!html) return
  html.classList.remove('police-serif', 'police-sans', 'police-dys')
  const police = reglages.police || 'defaut'
  if (police === 'serif' || police === 'sans' || police === 'dys') html.classList.add('police-' + police)
  const taille = Number(reglages.taille)
  html.style.fontSize = (Number.isFinite(taille) && taille >= 80 && taille <= 160 ? taille : 100) + '%'
}

appliquerAffichage()


// Rappels de révision par notification.
const RAPPEL_BASE = APP_BASE_URL
let rappelMinuteur = null

function compterCartesARevoir () {
  const data = store.get('flashcards', { decks: [], cards: [] })
  const maintenant = Date.now()
  return (data.cards || []).filter(card => (card.due || 0) <= maintenant).length
}

async function demanderPermissionRappel () {
  if (typeof Notification === 'undefined') return 'unsupported'
  if (Notification.permission === 'granted') return 'granted'
  if (Notification.permission === 'denied') return 'denied'
  try {
    return await Notification.requestPermission()
  } catch {
    return 'denied'
  }
}

async function afficherNotificationRappel () {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return false
  const nombre = compterCartesARevoir()
  const titre = LANG === 'en' ? 'Revision reminder' : 'Rappel de révision'
  const corps = LANG === 'en'
    ? (nombre > 0 ? 'You have ' + nombre + ' card' + (nombre > 1 ? 's' : '') + ' to review today.' : 'No cards due today. How about a 5-minute session?')
    : (nombre > 0 ? 'Tu as ' + nombre + ' carte' + (nombre > 1 ? 's' : '') + " à revoir aujourd'hui." : "Tu n'as pas de carte à revoir aujourd'hui. Et si tu faisais une session de 5 minutes ?")
  const icone = document.querySelector('link[rel="apple-touch-icon"]')?.href || new URL('icon-192x192.png', RAPPEL_BASE).href
  const options = { body: corps, icon: icone, badge: icone, tag: 'majormind-rappel', renotify: true }
  try {
    if (navigator.serviceWorker && navigator.serviceWorker.ready) {
      const registration = await navigator.serviceWorker.ready
      if (registration && registration.showNotification) {
        await registration.showNotification(titre, options)
        return true
      }
    }
    new Notification(titre, options)
    return true
  } catch {
    return false
  }
}

function programmeRappelRevision () {
  if (rappelMinuteur) {
    clearTimeout(rappelMinuteur)
    rappelMinuteur = null
  }
  if (typeof accesDebloque === 'function' && !accesDebloque()) return
  const reglages = store.get('rappel', { actif: false, heure: '18:00' })
  if (!reglages.actif || typeof Notification === 'undefined' || Notification.permission !== 'granted') return
  const [h, m] = String(reglages.heure || '18:00').split(':').map(Number)
  const maintenant = new Date()
  const prochain = new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate(), Number.isFinite(h) ? h : 18, Number.isFinite(m) ? m : 0, 0, 0)
  if (prochain <= maintenant) prochain.setDate(prochain.getDate() + 1)
  const delai = Math.max(1000, prochain.getTime() - maintenant.getTime())
  rappelMinuteur = setTimeout(async () => {
    const jour = progresJourKey()
    if (store.get('rappelDernier', '') !== jour) {
      if (await afficherNotificationRappel()) store.set('rappelDernier', jour)
    }
    programmeRappelRevision()
  }, Math.min(delai, 2147483647))
}

function initialiserRappelRevision () {
  if (typeof accesDebloque === 'function' && !accesDebloque()) return
  programmeRappelRevision()
  const reglages = store.get('rappel', { actif: false, heure: '18:00' })
  if (!reglages.actif || typeof Notification === 'undefined' || Notification.permission !== 'granted') return
  const [h, m] = String(reglages.heure || '18:00').split(':').map(Number)
  const maintenant = new Date()
  const cible = new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate(), Number.isFinite(h) ? h : 18, Number.isFinite(m) ? m : 0, 0, 0)
  const jour = progresJourKey()
  if (maintenant >= cible && store.get('rappelDernier', '') !== jour) {
    afficherNotificationRappel().then(ok => { if (ok) store.set('rappelDernier', jour) })
  }
}

// Traduction de l'interface (français par défaut, anglais au choix).
const LANG = store.get('lang', 'fr') === 'en' ? 'en' : 'fr'
const LEVEL_YEARS = { college: ['6e', '5e', '4e', '3e'], lycee: ['2nde', '1re', 'Terminale'] }
const ALL_YEARS = [...LEVEL_YEARS.college, ...LEVEL_YEARS.lycee]
const YEAR_LEVEL = Object.fromEntries(Object.entries(LEVEL_YEARS).flatMap(([level, years]) => years.map(year => [year, level])))
// Filtre affiché dans le menu déroulant : 'all', 'college', 'lycee' ou une année précise.
const FILTER = (() => {
  const saved = store.get('filter', null)
  if (saved === 'all' || saved === 'college' || saved === 'lycee' || ALL_YEARS.includes(saved)) return saved
  // Migration des anciens réglages séparés niveau + année.
  const level = store.get('level', null)
  const savedYear = store.get('year', '')
  if ((level === 'college' || level === 'lycee') && LEVEL_YEARS[level].includes(savedYear)) return savedYear
  if (ALL_YEARS.includes(savedYear)) return savedYear
  if (level === 'college' || level === 'lycee') return level
  return 'all'
})()

function setFilter (filter) {
  if (filter !== 'all' && filter !== 'college' && filter !== 'lycee' && !ALL_YEARS.includes(filter)) return
  store.set('filter', filter)
  location.reload()
}

// Indique si un contenu (niveau + année) correspond au filtre sélectionné.
function matchesFilter (level, year, defaultLevel = 'college') {
  if (FILTER === 'all') return true
  const itemLevel = level || defaultLevel
  if (FILTER === 'college' || FILTER === 'lycee') {
    return !itemLevel || itemLevel === FILTER || itemLevel === 'both'
  }
  return (!itemLevel || itemLevel === YEAR_LEVEL[FILTER] || itemLevel === 'both') && (!year || year === FILTER)
}
window.FILTER = FILTER
window.setFilter = setFilter
window.matchesFilter = matchesFilter

const EN = {
  // Accueil
  'Réviser': 'Review',
  // Accueil et aides
  'Bienvenue ! Choisis une activité pour commencer à réviser.': 'Welcome! Choose an activity to start revising.',
  "Cette version est réservée aux personnes qui ont un code d'accès.": 'This version is reserved for people who have an access code.',
  "Code d'accès": 'Access code',
  'Déverrouiller': 'Unlock',
  'Code incorrect. Vérifie et réessaie.': 'Wrong code. Check and try again.',
  // Défi du jour et statistiques
  'Défi du jour': 'Daily challenge',
  'Défi du jour - MajorMind Pro': 'Daily challenge - MajorMind Pro',
  'Défi du jour - MajorMind': 'Daily challenge - MajorMind',
  'Statistiques - MajorMind': 'Statistics - MajorMind',
  '8 questions mélangées à partir de tes cartes et de tes fiches. Un nouveau défi chaque jour !': '8 mixed questions from your cards and sheets. A new challenge every day!',
  '8 questions mélangées entre plusieurs matières. Un nouveau défi chaque jour !': '8 mixed questions across several subjects. A new challenge every day!',
  'Réponds à 8 questions mélangées pour garder ta série de jours et améliorer ton score.': 'Answer 8 mixed questions to keep your day streak and improve your score.',
  "Ton score et ta série de jours seront enregistrés à la fin du défi.": 'Your score and day streak will be saved at the end of the challenge.',
  'Défi terminé ✓': 'Challenge complete ✓',
  'Refaire le défi du jour': "Replay today's challenge",
  'Commencer le défi du jour': "Start today's challenge",
  '8 questions mélangées et une série de jours à faire grandir.': '8 mixed questions and a day streak to grow.',
  'Statistiques': 'Statistics',
  'Statistiques - MajorMind Pro': 'Statistics - MajorMind Pro',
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
  // Badges, encouragements et objectif
  'Badge débloqué :': 'Badge unlocked:',
  '10 cartes révisées': '10 cards reviewed',
  'Réviser 10 cartes au total.': 'Review 10 cards in total.',
  '50 cartes révisées': '50 cards reviewed',
  'Réviser 50 cartes au total.': 'Review 50 cards in total.',
  '100 cartes révisées': '100 cards reviewed',
  'Réviser 100 cartes au total.': 'Review 100 cards in total.',
  '250 cartes révisées': '250 cards reviewed',
  'Réviser 250 cartes au total.': 'Review 250 cards in total.',
  '500 cartes révisées': '500 cards reviewed',
  'Réviser 500 cartes au total.': 'Review 500 cards in total.',
  "3 jours d'affilée": '3-day streak',
  'Réviser 3 jours de suite.': 'Revise 3 days in a row.',
  "7 jours d'affilée": '7-day streak',
  'Réviser 7 jours de suite.': 'Revise 7 days in a row.',
  "14 jours d'affilée": '14-day streak',
  'Réviser 14 jours de suite.': 'Revise 14 days in a row.',
  "30 jours d'affilée": '30-day streak',
  'Réviser 30 jours de suite.': 'Revise 30 days in a row.',
  'Quiz parfait': 'Perfect quiz',
  "Répondre correctement à toutes les questions d'un quiz.": 'Answer every question of a quiz correctly.',
  '10 quiz terminés': '10 quizzes completed',
  'Terminer 10 quiz au total.': 'Complete 10 quizzes in total.',
  '50 quiz terminés': '50 quizzes completed',
  'Terminer 50 quiz au total.': 'Complete 50 quizzes in total.',
  '100 quiz terminés': '100 quizzes completed',
  'Terminer 100 quiz au total.': 'Complete 100 quizzes in total.',
  'Défi relevé': 'Challenge completed',
  'Terminer un défi du jour.': 'Complete a daily challenge.',
  '10 défis relevés': '10 challenges completed',
  'Terminer 10 défis du jour.': 'Complete 10 daily challenges.',
  '30 minutes de révision': 'study for 30 minutes',
  'Cumuler 30 minutes de révision.': 'Accumulate 30 minutes of studying.',
  '2 heures de révision': 'study for 2 hours',
  'Cumuler 2 heures de révision.': 'Accumulate 2 hours of studying.',
  '10 heures de révision': 'study for 10 hours',
  'Cumuler 10 heures de révision.': 'Accumulate 10 hours of studying.',
  '50 heures de révision': 'study for 50 hours',
  'Cumuler 50 heures de révision.': 'Accumulate 50 hours of studying.',
  'Parfait, sans faute ! Tu maîtrises ce chapitre. 🏆': 'Perfect, no mistakes! You have mastered this chapter. 🏆',
  'Excellent travail, continue comme ça ! 🌟': 'Excellent work, keep it up! 🌟',
  'Bon effort ! Revois tes erreurs et tu progresseras encore. 💪': 'Good effort! Review your mistakes and you will improve even more. 💪',
  "Ne lâche rien : chaque essai t'aide à mieux retenir. 🌱": "Don't give up: every try helps you remember better. 🌱",
  'Bravo pour cette séance de révision ! Chaque carte revue renforce ta mémoire. 💪': 'Well done for this revision session! Every reviewed card strengthens your memory. 💪',
  // Réglages d'affichage
  "Réglages d'affichage": 'Display settings',
  'Choisis la police et la taille du texte pour lire plus facilement.': 'Choose the font and text size to read more easily.',
  'Choisis la police et la taille du texte.': 'Choose the font and text size.',
  'Police': 'Font',
  'Police par défaut': 'Default font',
  'Serif': 'Serif',
  'Sans serif': 'Sans serif',
  'Lecture facilitée (dys)': 'Easy reading (dyslexia-friendly)',
  'Taille du texte': 'Text size',
  'Aperçu :': 'Preview:',
  'Voici un exemple de texte pour voir le rendu de ta lecture.': 'Here is a sample text to see how your reading looks.',
  'Réinitialiser': 'Reset',
  // Session 5 minutes
  'Session 5 minutes': '5-minute session',
  'Une révision courte et guidée avec cartes et mini-quiz.': 'A short guided revision session with cards and a mini-quiz.',
  'Une petite session guidée de 5 minutes avec des cartes et un mini-quiz.': 'A short guided 5-minute session with cards and a mini-quiz.',
  'Commencer la session': 'Start the session',
  'Temps restant': 'Time left',
  'Carte': 'Card',
  'Mini-quiz': 'Mini-quiz',
  'Suivant': 'Next',
  'Arrêter la session': 'Stop session',
  'Session terminée !': 'Session complete!',
  'Cartes vues :': 'Cards seen:',
  'Mini-quiz réussis :': 'Mini-quiz correct:',
  'Relancer une session': 'Start another session',
  "Retour à l'accueil": 'Back to home',
  'Ajoute des cartes ou des fiches pour lancer une session de 5 minutes.': 'Add some cards or sheets to start a 5-minute session.',
  'Paramètres de la session': 'Session settings',
  'Cartes + quiz': 'Cards + quiz',
  'Choisis les matières de la session :': 'Choose the subjects for the session:',
  'Sous-decks de cartes précis': 'Precise card subdecks',
  'Fiches précises': 'Precise sheets',
  'Choisis au moins un sous-deck.': 'Choose at least one subdeck.',
  'Choisis au moins une fiche.': 'Choose at least one sheet.',
  'Aucun sous-deck disponible.': 'No subdeck available.',
  'Aucune fiche disponible.': 'No sheet available.',
  'Aucune carte ou fiche ne correspond à ces choix.': 'No card or sheet matches these choices.',
  // Rappels de révision
  'Rappel de révision': 'Revision reminder',
  'Reçois une notification pour penser à réviser tes cartes.': 'Get a notification to remember to review your cards.',
  'Activer le rappel quotidien': 'Enable daily reminder',
  'Heure du rappel': 'Reminder time',
  'Tester la notification': 'Test notification',
  'Rappel activé à ': 'Reminder enabled at ',
  'Rappel désactivé.': 'Reminder disabled.',
  'Les notifications ne sont pas disponibles sur cet appareil.': 'Notifications are not available on this device.',
  'Autorise les notifications dans ton navigateur pour activer le rappel.': 'Allow notifications in your browser to enable the reminder.',
  'Notification de test envoyée.': 'Test notification sent.',
  "Impossible d'envoyer la notification.": 'Could not send the notification.',
  "Le rappel fonctionne quand l'application est ouverte ou installée (selon les autorisations du navigateur).": 'The reminder works when the app is open or installed (depending on browser permissions).',

  'Tout afficher / choisir': 'Show / choose all',
  'Choisis précisément les sous-decks de cartes à réviser.': 'Choose precisely which card subdecks to revise.',
  'Choisis précisément les fiches de révision à inclure dans le quiz.': 'Choose precisely which revision sheets to include in the quiz.',
  'Choisis précisément les fiches de révision à inclure dans la session.': 'Choose precisely which revision sheets to include in the session.',



  'Session 5 minutes - MajorMind': '5-minute session - MajorMind',
  'Session 5 minutes - MajorMind Pro': '5-minute session - MajorMind Pro',
  "Réglages d'affichage - MajorMind": 'Display settings - MajorMind',
  "Réglages d'affichage - MajorMind Pro": 'Display settings - MajorMind Pro',


  'Niveau ou année': 'Level or year',
  'Mémorise tes leçons avec des cartes recto-verso.': 'Memorise your lessons with front-and-back cards.',
  'Relis des résumés clairs, rangés par matière.': 'Read clear summaries, sorted by subject.',
  'Chronomètre ton travail ou utilise le minuteur Pomodoro.': 'Time your work or use the Pomodoro timer.',
  'Teste ce que tu as retenu avec des questions.': 'Test what you remember with questions.',
  "Organise tes révisions jusqu'au jour de l'examen.": 'Organise your revision up to exam day.',
  "Les flashcards sont des cartes avec une question au recto et la réponse au verso. Réponds dans ta tête, puis vérifie la réponse !": 'Flashcards are cards with a question on the front and the answer on the back. Answer in your head, then check the answer!',
  'Créer un nouveau deck': 'Create a new deck',
  "Un deck est un paquet de cartes sur un même thème. Tu peux en créer autant que tu veux.": 'A deck is a pack of cards on the same topic. You can create as many as you like.',
  'Nom du deck': 'Deck name',
  'Nom du sous-deck': 'Subdeck name',
  'Rechercher et filtrer': 'Search and filter',
  'Les paquets de cartes que tu as créés.': 'The packs of cards you created.',
  'Des paquets tout prêts pour réviser ton programme.': 'Ready-made packs to revise your school programme.',
  'Comment réviser une carte ?': 'How do I review a card?',
  'Range tes cartes en petits paquets, par chapitre par exemple.': 'Group your cards into small packs, for example by chapter.',
  'Recto (la question)': 'Front (question)',
  'Verso (la réponse)': 'Back (answer)',
  'Toutes les cartes de ce deck': 'All cards in this deck',
  "Aucune carte pour l'instant.": 'No cards yet.',
  "Tout est révisé pour aujourd'hui 🎉": 'All done for today 🎉',
  'Reviens demain pour continuer à réviser.': 'Come back tomorrow to keep revising.',
  'Question': 'Question',
  'Réponse': 'Answer',
  'Choisis le sens de la question :': 'Choose the direction of the question:',
  'Les fiches de révision sont de petites leçons bien rangées. Lis-les pour comprendre, puis cache-les pour réciter !': 'Revision sheets are like tidy little lessons. Read them to understand, then cover them to recite!',
  'Rechercher une fiche': 'Search sheets',
  'Créer une fiche': 'Create a sheet',
  'Les fiches que tu as écrites.': 'The sheets you wrote.',
  'Des fiches prêtes à lire pour réviser ton programme.': 'Ready-to-read sheets to revise your school programme.',
  'Titre de la fiche': 'Sheet title',
  'Contenu de la fiche': 'Sheet content',
  'Écris ici ton résumé, tes définitions, tes exemples...': 'Write your summary, definitions, examples here...',
  "Aucune fiche pour l'instant. Clique sur « Créer une fiche » pour commencer.": 'No sheets yet. Tap “Create a sheet” to start.',
  'Teste ce que tu as retenu ! Réponds aux questions et essaie de battre ton score.': 'Test what you remember! Answer the questions and try to beat your score.',
  'Ce que tu veux réviser': 'What you want to revise',
  'Questions posées à partir de tes flashcards.': 'Questions based on your flashcards.',
  'Questions posées à partir de tes fiches.': 'Questions based on your sheets.',
  'Tu choisis la bonne réponse parmi plusieurs propositions.': 'You pick the right answer from several choices.',
  'Tu écris la réponse toi-même.': 'You type the answer yourself.',
  "Choisis la date de ton examen et les matières à réviser. L'application répartit les matières sur chaque jour jusqu'à l'examen.": 'Choose your exam date and the subjects to revise. The app spreads the subjects across each day until the exam.',
  'Ton planning': 'Your schedule',
  "Jusqu'au": 'Until',
  "Concentre-toi pendant la durée choisie, puis fais une pause. Le minuteur Pomodoro alterne 25 minutes de travail et 5 minutes de pause.": 'Focus for the chosen time, then take a break. The Pomodoro timer alternates 25 minutes of work and 5 minutes of break.',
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
  'Quiz - MajorMind': 'Quiz - MajorMind',
  'Quiz - MajorMind Pro': 'Quiz - MajorMind Pro',
  'Source': 'Source',
  'Fiches': 'Sheets',
  'Mode': 'Mode',
  'QCM': 'Multiple choice',
  'Saisie libre': 'Free typing',
  'Nombre de questions': 'Number of questions',
  'Toutes': 'All',
  'Tout': 'All',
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
  'Mode examen': 'Exam mode',
  'Examen': 'Exam',
  'Correction immédiate après chaque question.': 'Immediate feedback after each question.',
  'Questions chronométrées, sans correction immédiate, avec un bilan détaillé à la fin.': 'Timed questions, no immediate feedback, with a detailed report at the end.',
  "Durée de l'examen": 'Exam duration',
  "Terminer l'examen": 'Finish exam',
  'Examen terminé ✓': 'Exam complete ✓',
  'Bilan détaillé': 'Detailed report',
  'Ta réponse :': 'Your answer:',
  'Bonne réponse :': 'Correct answer:',
  'Sans réponse': 'No answer',
  'Explication': 'Explanation',
  'Réponse complète :': 'Full answer:',
  'Contenu de la fiche :': 'Sheet content:',
  'Explication (optionnelle)': 'Explanation (optional)',
  'Affichée après la réponse dans les quiz et le défi du jour.': 'Shown after answering in quizzes and the daily challenge.',
  // Statistiques par matière
  'Par matière': 'By subject',
  'Temps passé, taux de réussite et cartes maîtrisées par chapitre.': 'Time spent, success rate and mastered cards by chapter.',
  'Temps passé': 'Time spent',
  'Taux de réussite': 'Success rate',
  'Cartes maîtrisées': 'Mastered cards',
  'Chapitres': 'Chapters',
  'Aucune réponse': 'No answer',
  'Aucune carte pour cette matière.': 'No cards for this subject.',
  "Aucune statistique par matière pour l'instant. Révise des cartes ou réponds à un quiz pour voir apparaître tes statistiques.": 'No subject statistics yet. Review cards or answer a quiz to see your statistics.',
  'Temps par matière :': 'Time by subject:',
  'temps passé sur les flashcards, le quiz et le défi du jour.': 'time spent on flashcards, quiz and the daily challenge.',
  'Taux de réussite :': 'Success rate:',
  'bonnes réponses aux quiz et au défi du jour.': 'correct answers in quizzes and the daily challenge.',
  'Retour aux réglages': 'Back to settings',
  'Aucune fiche disponible pour le quiz.': 'No sheets available for the quiz.',
  'Aucune carte disponible pour le quiz.': 'No cards available for the quiz.',
  "Aucune carte avec une réponse assez courte pour la saisie libre. Essaie le mode QCM.": 'No card with a short enough answer for free typing. Try multiple choice mode.',
  'Planificateur de révision': 'Revision planner',
  'Planificateur de révision - MajorMind': 'Revision planner - MajorMind',
  'Planificateur de révision - MajorMind Pro': 'Revision planner - MajorMind Pro',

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
  "Choisis la date de ton examen, les matières et le temps de travail par jour. L'application construit un programme détaillé jusqu'à l'examen.": 'Choose your exam date, subjects and daily study time. The app builds a detailed schedule up to the exam.',
  'Contenu du programme': 'Program content',
  'Coche les activités à inclure dans chaque journée de révision.': 'Tick the activities to include in each revision day.',
  'Relire le cours (session Pomodoro 25/5)': 'Reread the lesson (Pomodoro 25/5 session)',
  '≈ 25 min de travail + 5 min de pause': '≈ 25 min of work + 5 min break',
  'Réviser les flashcards': 'Review flashcards',
  '≈ 15 min de rappel actif': '≈ 15 min of active recall',
  'Relire les fiches de révision': 'Reread revision sheets',
  '≈ 15 min de relecture': '≈ 15 min of reading',
  'Faire un quiz en mode examen': 'Take an exam-mode quiz',
  '≈ 20 min de test chronométré': '≈ 20 min timed test',
  'Temps de travail par jour': 'Daily study time',
  'Temps de travail quotidien (minutes)': 'Daily study time (minutes)',
  "Le temps indiqué correspond au travail effectif ; les pauses Pomodoro (5 min) s'ajoutent.": 'The time shown is effective work time; Pomodoro breaks (5 min) are extra.',
  'Charge recommandée': 'Recommended workload',
  'Utiliser la recommandation': 'Use recommendation',
  'Choisis au moins une activité.': 'Choose at least one activity.',
  "Aucun planning pour l'instant. Choisis une date, des matières et des activités puis génère ton planning.": "No schedule yet. Choose an exam date, subjects and activities, then generate your schedule.",
  "Aujourd'hui": 'Today',
  'Demain': 'Tomorrow',
  'Fiches de révision': 'Revision sheets',
  'Compte à rebours': 'Countdown',
  'Installer sur mobile': 'Install on mobile',
  'Aide pour installer sur mobile': 'Help installing on mobile',
  "Installer l'application": 'Install the app',
  "Android : ouvrir cette page dans Chrome, puis menu ⋮ → « Installer l'application ».": 'Android: open this page in Chrome, then menu ⋮ → “Install app”.',
  "iPhone : ouvrir cette page dans Safari, puis Partager → « Sur l'écran d'accueil ».": 'iPhone: open this page in Safari, then Share → “Add to Home Screen”.',
  'Faire un don': 'Donate',
  'Faire un don à MajorMind': 'Donate to MajorMind',
  'Faire un don à MajorMind Pro': 'Donate to MajorMind Pro',
  'Laisser un feedback sur MajorMind': 'Give feedback on MajorMind',
  'Laisser un feedback sur MajorMind Pro': 'Give feedback on MajorMind Pro',
  'Ouvrir le compte à rebours': 'Open countdown',

  // Titres des pages
  'Fiches de révision - MajorMind': 'Revision sheets - MajorMind',
  'Fiches de révision - MajorMind Pro': 'Revision sheets - MajorMind Pro',
  'Compte à rebours - MajorMind': 'Countdown - MajorMind',
  'Compte à rebours - MajorMind Pro': 'Countdown - MajorMind Pro',
  'Faire un don - MajorMind': 'Donate - MajorMind',
  'Faire un don - MajorMind Pro': 'Donate - MajorMind Pro',
  'Laisser un feedback - MajorMind': 'Leave feedback - MajorMind',
  'Laisser un feedback - MajorMind Pro': 'Leave feedback - MajorMind Pro',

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
  'Matières scolaires': 'School subjects',
  'Des paquets tout prêts pour réviser ton programme scolaire.': 'Ready-made packs to revise your school programme.',
  'Culture générale': 'General knowledge',
  'Des paquets pour enrichir ta culture générale.': 'Packs to broaden your general knowledge.',
  "Aucun deck créé pour l'instant.": 'No custom decks yet.',
  'Nom': 'Name',
  'Créer le deck': 'Create deck',
  'Renommer': 'Rename',
  'Nouveau nom du deck': 'New deck name',
  'Nouveau nom du sous-deck': 'New subdeck name',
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
  'Mélanger': 'Shuffle',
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
  'MajorMind est gratuit, sans publicité et sans compte à créer. Si tu veux soutenir le projet, tu peux faire un don du montant de ton choix et nous laisser un message.': "MajorMind is free, ad-free and requires no account. If you'd like to support the project, you can donate any amount and leave us a message.",
  'MajorMind Pro est sans publicité et sans compte à créer. Si tu veux soutenir le projet, tu peux faire un don du montant de ton choix et nous laisser un message.': "MajorMind Pro is ad-free and requires no account. If you'd like to support the project, you can donate any amount and leave us a message.",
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
  "Une idée d'amélioration, un bug à signaler, un avis ? Envoie-nous ton feedback : il sert directement à améliorer MajorMind.": "An idea for improvement, a bug to report, an opinion? Send us your feedback: it directly helps improve MajorMind.",
  "Une idée d'amélioration, un bug à signaler, un avis ? Envoie-nous ton feedback : il sert directement à améliorer MajorMind Pro.": "An idea for improvement, a bug to report, an opinion? Send us your feedback: it directly helps improve MajorMind Pro.",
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
  'pour aider MajorMind à rester gratuit et sans publicité.': 'to help keep MajorMind free and ad-free.',
  'pour aider MajorMind Pro à rester sans publicité.': 'to help keep MajorMind Pro ad-free.'
}

function t (fr) {
  return LANG === 'en' && EN[fr] ? EN[fr] : fr
}


// Matières scolaires communes (fiches, decks, planificateur).
var STUDY_SUBJECTS = [
  'Français', 'Mathématiques', 'Histoire-Géographie', 'EMC', 'Philosophie', 'Anglais',
  'Espagnol', 'Allemand', 'Italien', 'Latin', 'Grec ancien', 'SVT', 'Physique-Chimie',
  "Sciences de l'ingénieur", 'Enseignement scientifique', 'SNT', 'NSI / Informatique',
  'Technologie', 'SES', 'Économie', 'Droit', 'Arts plastiques', 'Éducation musicale', 'EPS', 'Culture générale', 'Autre'
]
var SUBJECTS_EN = {
  'Français': 'French', 'Mathématiques': 'Mathematics', 'Histoire-Géographie': 'History-Geography',
  'EMC': 'Civic education', 'Philosophie': 'Philosophy', 'Anglais': 'English', 'Espagnol': 'Spanish',
  'Allemand': 'German', 'Italien': 'Italian', 'Latin': 'Latin', 'Grec ancien': 'Ancient Greek',
  'SVT': 'Biology-Geology', 'Physique-Chimie': 'Physics-Chemistry',
  "Sciences de l'ingénieur": 'Engineering science', 'Enseignement scientifique': 'Scientific education',
  'SNT': 'Digital sciences', 'NSI / Informatique': 'Computer science', 'Technologie': 'Technology',
  'SES': 'Economics-Sociology', 'Économie': 'Economics', 'Droit': 'Law', 'Arts plastiques': 'Visual arts',
  'Éducation musicale': 'Music', 'EPS': 'PE', 'Culture générale': 'General knowledge', 'Autre': 'Other'
}
function subjectLabel (subject) {
  return LANG === 'en' ? (SUBJECTS_EN[subject] || subject) : subject
}

function setLang (lang) {
  store.set('lang', lang === 'en' ? 'en' : 'fr')
  location.reload()
}

function niveauDepuisFiltre () {
  if (FILTER === 'lycee') return 'lycee'
  if (FILTER === 'college') return 'college'
  return YEAR_LEVEL[FILTER] || 'college'
}

function anneeDepuisFiltre () {
  if (FILTER === 'college') return LEVEL_YEARS.college[0]
  if (FILTER === 'lycee') return LEVEL_YEARS.lycee[0]
  return YEAR_LEVEL[FILTER] ? FILTER : LEVEL_YEARS[niveauDepuisFiltre()][0]
}

// Affiche les deux boutons Collège / Lycée (interface de la version gratuite).
function renderLevelSwitches () {
  document.querySelectorAll('[data-level-switch]').forEach((container) => {
    container.innerHTML = ''
    const niveau = niveauDepuisFiltre()
    ;[['college', 'Collège'], ['lycee', 'Lycée']].forEach(([value, label]) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = t(label)
      if (value === niveau) button.className = 'on'
      button.onclick = () => setFilter(LEVEL_YEARS[value][0])
      container.appendChild(button)
    })
  })
}

// Affiche le menu déroulant Niveau / année : Tout, Collège, Lycée puis toutes les années.
function renderYearSwitches () {
  document.querySelectorAll('[data-year-switch]').forEach((container) => {
    container.innerHTML = ''
    const label = document.createElement('label')
    label.className = 'year-switch-label'
    const span = document.createElement('span')
    span.className = 'dim text-sm'
    span.textContent = t('Niveau ou année')
    const select = document.createElement('select')
    select.setAttribute('aria-label', t('Niveau ou année'))
    ;[['all', t('Tout')], ['college', t('Collège')], ['lycee', t('Lycée')], ...ALL_YEARS.map((year) => [year, year])].forEach(([value, text]) => {
      const option = document.createElement('option')
      option.value = value
      option.textContent = text
      if (value === FILTER) option.selected = true
      select.appendChild(option)
    })
    select.onchange = () => setFilter(select.value)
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

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { afficherObjectifQuotidien(); verifierBadges(true) })
else { afficherObjectifQuotidien(); verifierBadges(true) }

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialiserRappelRevision)
else initialiserRappelRevision()

// Pages using Alpine get $store.profile, saved on every change.
document.addEventListener('alpine:init', () => {
  Alpine.store('profile', { name: '', sex: '', ...store.get('profile', {}) })
  Alpine.effect(() => store.set('profile', Alpine.store('profile')))
})
