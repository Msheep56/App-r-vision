// Session courte : cartes et mini-quiz en alternance, avec durée, contenu et matières configurables.
const SESSION_DUREE = 300

function sessionCartes () {
  const cartes = []
  const ajouter = (front, back, subject, deckIds = [], paquetKey = '', paquetLabel = '') => {
    const question = quizPlain(front)
    const answer = quizPlain(back)
    if (question && answer && answer !== '[image]') cartes.push({ question, answer, subject: subject || 'Sans matière', deckIds, paquetKey, paquetLabel })
  }
  const data = store.get('flashcards', { decks: [], cards: [] })
  const decks = data.decks || []
  const parId = new Map(decks.map(deck => [deck.id, deck]))
  const sujetDuDeck = (deck) => {
    let courant = deck
    while (courant && courant.parentId && parId.has(courant.parentId)) courant = parId.get(courant.parentId) || courant
    return (courant && (courant.subject || courant.name)) || 'Sans matière'
  }
  const idsDeckUtilisateur = (deck) => {
    const ids = []
    const visites = new Set()
    let courant = deck
    while (courant && !visites.has(courant.id)) {
      visites.add(courant.id)
      ids.push(courant.id)
      courant = courant.parentId ? parId.get(courant.parentId) : null
    }
    return ids
  }
  const paquetDuDeck = (deck) => {
    if (!deck) return { key: 'sans-deck', label: t('Sans matière') }
    const chaine = []
    const visites = new Set()
    let courant = deck
    while (courant && !visites.has(courant.id)) {
      visites.add(courant.id)
      chaine.unshift(courant)
      courant = courant.parentId ? parId.get(courant.parentId) : null
    }
    const noms = chaine.map(d => d.name).filter(Boolean)
    return { key: noms.join('||') || 'sans-deck', label: noms.join(' / ') || t('Sans matière') }
  }
  for (const card of data.cards || []) {
    if (typeof matchesFilter === 'function' && !matchesFilter(card.level, card.year, null)) continue
    const deck = parId.get(card.deckId)
    const paquet = paquetDuDeck(deck)
    ajouter(card.front, card.back, deck ? sujetDuDeck(deck) : (card.subject || 'Sans matière'), deck ? idsDeckUtilisateur(deck) : [], paquet.key, paquet.label)
  }
  if (typeof PRELOADED_DECKS !== 'undefined' && !data.presets) {
    for (const deck of PRELOADED_DECKS) {
      const sujet = deck.subject || deck.name || 'Sans matière'
      const racine = deck.name || ''
      const ajouterDeck = (cards, cle, label) => (cards || []).forEach(([front, back, level, year]) => {
        if (typeof matchesFilter === 'function' && !matchesFilter(level, year, null)) return
        ajouter(front, back, sujet, [], cle, label)
      })
      if (deck.cards) ajouterDeck(deck.cards, racine, racine)
      ;(deck.subdecks || []).forEach(sub => {
        ajouterDeck(sub.cards, racine + '||' + (sub.name || ''), racine + ' / ' + (sub.name || ''))
      })
    }
  }
  return cartes
}

function sessionFiches () {
  const items = []
  const ajouter = (sheet, estPreset) => {
    const contenu = quizPlain(sheet.content)
    const titre = String(sheet.title || '').trim()
    if (!contenu || !titre) return
    items.push({
      subject: sheet.subject || 'Sans matière',
      deckIds: [],
      ficheKey: cleFicheRevision(sheet, estPreset),
      title: titre,
      question: contenu.length > 160 ? contenu.slice(0, 160) + '…' : contenu,
      answer: titre
    })
  }
  const data = store.get('fiches', { sheets: [] })
  for (const sheet of data.sheets || []) {
    if (sheet.preset && typeof matchesFilter === 'function' && !matchesFilter(sheet.level, sheet.year)) continue
    ajouter(sheet)
  }
  if (typeof PRELOADED_SHEETS !== 'undefined' && !data.sheetsVersion) {
    for (const sheet of PRELOADED_SHEETS) {
      if (typeof matchesFilter === 'function' && !matchesFilter(sheet.level, sheet.year)) continue
      ajouter(sheet, true)
    }
  }
  return items
}

function sessionMatieresDisponibles () {
  const options = new Map()
  const cartes = sessionCartes()
  for (const item of cartes) {
    if (!options.has(item.subject)) options.set(item.subject, item.subject === 'Sans matière' ? t('Sans matière') : subjectLabel(item.subject))
  }
  for (const item of sessionFiches()) {
    if (!options.has(item.subject)) options.set(item.subject, item.subject === 'Sans matière' ? t('Sans matière') : subjectLabel(item.subject))
  }
  const data = store.get('flashcards', { decks: [], cards: [] })
  const decks = data.decks || []
  const parId = new Map(decks.map(deck => [deck.id, deck]))
  const actifs = new Set()
  for (const item of cartes) for (const id of item.deckIds || []) actifs.add(id)
  const sujetDuDeck = (deck) => {
    let courant = deck
    while (courant && courant.parentId && parId.has(courant.parentId)) courant = parId.get(courant.parentId) || courant
    return (courant && (courant.subject || courant.name)) || 'Sans matière'
  }
  for (const deck of decks) {
    if (deck.preset || !actifs.has(deck.id)) continue
    if (deck.name === sujetDuDeck(deck)) continue
    const parent = deck.parentId ? parId.get(deck.parentId) : null
    const nom = parent && !parent.preset ? parent.name + ' / ' + deck.name : deck.name
    options.set('deck:' + deck.id, (LANG === 'en' ? 'Deck: ' : 'Deck : ') + nom)
  }
  return [...options.entries()]
    .map(([id, label]) => ({ id, label }))
    .sort((a, b) => {
      if (a.id === 'Sans matière') return 1
      if (b.id === 'Sans matière') return -1
      return a.label.localeCompare(b.label, 'fr')
    })
}

function sessionPaquetsDisponibles () {
  const vus = new Map()
  for (const item of sessionCartes()) {
    if (!vus.has(item.paquetKey)) vus.set(item.paquetKey, { id: item.paquetKey, label: item.paquetLabel, subject: item.subject })
  }
  return [...vus.values()].sort((a, b) => a.label.localeCompare(b.label, 'fr'))
}

function sessionFichesDisponibles () {
  const vues = new Set()
  const options = []
  for (const item of sessionFiches()) {
    if (vues.has(item.ficheKey)) continue
    vues.add(item.ficheKey)
    options.push({ id: item.ficheKey, label: item.title, subject: item.subject })
  }
  return options.sort((a, b) => a.label.localeCompare(b.label, 'fr'))
}

function grouperOptionsParMatiere (options) {
  const parMatiere = new Map()
  for (const option of options) {
    if (!parMatiere.has(option.subject)) parMatiere.set(option.subject, [])
    parMatiere.get(option.subject).push(option)
  }
  return [...parMatiere.entries()].map(([subject, options]) => ({
    cle: subject,
    label: subject === 'Sans matière' ? t('Sans matière') : subjectLabel(subject),
    options
  })).sort((a, b) => {
    if (a.cle === 'Sans matière') return 1
    if (b.cle === 'Sans matière') return -1
    return a.label.localeCompare(b.label, 'fr')
  })
}

function construireSessionItems (contenu = 'mixte', matieres = null, paquets = null, fichesSelection = null) {
  const filtrerMatieres = (items) => matieres ? items.filter(item => matieres.includes(item.subject) || (item.deckIds || []).some(id => matieres.includes('deck:' + id))) : items
  const filtrerPaquets = (items) => paquets ? items.filter(item => paquets.includes(item.paquetKey)) : items
  const filtrerFiches = (items) => fichesSelection ? items.filter(item => fichesSelection.includes(item.ficheKey)) : items
  const toutesCartes = filtrerPaquets(filtrerMatieres(quizShuffle(sessionCartes())))
  const toutesFiches = filtrerFiches(filtrerMatieres(quizShuffle(sessionFiches())))
  const cartes = toutesCartes.slice(0, 8)
  const fiches = toutesFiches.slice(0, 4)
  const reponses = [...new Set([...toutesCartes.map(c => c.answer), ...toutesFiches.map(f => f.answer)])]

  const faireOptions = (answer) => {
    const autres = reponses
      .filter(a => a !== answer)
      .map(a => ({ answer: a, score: quizSimilarity(answer, a) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(x => x.answer)
    return quizShuffle([answer, ...autres])
  }

  const cartesItems = cartes.map(c => ({ type: 'carte', question: c.question, answer: c.answer }))
  const quizItems = quizShuffle([
    ...cartes.map(c => ({ type: 'quiz', question: c.question, answer: c.answer, options: faireOptions(c.answer) })),
    ...fiches.map(f => ({ type: 'quiz', question: f.question, answer: f.answer, options: faireOptions(f.answer) }))
  ])

  if (contenu === 'cartes') return cartesItems
  if (contenu === 'quiz') return quizItems

  const items = []
  const max = Math.max(cartesItems.length, quizItems.length)
  for (let i = 0; i < max; i++) {
    if (i < cartesItems.length) items.push(cartesItems[i])
    if (i < quizItems.length) items.push(quizItems[i])
  }
  return items
}

function sessionCinqMinutes () {
  const reglages = store.get('session', {})
  const dureeEnregistree = Math.round(Number(reglages.dureeMinutes))
  const dureeMinutes = Number.isFinite(dureeEnregistree) && dureeEnregistree >= 1 && dureeEnregistree <= 60 ? dureeEnregistree : 5
  const contenu = ['mixte', 'cartes', 'quiz'].includes(reglages.contenu) ? reglages.contenu : 'mixte'
  const matieresDispos = sessionMatieresDisponibles()
  const idsMatieresDispos = matieresDispos.map(matiere => matiere.id)
  const matieresSelectionnees = Array.isArray(reglages.matieres)
    ? reglages.matieres.filter(matiere => idsMatieresDispos.includes(matiere))
    : null
  const paquetsDispos = sessionPaquetsDisponibles()
  const idsPaquetsDispos = paquetsDispos.map(paquet => paquet.id)
  const paquetsSelectionnes = Array.isArray(reglages.paquets)
    ? reglages.paquets.filter(paquet => idsPaquetsDispos.includes(paquet))
    : null
  const fichesDispos = sessionFichesDisponibles()
  const idsFichesDispos = fichesDispos.map(fiche => fiche.id)
  const fichesSelectionnees = Array.isArray(reglages.fiches)
    ? reglages.fiches.filter(fiche => idsFichesDispos.includes(fiche))
    : null
  return {
    dureeMinutes,
    contenu,
    matieresDispos,
    matieresSelectionnees,
    paquetsDispos,
    paquetsSelectionnes,
    fichesDispos,
    fichesSelectionnees,
    restant: dureeMinutes * 60,
    statut: 'intro', // intro | en_cours | termine
    items: [],
    index: 0,
    repondu: false,
    choix: '',
    correct: false,
    cartesVues: 0,
    quizTotal: 0,
    quizReussis: 0,
    message: '',
    intervalId: null,
    finAt: 0,

    get duree () { return this.dureeMinutes * 60 },
    get courant () { return this.items[this.index] || null },
    get tempsTexte () {
      const s = Math.max(0, this.restant)
      return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0')
    },
    get progression () { return Math.min(100, Math.max(0, (1 - this.restant / this.duree) * 100)) },
    get encouragement () { return encouragementSession(this.cartesVues, this.quizReussis, this.quizTotal) },
    get groupesPaquets () { return grouperOptionsParMatiere(this.paquetsDispos) },
    get groupesFiches () { return grouperOptionsParMatiere(this.fichesDispos) },

    init () {
      window.addEventListener('pagehide', () => this.arreter())
    },

    enregistrerParametres () {
      const donnees = { dureeMinutes: this.dureeMinutes, contenu: this.contenu }
      if (this.matieresSelectionnees) donnees.matieres = this.matieresSelectionnees
      if (this.paquetsSelectionnes) donnees.paquets = this.paquetsSelectionnes
      if (this.fichesSelectionnees) donnees.fiches = this.fichesSelectionnees
      store.set('session', donnees)
    },

    reglerDuree (valeur) {
      const n = Math.round(Number(valeur))
      this.dureeMinutes = Math.min(60, Math.max(1, Number.isFinite(n) ? n : 5))
      this.enregistrerParametres()
      if (this.statut !== 'en_cours') this.restant = this.duree
    },

    choisirContenu (valeur) {
      if (!['mixte', 'cartes', 'quiz'].includes(valeur)) return
      this.contenu = valeur
      this.enregistrerParametres()
    },

    estMatiereChoisie (subject) {
      return !this.matieresSelectionnees || this.matieresSelectionnees.includes(subject)
    },

    choisirMatiere (subject, coche) {
      const dispos = this.matieresDispos.map(matiere => matiere.id)
      const selection = this.matieresSelectionnees ? [...this.matieresSelectionnees] : [...dispos]
      const nouvelles = coche ? [...new Set([...selection, subject])] : selection.filter(matiere => matiere !== subject)
      this.matieresSelectionnees = nouvelles.length === dispos.length && dispos.every(m => nouvelles.includes(m)) ? null : nouvelles
      this.enregistrerParametres()
    },

    toutSelectionnerMatieres () {
      this.matieresSelectionnees = null
      this.enregistrerParametres()
    },

    aucuneMatiere () {
      this.matieresSelectionnees = []
      this.enregistrerParametres()
    },

    estPaquetChoisi (id) {
      return !this.paquetsSelectionnes || this.paquetsSelectionnes.includes(id)
    },

    choisirPaquet (id, coche) {
      const dispos = this.paquetsDispos.map(paquet => paquet.id)
      const selection = this.paquetsSelectionnes ? [...this.paquetsSelectionnes] : [...dispos]
      const nouvelles = coche ? [...new Set([...selection, id])] : selection.filter(x => x !== id)
      this.paquetsSelectionnes = nouvelles.length === dispos.length && dispos.every(x => nouvelles.includes(x)) ? null : nouvelles
      this.enregistrerParametres()
    },

    toutSelectionnerPaquets () {
      this.paquetsSelectionnes = null
      this.enregistrerParametres()
    },

    aucunPaquet () {
      this.paquetsSelectionnes = []
      this.enregistrerParametres()
    },

    estFicheChoisie (id) {
      return !this.fichesSelectionnees || this.fichesSelectionnees.includes(id)
    },

    choisirFiche (id, coche) {
      const dispos = this.fichesDispos.map(fiche => fiche.id)
      const selection = this.fichesSelectionnees ? [...this.fichesSelectionnees] : [...dispos]
      const nouvelles = coche ? [...new Set([...selection, id])] : selection.filter(x => x !== id)
      this.fichesSelectionnees = nouvelles.length === dispos.length && dispos.every(x => nouvelles.includes(x)) ? null : nouvelles
      this.enregistrerParametres()
    },

    toutSelectionnerFiches () {
      this.fichesSelectionnees = null
      this.enregistrerParametres()
    },

    aucuneFiche () {
      this.fichesSelectionnees = []
      this.enregistrerParametres()
    },

    demarrer () {
      clearInterval(this.intervalId)
      if (this.matieresSelectionnees && !this.matieresSelectionnees.length) {
        this.message = t('Choisis au moins une matière.')
        this.statut = 'intro'
        return
      }
      this.items = construireSessionItems(this.contenu, this.matieresSelectionnees, this.paquetsSelectionnes, this.fichesSelectionnees)
      if (!this.items.length) {
        const cartesBloquees = this.contenu !== 'quiz' && this.paquetsSelectionnes && !this.paquetsSelectionnes.length
        const fichesBloquees = this.contenu !== 'cartes' && this.fichesSelectionnees && !this.fichesSelectionnees.length
        this.message = t(cartesBloquees || fichesBloquees ? 'Aucune carte ou fiche ne correspond à ces choix.' : 'Ajoute des cartes ou des fiches pour lancer une session de 5 minutes.')
        this.statut = 'intro'
        return
      }
      this.index = 0
      this.repondu = false
      this.choix = ''
      this.correct = false
      this.cartesVues = 0
      this.quizTotal = 0
      this.quizReussis = 0
      this.restant = this.duree
      this.finAt = Date.now() + this.duree * 1000
      this.message = ''
      this.statut = 'en_cours'
      this.intervalId = setInterval(() => this.tick(), 500)
    },

    tick () {
      const reste = Math.max(0, Math.ceil((this.finAt - Date.now()) / 1000))
      this.restant = reste
      if (reste <= 0) this.terminer()
    },

    terminer () {
      clearInterval(this.intervalId)
      this.intervalId = null
      this.restant = 0
      this.statut = 'termine'
    },

    arreter () {
      if (this.statut !== 'en_cours') return
      this.terminer()
    },

    reveler () {
      if (this.repondu || !this.courant || this.courant.type !== 'carte') return
      this.repondu = true
      this.cartesVues++
      enregistrerActivite('cartes', 1)
    },

    repondre (option) {
      if (this.repondu || !this.courant || this.courant.type !== 'quiz') return
      this.choix = option
      this.correct = option === this.courant.answer
      this.repondu = true
      this.quizTotal++
      if (this.correct) this.quizReussis++
      enregistrerActivite('quiz', 1)
    },

    suivant () {
      if (this.statut !== 'en_cours') return
      if (this.index + 1 < this.items.length) {
        this.index++
        this.repondu = false
        this.choix = ''
        this.correct = false
        return
      }
      this.items = construireSessionItems(this.contenu, this.matieresSelectionnees, this.paquetsSelectionnes, this.fichesSelectionnees)
      this.index = 0
      this.repondu = false
      this.choix = ''
      this.correct = false
      if (!this.items.length) this.terminer()
    }
  }
}
