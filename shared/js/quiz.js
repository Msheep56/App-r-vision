// Mode quiz : QCM ou saisie libre à partir des cartes et des fiches.
const QUIZ_PLAIN_CARD_MAX = 80


// Clé phonétique approximative pour le français (pour rapprocher les réponses qui se prononcent pareil).
function quizPhonetic (text) {
  let s = quizNormalize(text).replace(/[^a-z]/g, '')
  s = s
    .replace(/ph/g, 'f')
    .replace(/qu/g, 'k')
    .replace(/ch|sh/g, 's')
    .replace(/eau/g, 'o')
    .replace(/au/g, 'o')
    .replace(/ou/g, 'u')
    .replace(/oi/g, 'wa')
    .replace(/ai|ei/g, 'e')
    .replace(/ain|ein/g, 'in')
    .replace(/an|en/g, 'an')
    .replace(/gn/g, 'n')
    .replace(/ill/g, 'i')
    .replace(/c(?=[eiy])/g, 's')
    .replace(/c/g, 'k')
    .replace(/g(?=[eiy])/g, 'j')
    .replace(/(.)\1+/g, '$1')
    .replace(/[^a-z]/g, '')
  return s.replace(/[estxz]$/g, '')
}

function quizBigrams (text) {
  const set = new Set()
  for (let i = 0; i < text.length - 1; i++) set.add(text.slice(i, i + 2))
  if (!set.size && text) set.add(text)
  return set
}

function quizLetters (text) {
  return new Set(text.replace(/[^a-z]/g, '').split(''))
}

function quizJaccard (a, b) {
  if (!a.size && !b.size) return 0
  let common = 0
  for (const value of a) if (b.has(value)) common++
  return common / (a.size + b.size - common)
}

function quizSimilarity (a, b) {
  const na = quizNormalize(a).replace(/[^a-z0-9]/g, '')
  const nb = quizNormalize(b).replace(/[^a-z0-9]/g, '')
  if (!na || !nb) return 0
  if (na === nb) return 100
  const pa = quizPhonetic(a)
  const pb = quizPhonetic(b)
  let score = 0
  if (pa && pa === pb) score += 50
  else score += quizJaccard(quizBigrams(pa), quizBigrams(pb)) * 30
  score += quizJaccard(quizBigrams(na), quizBigrams(nb)) * 25
  score += quizJaccard(quizLetters(na), quizLetters(nb)) * 15
  let prefix = 0
  while (prefix < na.length && prefix < nb.length && na[prefix] === nb[prefix]) prefix++
  score += (prefix / Math.max(na.length, nb.length)) * 15
  score += (1 - Math.abs(na.length - nb.length) / Math.max(na.length, nb.length)) * 5
  return score
}

function quizShuffle (array) {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function quizPlain (text) {
  return String(text || '').replace(/!\[[^\]]*\]\((https?:\/\/[^\s)]+)\)/g, '[image]').replace(/\s+/g, ' ').trim()
}

function quizNormalize (text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function quiz () {
  const saved = store.get('quiz', {})
  return {
    source: saved.source === 'fiches' ? 'fiches' : 'cards',
    mode: saved.mode === 'typing' ? 'typing' : 'qcm',
    count: ['10', '20', 'all'].includes(saved.count) ? saved.count : '10',
    examMode: saved.examMode === true,
    examDuration: [5, 10, 15, 20, 30].includes(Number(saved.examDuration)) ? Number(saved.examDuration) : 10,
    subjectsCartes: Array.isArray(saved.subjectsCartes) ? saved.subjectsCartes : null,
    subjectsFiches: Array.isArray(saved.subjectsFiches) ? saved.subjectsFiches : null,
    paquetsCartes: Array.isArray(saved.paquetsCartes) ? saved.paquetsCartes : null,
    fichesSelectionnees: Array.isArray(saved.fichesSelectionnees) ? saved.fichesSelectionnees : null,
    status: 'setup', // setup | play | result
    questions: [],
    index: 0,
    score: 0,
    answered: false,
    selected: '',
    typed: '',
    lastCorrect: false,
    mistakes: [],
    error: '',
    questionStartedAt: 0,
    examTempsRestant: 0,
    examDurees: [],
    examReponses: [],
    examBilan: [],
    examFin: 0,
    chronoId: null,

    get matieresSelectionnees () {
      return this.source === 'fiches' ? this.subjectsFiches : this.subjectsCartes
    },

    set matieresSelectionnees (valeur) {
      if (this.source === 'fiches') this.subjectsFiches = valeur
      else this.subjectsCartes = valeur
    },

    get matieresDisponibles () {
      const items = this.source === 'fiches' ? this.allSheetItems : this.allCardItems
      const options = new Map()
      for (const item of items) {
        if (!options.has(item.subject)) {
          options.set(item.subject, item.subject === 'Sans matière' ? t('Sans matière') : subjectLabel(item.subject))
        }
      }
      if (this.source === 'cards') {
        const data = store.get('flashcards', { decks: [], cards: [] })
        const decks = data.decks || []
        const parId = new Map(decks.map(deck => [deck.id, deck]))
        const actifs = new Set()
        for (const item of items) for (const id of item.deckIds || []) actifs.add(id)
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
      }
      return [...options.entries()]
        .map(([id, label]) => ({ id, label }))
        .sort((a, b) => {
          if (a.id === 'Sans matière') return 1
          if (b.id === 'Sans matière') return -1
          return a.label.localeCompare(b.label, 'fr')
        })
    },

    estMatiereChoisie (subject) {
      const selection = this.matieresSelectionnees
      return !selection || selection.includes(subject)
    },

    choisirMatiere (subject, coche) {
      const dispos = this.matieresDisponibles.map(matiere => matiere.id)
      const selection = this.matieresSelectionnees ? [...this.matieresSelectionnees] : [...dispos]
      const nouvelles = coche ? [...new Set([...selection, subject])] : selection.filter(s => s !== subject)
      this.matieresSelectionnees = nouvelles.length === dispos.length && dispos.every(s => nouvelles.includes(s)) ? null : nouvelles
      this.error = ''
      this.save()
    },

    toutSelectionnerMatieres () {
      this.matieresSelectionnees = null
      this.error = ''
      this.save()
    },

    aucuneMatiere () {
      this.matieresSelectionnees = []
      this.error = ''
      this.save()
    },

    get paquetsDisponibles () {
      const vus = new Map()
      for (const item of this.allCardItems) {
        if (!vus.has(item.paquetKey)) vus.set(item.paquetKey, { id: item.paquetKey, label: item.paquetLabel, subject: item.subject })
      }
      return [...vus.values()].sort((a, b) => a.label.localeCompare(b.label, 'fr'))
    },

    get paquetsGroupes () {
      const parMatiere = new Map()
      for (const paquet of this.paquetsDisponibles) {
        if (!parMatiere.has(paquet.subject)) parMatiere.set(paquet.subject, [])
        parMatiere.get(paquet.subject).push(paquet)
      }
      return [...parMatiere.entries()].map(([subject, paquets]) => ({
        cle: subject,
        label: subject === 'Sans matière' ? t('Sans matière') : subjectLabel(subject),
        paquets
      })).sort((a, b) => {
        if (a.cle === 'Sans matière') return 1
        if (b.cle === 'Sans matière') return -1
        return a.label.localeCompare(b.label, 'fr')
      })
    },

    estPaquetChoisi (id) {
      return !this.paquetsCartes || this.paquetsCartes.includes(id)
    },

    choisirPaquet (id, coche) {
      const dispos = this.paquetsDisponibles.map(paquet => paquet.id)
      const selection = this.paquetsCartes ? [...this.paquetsCartes] : [...dispos]
      const nouvelles = coche ? [...new Set([...selection, id])] : selection.filter(x => x !== id)
      this.paquetsCartes = nouvelles.length === dispos.length && dispos.every(x => nouvelles.includes(x)) ? null : nouvelles
      this.error = ''
      this.save()
    },

    toutSelectionnerPaquets () {
      this.paquetsCartes = null
      this.error = ''
      this.save()
    },

    aucunPaquet () {
      this.paquetsCartes = []
      this.error = ''
      this.save()
    },

    get fichesDisponibles () {
      const vues = new Set()
      const options = []
      for (const item of this.allSheetItems) {
        if (vues.has(item.ficheKey)) continue
        vues.add(item.ficheKey)
        options.push({ id: item.ficheKey, label: item.title || item.answer, subject: item.subject })
      }
      return options.sort((a, b) => a.label.localeCompare(b.label, 'fr'))
    },

    get fichesGroupes () {
      const parMatiere = new Map()
      for (const fiche of this.fichesDisponibles) {
        if (!parMatiere.has(fiche.subject)) parMatiere.set(fiche.subject, [])
        parMatiere.get(fiche.subject).push(fiche)
      }
      return [...parMatiere.entries()].map(([subject, fiches]) => ({
        cle: subject,
        label: subject === 'Sans matière' ? t('Sans matière') : subjectLabel(subject),
        fiches
      })).sort((a, b) => {
        if (a.cle === 'Sans matière') return 1
        if (b.cle === 'Sans matière') return -1
        return a.label.localeCompare(b.label, 'fr')
      })
    },

    estFicheChoisie (id) {
      return !this.fichesSelectionnees || this.fichesSelectionnees.includes(id)
    },

    choisirFiche (id, coche) {
      const dispos = this.fichesDisponibles.map(fiche => fiche.id)
      const selection = this.fichesSelectionnees ? [...this.fichesSelectionnees] : [...dispos]
      const nouvelles = coche ? [...new Set([...selection, id])] : selection.filter(x => x !== id)
      this.fichesSelectionnees = nouvelles.length === dispos.length && dispos.every(x => nouvelles.includes(x)) ? null : nouvelles
      this.error = ''
      this.save()
    },

    toutSelectionnerFiches () {
      this.fichesSelectionnees = null
      this.error = ''
      this.save()
    },

    aucuneFiche () {
      this.fichesSelectionnees = []
      this.error = ''
      this.save()
    },

    filtrerParMatieres (items) {
      const selection = this.matieresSelectionnees
      if (!selection) return items
      return items.filter(item => selection.includes(item.subject) || (item.deckIds || []).some(id => selection.includes('deck:' + id)))
    },

    filtrerPrecisCartes (items) {
      if (!this.paquetsCartes) return items
      return items.filter(item => this.paquetsCartes.includes(item.paquetKey))
    },

    filtrerPrecisFiches (items) {
      if (!this.fichesSelectionnees) return items
      return items.filter(item => this.fichesSelectionnees.includes(item.ficheKey))
    },

    get allCardItems () {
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
        if (!deck) return { key: 'sans-deck', label: t('Sans matière'), subject: 'Sans matière' }
        const chaine = []
        const visites = new Set()
        let courant = deck
        while (courant && !visites.has(courant.id)) {
          visites.add(courant.id)
          chaine.unshift(courant)
          courant = courant.parentId ? parId.get(courant.parentId) : null
        }
        const noms = chaine.map(d => d.name).filter(Boolean)
        return {
          key: noms.join('||') || 'sans-deck',
          label: noms.join(' / ') || t('Sans matière'),
          subject: sujetDuDeck(deck)
        }
      }
      return (data.cards || []).filter(card => matchesFilter(card.level, card.year, null)).map(card => {
        const deck = parId.get(card.deckId)
        const paquet = paquetDuDeck(deck)
        return {
          kind: 'card',
          deckId: card.deckId,
          paquetKey: paquet.key,
          paquetLabel: paquet.label,
          subject: paquet.subject,
          deckIds: deck ? idsDeckUtilisateur(deck) : [],
          groupKey: 'deck-' + card.deckId,
          question: quizPlain(card.front),
          answer: quizPlain(card.back),
          explication: String(card.explication || '').trim()
        }
      }).filter(item => item.question && item.answer && item.answer !== '[image]')
    },

    get cardItems () {
      return this.filtrerPrecisCartes(this.filtrerParMatieres(this.allCardItems))
    },

    get allSheetItems () {
      const data = store.get('fiches', { sheets: [] })
      return (data.sheets || []).filter(sheet => !sheet.preset || matchesFilter(sheet.level, sheet.year)).map(sheet => {
        const content = quizPlain(sheet.content)
        const titre = String(sheet.title || '').trim()
        return {
          kind: 'sheet',
          ficheKey: cleFicheRevision(sheet),
          title: titre,
          subject: sheet.subject || 'Sans matière',
          groupKey: 'subject-' + (sheet.subject || ''),
          question: content.length > 160 ? content.slice(0, 160) + '…' : content,
          answer: titre,
          explication: String(sheet.explication || '').trim(),
          contenu: content
        }
      }).filter(item => item.question && item.answer)
    },

    get sheetItems () {
      return this.filtrerPrecisFiches(this.filtrerParMatieres(this.allSheetItems))
    },

    get currentQuestion () {
      return this.questions[this.index] || null
    },

    get total () {
      return this.questions.length
    },

    get percent () {
      return this.total ? Math.round(this.score * 100 / this.total) : 0
    },

    get chronoTexteExamen () {
      const secondes = Math.max(0, this.examTempsRestant || 0)
      return Math.floor(secondes / 60) + ':' + String(secondes % 60).padStart(2, '0')
    },

    get examUrgent () {
      return this.examMode && this.status === 'play' && this.examTempsRestant <= 60
    },

    save () {
      const donnees = {
        source: this.source,
        mode: this.mode,
        count: this.count,
        examMode: this.examMode,
        examDuration: this.examDuration
      }
      if (this.subjectsCartes) donnees.subjectsCartes = this.subjectsCartes
      if (this.subjectsFiches) donnees.subjectsFiches = this.subjectsFiches
      if (this.paquetsCartes) donnees.paquetsCartes = this.paquetsCartes
      if (this.fichesSelectionnees) donnees.fichesSelectionnees = this.fichesSelectionnees
      store.set('quiz', donnees)
    },

    sourceInfo () {
      const n = this.source === 'fiches' ? this.sheetItems.length : this.cardItems.length
      if (LANG === 'en') return n + ' available question' + (n > 1 ? 's' : '')
      return n + ' question' + (n > 1 ? 's' : '') + ' disponible' + (n > 1 ? 's' : '')
    },

    scoreInfo () {
      return LANG === 'en' ? 'Score: ' + this.score + ' / ' + this.total : 'Score : ' + this.score + ' / ' + this.total
    },

    percentLabel () {
      return LANG === 'en' ? this.percent + '% correct' : this.percent + ' % de bonnes réponses'
    },

    buildQuestions () {
      const allItems = this.source === 'fiches' ? this.sheetItems : this.cardItems
      let items = allItems
      if (this.mode === 'typing' && this.source === 'cards') {
        items = items.filter(item => item.answer.length <= QUIZ_PLAIN_CARD_MAX)
      }
      if (!items.length) return []
      const limit = this.count === 'all' ? items.length : Math.min(Number(this.count), items.length)
      const chosen = quizShuffle(items).slice(0, limit)
      if (this.mode !== 'qcm') return chosen.map(item => ({ ...item, options: [] }))
      // Les mauvaises réponses viennent de toutes les réponses disponibles,
      // en priorisant celles qui se rapprochent le plus de la bonne réponse.
      const allAnswers = [...new Set(allItems.map(item => item.answer))]
      return chosen.map(item => {
        const options = [item.answer]
        const autres = allAnswers.filter(answer => answer !== item.answer)
        const ranked = autres
          .map(answer => ({ answer, score: quizSimilarity(item.answer, answer) }))
          .sort((a, b) => b.score - a.score)
        for (const candidate of ranked.slice(0, 3)) options.push(candidate.answer)
        return { ...item, options: quizShuffle(options) }
      })
    },

    dureeDepuis (debut) {
      if (!debut) return 0
      return Math.max(0, Math.round((Date.now() - debut) / 1000))
    },

    enregistrerReponseQuestion (correcte) {
      const question = this.currentQuestion
      if (!question) return
      const secondes = Math.max(1, this.dureeDepuis(this.questionStartedAt))
      enregistrerStatMatiere(question.subject, { secondes, reponses: 1, bonnes: correcte ? 1 : 0 })
    },

    start () {
      this.error = ''
      this.arreterChrono()
      if (this.matieresSelectionnees && !this.matieresSelectionnees.length) {
        this.error = t('Choisis au moins une matière.')
        return
      }
      if (this.source === 'cards' && this.paquetsCartes && !this.paquetsCartes.length) {
        this.error = t('Choisis au moins un sous-deck.')
        return
      }
      if (this.source === 'fiches' && this.fichesSelectionnees && !this.fichesSelectionnees.length) {
        this.error = t('Choisis au moins une fiche.')
        return
      }
      const questions = this.buildQuestions()
      if (!questions.length) {
        if (this.source === 'fiches') this.error = t('Aucune fiche disponible pour le quiz.')
        else if (this.mode === 'typing' && this.cardItems.length) this.error = t("Aucune carte avec une réponse assez courte pour la saisie libre. Essaie le mode QCM.")
        else this.error = t('Aucune carte disponible pour le quiz.')
        return
      }
      this.questions = questions
      this.index = 0
      this.score = 0
      this.answered = false
      this.selected = ''
      this.typed = ''
      this.lastCorrect = false
      this.mistakes = []
      this.examBilan = []
      this.examReponses = []
      this.examDurees = []
      this.status = 'play'
      this.questionStartedAt = Date.now()
      if (this.examMode) this.demarrerExamen()
    },

    answerQcm (option) {
      if (this.answered) return
      this.selected = option
      this.lastCorrect = option === this.currentQuestion.answer
      if (this.lastCorrect) this.score++
      else this.mistakes.push(this.currentQuestion)
      this.enregistrerReponseQuestion(this.lastCorrect)
      this.answered = true
      enregistrerActivite('quiz', 1)
    },

    answerTyping () {
      if (this.answered || !this.typed.trim()) return
      this.lastCorrect = quizNormalize(this.typed) === quizNormalize(this.currentQuestion.answer)
      if (this.lastCorrect) this.score++
      else this.mistakes.push(this.currentQuestion)
      this.enregistrerReponseQuestion(this.lastCorrect)
      this.answered = true
      enregistrerActivite('quiz', 1)
    },

    explicationCourante () {
      return explicationReponse(this.currentQuestion)
    },

    next () {
      if (this.index + 1 < this.total) {
        this.index++
        this.answered = false
        this.selected = ''
        this.typed = ''
        this.lastCorrect = false
        this.questionStartedAt = Date.now()
      } else {
        if (this.total && this.score === this.total) enregistrerActivite('quizParfaits', 1)
        this.status = 'result'
      }
    },

    // --- Mode examen ---

    demarrerExamen () {
      this.examReponses = Array(this.total).fill(null)
      this.examDurees = Array(this.total).fill(0)
      this.examBilan = []
      const maintenant = Date.now()
      this.examFin = maintenant + this.examDuration * 60000
      this.examTempsRestant = this.examDuration * 60
      this.questionStartedAt = maintenant
      this.chronoId = setInterval(() => this.rafraichirChrono(), 500)
    },

    rafraichirChrono () {
      if (!this.examMode || this.status !== 'play') return
      this.examTempsRestant = Math.max(0, Math.ceil((this.examFin - Date.now()) / 1000))
      if (this.examTempsRestant <= 0) this.terminerExamen()
    },

    arreterChrono () {
      if (this.chronoId) {
        clearInterval(this.chronoId)
        this.chronoId = null
      }
    },

    choisirExamen (option) {
      if (!this.examMode || this.status !== 'play') return
      this.selected = option
      this.examReponses[this.index] = option
    },

    synchroniserReponseExamen () {
      if (this.mode === 'typing') {
        this.examReponses[this.index] = this.typed.trim() || null
      }
    },

    enregistrerDureeQuestionExamen () {
      if (!this.questionStartedAt) return
      const secondes = Math.max(1, this.dureeDepuis(this.questionStartedAt))
      this.examDurees[this.index] = (this.examDurees[this.index] || 0) + secondes
      this.questionStartedAt = 0
    },

    nextExam () {
      if (!this.examMode || this.status !== 'play') return
      this.synchroniserReponseExamen()
      this.enregistrerDureeQuestionExamen()
      if (this.index + 1 < this.total) {
        this.index++
        this.selected = ''
        this.typed = ''
        this.answered = false
        this.lastCorrect = false
        this.questionStartedAt = Date.now()
      } else {
        this.terminerExamen()
      }
    },

    terminerExamen () {
      if (!this.examMode || this.status !== 'play') return
      this.synchroniserReponseExamen()
      this.enregistrerDureeQuestionExamen()
      this.arreterChrono()
      this.examTempsRestant = Math.max(0, Math.ceil((this.examFin - Date.now()) / 1000))
      const bilan = this.questions.map((question, i) => {
        const reponseBrute = this.examReponses[i]
        const reponse = typeof reponseBrute === 'string' ? reponseBrute : ''
        const correcte = reponse !== '' && (this.mode === 'typing'
          ? quizNormalize(reponse) === quizNormalize(question.answer)
          : reponse === question.answer)
        const matiere = question.subject || 'Sans matière'
        return {
          question: question.question,
          subject: matiere,
          matiere: matiere === 'Sans matière' ? t('Sans matière') : subjectLabel(matiere),
          reponse,
          reponseAffichee: reponse || t('Sans réponse'),
          bonneReponse: question.answer,
          correcte,
          explication: explicationReponse(question)
        }
      })
      this.examBilan = bilan
      this.score = bilan.filter(ligne => ligne.correcte).length
      this.mistakes = this.questions.filter((question, i) => !bilan[i].correcte)
      this.status = 'result'

      const statsParMatiere = new Map()
      bilan.forEach((ligne, i) => {
        const entree = statsParMatiere.get(ligne.subject) || { secondes: 0, reponses: 0, bonnes: 0 }
        entree.secondes += this.examDurees[i] || 0
        entree.reponses += 1
        if (ligne.correcte) entree.bonnes += 1
        statsParMatiere.set(ligne.subject, entree)
      })
      for (const [matiere, valeurs] of statsParMatiere) enregistrerStatMatiere(matiere, valeurs)
      const nbRepondues = bilan.filter(ligne => ligne.reponse).length
      if (nbRepondues) enregistrerActivite('quiz', nbRepondues)
      if (this.total && this.score === this.total) enregistrerActivite('quizParfaits', 1)
    },

    restart () {
      this.start()
    },

    replayMistakes () {
      if (!this.mistakes.length) return
      this.arreterChrono()
      this.questions = this.mistakes.map(question => ({ ...question }))
      this.mistakes = []
      this.index = 0
      this.score = 0
      this.answered = false
      this.selected = ''
      this.typed = ''
      this.lastCorrect = false
      this.error = ''
      this.status = 'play'
      this.questionStartedAt = Date.now()
    },

    backToSetup () {
      this.arreterChrono()
      this.status = 'setup'
      this.error = ''
      this.questions = []
      this.mistakes = []
      this.examBilan = []
      this.examReponses = []
      this.examDurees = []
      this.index = 0
      this.score = 0
      this.answered = false
      this.selected = ''
      this.typed = ''
      this.lastCorrect = false
    },

    destroy () {
      this.arreterChrono()
    }
  }
}
