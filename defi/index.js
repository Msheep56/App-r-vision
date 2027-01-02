// Défi du jour : 8 questions mélangées entre plusieurs matières.
// Le tirage est déterministe pour une date donnée : tout le monde a le même défi le même jour.

function defiPlain (text) {
  return String(text || '').replace(/!\[[^\]]*\]\((https?:\/\/[^\s)]+)\)/g, '[image]').replace(/\s+/g, ' ').trim()
}

function defiSeed (texte) {
  let h = 2166136261
  for (let i = 0; i < texte.length; i++) {
    h ^= texte.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function defiRng (seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function defiMelanger (liste, rng) {
  const copie = [...liste]
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[copie[i], copie[j]] = [copie[j], copie[i]]
  }
  return copie
}

function defiItems () {
  const items = []
  const decks = typeof PRELOADED_DECKS !== 'undefined' ? PRELOADED_DECKS : []
  const fiches = typeof PRELOADED_SHEETS !== 'undefined' ? PRELOADED_SHEETS : []

  const ajouterCartes = (deck, cartes) => {
    ;(cartes || []).forEach(([front, back, level, year]) => {
      if (!matchesFilter(level, year, null)) return
      const question = defiPlain(front)
      const answer = defiPlain(back)
      if (!question || !answer || answer === '[image]') return
      items.push({
        kind: 'card',
        subject: deck.subject || deck.name,
        question,
        answer
      })
    })
  }

  for (const deck of decks) {
    if (deck.cards) ajouterCartes(deck, deck.cards)
    ;(deck.subdecks || []).forEach(sub => ajouterCartes(deck, sub.cards))
  }

  for (const sheet of fiches) {
    if (!matchesFilter(sheet.level, sheet.year)) continue
    const contenu = defiPlain(sheet.content)
    const titre = String(sheet.title || '').trim()
    if (!contenu || !titre) continue
    items.push({
      kind: 'sheet',
      subject: sheet.subject || 'Fiches',
      question: contenu.length > 160 ? contenu.slice(0, 160) + '…' : contenu,
      answer: titre
    })
  }

  return items
}

function construireDefi (dateKey) {
  const rng = defiRng(defiSeed(dateKey + '|' + FILTER))
  const items = defiItems()
  if (!items.length) return []

  const parMatiere = new Map()
  for (const item of items) {
    const cle = item.subject || ''
    if (!parMatiere.has(cle)) parMatiere.set(cle, [])
    parMatiere.get(cle).push(item)
  }

  const matieres = defiMelanger([...parMatiere.keys()], rng)
  const choisis = []
  const dejaPris = new Set()

  // D'abord une question par matière pour bien mélanger les sujets.
  for (const matiere of matieres) {
    if (choisis.length >= 8) break
    const groupe = defiMelanger(parMatiere.get(matiere), rng)
    const item = groupe.find(i => !dejaPris.has(i.question))
    if (item) {
      choisis.push(item)
      dejaPris.add(item.question)
    }
  }

  if (choisis.length < 8) {
    const reste = defiMelanger(items.filter(i => !dejaPris.has(i.question)), rng)
    for (const item of reste) {
      if (choisis.length >= 8) break
      choisis.push(item)
      dejaPris.add(item.question)
    }
  }

  return choisis.map((item, index) => {
    const groupe = parMatiere.get(item.subject) || items
    const autres = defiMelanger([...new Set(groupe.map(i => i.answer))].filter(a => a !== item.answer), rng)
    const options = [item.answer]
    for (const answer of autres) {
      if (options.length >= 4) break
      if (!options.includes(answer)) options.push(answer)
    }
    if (options.length < 4) {
      for (const answer of defiMelanger([...new Set(items.map(i => i.answer))], rng)) {
        if (options.length >= 4) break
        if (!options.includes(answer)) options.push(answer)
      }
    }
    return { ...item, id: index, options: defiMelanger(options, rng) }
  })
}

function defi () {
  const saved = store.get('defi', { days: {}, best: 0 })
  const dateKey = progresJourKey()
  return {
    dateKey,
    jours: saved.days || {},
    best: saved.best || 0,
    questions: [],
    index: 0,
    score: 0,
    answered: false,
    selected: '',
    lastCorrect: false,
    status: 'intro', // intro | play | result

    get todayRecord () { return this.jours[this.dateKey] || null },
    get total () { return this.questions.length },
    get currentQuestion () { return this.questions[this.index] || null },
    get serie () { return progresSerie({ days: this.jours }) },
    get percent () { return this.total ? Math.round(this.score * 100 / this.total) : 0 },

    start () {
      this.questions = construireDefi(this.dateKey)
      this.index = 0
      this.score = 0
      this.answered = false
      this.selected = ''
      this.lastCorrect = false
      this.status = this.questions.length ? 'play' : 'intro'
    },

    answer (option) {
      if (this.answered) return
      this.selected = option
      this.lastCorrect = option === this.currentQuestion.answer
      if (this.lastCorrect) this.score++
      this.answered = true
      enregistrerActivite('quiz', 1)
    },

    next () {
      if (this.index + 1 < this.total) {
        this.index++
        this.answered = false
        this.selected = ''
        this.lastCorrect = false
      } else {
        this.finish()
      }
    },

    finish () {
      const ancien = this.jours[this.dateKey]
      const meilleur = Math.max(this.score, ancien ? ancien.score || 0 : 0)
      this.jours = { ...this.jours, [this.dateKey]: { score: meilleur, total: this.total } }
      this.best = Math.max(this.best || 0, this.score, ancien ? ancien.score || 0 : 0)
      store.set('defi', { days: this.jours, best: this.best })
      enregistrerActivite('defi', 1)
      this.status = 'result'
    },

    retour () {
      this.status = 'intro'
    }
  }
}
