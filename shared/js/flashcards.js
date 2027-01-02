const DAY = 864e5

// Flashcards with spaced repetition, inspired by AnkiDroid.
// Decks: { id, name }. Cards: { id, deckId, front, back, due, interval, ease, reps }.
function flashcards () {
  return {
    data: store.get('flashcards', { decks: [], cards: [] }),
    mode: 'decks', // decks | deck | review
    deckName: '',
    deckSubject: '',
    deckSearch: '',
    cardSearch: '',
    subdeckSearch: '',
    subjectFilter: 'all',
    openDecks: {},
    subjects: STUDY_SUBJECTS,
    subdeckName: '',
    renommageDeckId: null,
    renommageDeckNom: '',
    currentDeckId: null,
    form: { id: null, front: '', back: '', explication: '' },
    imageTarget: null, // front | back | null
    imageUrl: '',
    importMessage: '',
    queue: [], // ids of the cards left to review
    revealed: false,
    reverse: false, // false: recto → verso, true: verso → recto
    debutRevision: 0,

    init () {
      if (!this.data.decks) this.data.decks = []
      // Version gratuite : retire les decks préremplis laissés par une ancienne version payante.
      if (APP_VARIANTE === 'gratuit' && this.data.presets) {
        const presetNames = ['Mathématiques', 'Français', 'Histoire', 'Histoire-Géographie', 'Anglais', 'SVT', 'Physique-Chimie', 'Capitales', 'Culture générale', 'Atomes du tableau périodique des éléments', 'Départements de France', 'Préfectures des départements']
        const ids = this.data.decks.filter(d => !d.parentId && presetNames.includes(d.name)).map(d => d.id)
        for (let i = 0; i < ids.length; i++) {
          this.data.decks.filter(d => d.parentId === ids[i]).forEach(d => ids.push(d.id))
        }
        this.data.decks = this.data.decks.filter(d => !ids.includes(d.id))
        this.data.cards = this.data.cards.filter(c => !ids.includes(c.deckId))
        delete this.data.presets
      }
      // Cards from before decks existed go to a default deck.
      const orphans = this.data.cards.filter(c => c.deckId == null)
      if (orphans.length) {
        const deck = { id: Date.now(), name: LANG === 'en' ? 'General' : 'Général' }
        this.data.decks.unshift(deck)
        orphans.forEach(c => { c.deckId = deck.id })
      }
      // Version payante : ajoute les decks préremplis et les met à jour.
      const PRESETS_VERSION = 21
      if (typeof PRELOADED_DECKS !== 'undefined' && (this.data.presets || 0) < PRESETS_VERSION) {
        const base = Date.now()
        let n = 0
        const addCards = (deckId, cards) => cards.forEach(([front, back, level, year, explication]) => {
          this.data.cards.push({ id: base + n++, deckId, front, back, explication: explication || '', level: level || null, year: year || null, due: 0, interval: 0, ease: 2.5, reps: 0 })
        })
        const addPreset = preset => {
          const deck = { id: base + n++, name: preset.name, subject: preset.subject || '', preset: true, category: preset.category || '' }
          this.data.decks.push(deck)
          if (preset.cards) addCards(deck.id, preset.cards)
          ;(preset.subdecks || []).forEach(sub => {
            const subdeck = { id: base + n++, name: sub.name, parentId: deck.id, preset: true }
            this.data.decks.push(subdeck)
            addCards(subdeck.id, sub.cards)
          })
        }
        if (this.data.presets) {
          // Met à jour les anciens decks préremplis sans toucher aux decks créés par l'utilisateur.
          const names = new Set(PRELOADED_DECKS.map(p => p.name).concat(['Histoire']))
          const oldIds = this.data.decks.filter(d => !d.parentId && (d.preset || names.has(d.name))).map(d => d.id)
          for (let i = 0; i < oldIds.length; i++) {
            this.data.decks.filter(d => d.parentId === oldIds[i]).forEach(d => oldIds.push(d.id))
          }
          this.data.decks = this.data.decks.filter(d => !oldIds.includes(d.id))
          this.data.cards = this.data.cards.filter(c => !oldIds.includes(c.deckId))
        }
        PRELOADED_DECKS.forEach(addPreset)
        this.data.presets = PRESETS_VERSION
      }
      Alpine.effect(() => store.set('flashcards', this.data))
    },

    get currentDeck () { return this.data.decks.find(d => d.id === this.currentDeckId) },
    get parentDeck () { return this.currentDeck && this.currentDeck.parentId ? this.data.decks.find(d => d.id === this.currentDeck.parentId) : null },
    get topDecks () { return this.data.decks.filter(d => !d.parentId && (!d.preset || this.cardsOf(d).length > 0)) },
    get userDecks () { return this.topDecks.filter(d => !d.preset) },
    get presetDecks () { return this.topDecks.filter(d => d.preset) },
    get presetSchoolDecks () { return this.presetDecks.filter(d => d.category !== 'culture') },
    get presetCultureDecks () { return this.presetDecks.filter(d => d.category === 'culture') },
    get filteredDecks () { return this.filterDecks(this.data.decks) },
    get filteredUserDecks () { return this.filterDecks(this.userDecks) },
    get filteredPresetDecks () { return this.filterDecks(this.presetDecks) },
    get filteredPresetSchoolDecks () { return this.filterDecks(this.presetSchoolDecks) },
    get filteredPresetCultureDecks () { return this.filterDecks(this.presetCultureDecks) },
    get filteredCards () {
      const q = this.cardSearch.trim().toLowerCase()
      if (!q) return this.deckCards
      return this.deckCards.filter(c => this.matchesQuery(c, q))
    },
    get filteredSubdecks () {
      const q = this.subdeckSearch.trim().toLowerCase()
      if (!q) return this.subdecks
      return this.subdecks.filter(sub => sub.name.toLowerCase().includes(q) || this.cardsOf(sub).some(c => this.matchesQuery(c, q)))
    },

    toggleDeck (deck) {
      this.openDecks = { ...this.openDecks, [deck.id]: !this.openDecks[deck.id] }
    },

    isDeckOpen (deck) {
      return !!this.openDecks[deck.id]
    },

    visibleSubdecks (deck) {
      const subs = this.availableSubdecks(deck)
      if (!subs.length) return []
      const q = this.deckSearch.trim().toLowerCase()
      if (!q || deck.name.toLowerCase().includes(q)) return subs
      const filtered = subs.filter(sub => sub.name.toLowerCase().includes(q) || this.cardsOf(sub).some(c => this.matchesQuery(c, q)))
      return filtered.length ? filtered : subs
    },

    matchesQuery (card, q) {
      return (this.plain(card.front) + ' ' + this.plain(card.back)).toLowerCase().includes(q)
    },

    filterDecks (decks) {
      const q = this.deckSearch.trim().toLowerCase()
      return decks.filter(d => {
        if (q && !d.name.toLowerCase().includes(q) &&
          !this.subdecksOf(d).some(sub => sub.name.toLowerCase().includes(q)) &&
          !this.cardsOf(d).some(c => this.matchesQuery(c, q))) return false
        const subject = d.subject || ''
        if (this.subjectFilter === 'all') return true
        if (this.subjectFilter === 'none') return !subject
        return subject === this.subjectFilter
      })
    },
    get subdecks () { return this.currentDeck ? this.availableSubdecks(this.currentDeck) : [] },
    get deckCards () { return this.currentDeck ? this.directCards(this.currentDeck) : [] },
    get dueCount () { return this.currentDeck ? this.cardsOf(this.currentDeck).filter(c => c.due <= Date.now()).length : 0 },
    get current () { return this.data.cards.find(c => c.id === this.queue[0]) },
    get question () { return !this.current ? '' : this.reverse ? this.current.back : this.current.front },
    get answer () { return !this.current ? '' : this.reverse ? this.current.front : this.current.back },

    directCards (deck) { return this.data.cards.filter(c => c.deckId === deck.id && matchesFilter(c.level, c.year, null)) },
    subdecksOf (deck) { return this.data.decks.filter(d => d.parentId === deck.id) },
    availableSubdecks (deck) { return this.subdecksOf(deck).filter(sub => !sub.preset || this.cardsOf(sub).length > 0) },
    cardsOf (deck) {
      return this.directCards(deck).concat(
        ...this.subdecksOf(deck).map(sub => this.cardsOf(sub))
      )
    },

    deckSummary (deck) {
      const cards = this.cardsOf(deck)
      if (LANG === 'en') {
        if (!cards.length) return 'no cards'
        const due = cards.filter(c => c.due <= Date.now()).length
        return cards.length + ' card' + (cards.length > 1 ? 's' : '') + ' · ' + (due ? due + ' to review' : 'nothing to review')
      }
      if (!cards.length) return 'aucune carte'
      const due = cards.filter(c => c.due <= Date.now()).length
      return cards.length + ' carte' + (cards.length > 1 ? 's' : '') + ' · ' + (due ? due + ' à réviser' : 'rien à réviser')
    },

    queueLabel () {
      return LANG === 'en' ? this.queue.length + ' to review' : this.queue.length + ' à réviser'
    },

    // --- Decks ---

    addDeck () {
      const name = this.deckName.trim()
      if (!name) return
      const deck = { id: Date.now(), name, subject: this.deckSubject }
      this.data.decks.push(deck)
      this.deckName = ''
      this.deckSubject = ''
      document.activeElement.blur() // closes the phone keyboard
      this.open(deck)
    },

    addSubdeck () {
      const name = this.subdeckName.trim()
      if (!name || !this.currentDeck || this.currentDeck.parentId) return
      this.data.decks.push({ id: Date.now(), name, parentId: this.currentDeck.id })
      this.subdeckName = ''
      document.activeElement.blur() // closes the phone keyboard
    },

    open (deck) {
      this.annulerRenommage()
      this.currentDeckId = deck.id
      this.subdeckName = ''
      this.cardSearch = ''
      this.subdeckSearch = ''
      this.reset()
      this.mode = 'deck'
    },

    back () {
      this.annulerRenommage()
      if (this.parentDeck) this.open(this.parentDeck)
      else this.mode = 'decks'
    },

    commencerRenommage (deck) {
      if (!deck || deck.preset) return
      this.renommageDeckId = deck.id
      this.renommageDeckNom = deck.name
      this.$nextTick(() => {
        const inputs = [...document.querySelectorAll('.renommage-deck input')]
        const input = inputs.find(el => el.offsetParent !== null) || inputs[0]
        if (input) {
          input.focus()
          input.select()
        }
      })
    },

    annulerRenommage () {
      this.renommageDeckId = null
      this.renommageDeckNom = ''
    },

    validerRenommage (deck) {
      if (!deck || deck.preset) return
      const nom = this.renommageDeckNom.trim()
      if (!nom) return
      deck.name = nom
      this.annulerRenommage()
    },

    removeDeck (deck) {
      const ids = [deck.id]
      for (let i = 0; i < ids.length; i++) {
        this.data.decks.filter(d => d.parentId === ids[i]).forEach(d => ids.push(d.id))
      }
      const n = this.data.cards.filter(c => ids.includes(c.deckId)).length
      const cards = n ? (LANG === 'en' ? ' and its ' + n + ' card' + (n > 1 ? 's' : '') : ' et ses ' + n + ' carte' + (n > 1 ? 's' : '')) : ''
      const question = LANG === 'en' ? 'Delete deck “' + deck.name + '”' + cards + '?' : 'Supprimer le deck « ' + deck.name + ' »' + cards + ' ?'
      if (!confirm(question)) return
      this.data.decks = this.data.decks.filter(d => !ids.includes(d.id))
      this.data.cards = this.data.cards.filter(c => !ids.includes(c.deckId))
      if (ids.includes(this.currentDeckId)) this.currentDeckId = null
      if (ids.includes(this.renommageDeckId)) this.annulerRenommage()
    },

    // --- Import / export des decks personnels ---

    get userDecksData () {
      const decksPreset = new Set(this.data.decks.filter(d => d.preset).map(d => d.id))
      let change = true
      while (change) {
        change = false
        for (const deck of this.data.decks) {
          if (deck.parentId && decksPreset.has(deck.parentId) && !decksPreset.has(deck.id)) {
            decksPreset.add(deck.id)
            change = true
          }
        }
      }
      const decks = this.data.decks.filter(d => !decksPreset.has(d.id))
      const ids = new Set(decks.map(d => d.id))
      const cards = this.data.cards.filter(c => ids.has(c.deckId))
      return { decks, cards }
    },

    exporterDecksJson () {
      const { decks, cards } = this.userDecksData
      const data = {
        type: 'majormind-decks',
        version: 1,
        decks: decks.map(d => ({ id: d.id, name: d.name, subject: d.subject || '', parentId: d.parentId || null })),
        cards: cards.map(c => ({ deckId: c.deckId, front: c.front, back: c.back, explication: c.explication || '' }))
      }
      telechargerFichier('majormind-decks.json', JSON.stringify(data, null, 2), 'application/json')
      this.importMessage = LANG === 'en' ? 'Decks exported as JSON.' : 'Decks exportés en JSON.'
    },

    exporterDecksCsv () {
      const { decks, cards } = this.userDecksData
      const parId = new Map(decks.map(d => [d.id, d]))
      const lignes = [['deck', 'sous_deck', 'recto', 'verso', 'explication']]
      for (const card of cards) {
        const deck = parId.get(card.deckId)
        if (!deck) continue
        const parent = deck.parentId ? parId.get(deck.parentId) : null
        lignes.push([parent ? parent.name : deck.name, parent ? deck.name : '', card.front, card.back, card.explication || ''])
      }
      telechargerFichier('majormind-decks.csv', '\uFEFF' + csvDepuisLignes(lignes), 'text/csv;charset=utf-8')
      this.importMessage = LANG === 'en' ? 'Decks exported as CSV.' : 'Decks exportés en CSV.'
    },

    importerDecksJson (texte) {
      const data = JSON.parse(texte)
      if (!data || !Array.isArray(data.decks)) throw new Error('format')
      const timestamp = Date.now()
      let compteur = 0
      const mapIds = new Map()
      const decksAAjouter = []
      for (const deck of data.decks) {
        if (!deck || typeof deck.name !== 'string' || !deck.name.trim()) continue
        const id = timestamp + (compteur++)
        mapIds.set(deck.id, id)
        decksAAjouter.push({ deck, id })
      }
      for (const { deck, id } of decksAAjouter) {
        const parentId = deck.parentId != null && mapIds.has(deck.parentId) ? mapIds.get(deck.parentId) : null
        this.data.decks.push({
          id,
          name: deck.name.trim(),
          subject: typeof deck.subject === 'string' ? deck.subject : '',
          ...(parentId ? { parentId } : {})
        })
      }
      let cartes = 0
      for (const card of Array.isArray(data.cards) ? data.cards : []) {
        if (!card || typeof card.front !== 'string' || typeof card.back !== 'string') continue
        const deckId = mapIds.get(card.deckId)
        if (!deckId) continue
        this.data.cards.push({ id: timestamp + (compteur++), deckId, front: card.front, back: card.back, explication: typeof card.explication === 'string' ? card.explication : '', due: 0, interval: 0, ease: 2.5, reps: 0 })
        cartes++
      }
      return cartes
    },

    importerDecksCsv (texte) {
      const lignes = lignesDepuisCsv(texte)
      if (!lignes.length) throw new Error('format')
      const entete = lignes[0].map(v => v.trim().toLowerCase())
      const trouver = (noms) => entete.findIndex(h => noms.includes(h))
      let iDeck = trouver(['deck', 'paquet'])
      let iSous = trouver(['sous_deck', 'subdeck', 'sous-deck'])
      let iRecto = trouver(['recto', 'front', 'question'])
      let iVerso = trouver(['verso', 'back', 'reponse', 'réponse'])
      let iExplication = trouver(['explication', 'explanation'])
      let debut = 1
      if (iRecto === -1 || iVerso === -1) {
        iDeck = 0
        iSous = 1
        iRecto = 2
        iVerso = 3
        debut = 0
      }
      if (iDeck < 0) iDeck = 0
      const timestamp = Date.now()
      let compteur = 0
      const decksParNom = new Map()
      let cartes = 0
      for (let i = debut; i < lignes.length; i++) {
        const ligne = lignes[i]
        const nomDeck = (ligne[iDeck] || '').trim()
        const nomSous = iSous >= 0 ? (ligne[iSous] || '').trim() : ''
        const front = (ligne[iRecto] || '').trim()
        const back = (ligne[iVerso] || '').trim()
        if (!front || !back) continue
        const cleDeck = nomDeck || (LANG === 'en' ? 'Imported deck' : 'Deck importé')
        let deckId = decksParNom.get(cleDeck)
        if (!deckId) {
          deckId = timestamp + (compteur++)
          decksParNom.set(cleDeck, deckId)
          this.data.decks.push({ id: deckId, name: cleDeck, subject: '' })
        }
        let cible = deckId
        if (nomSous) {
          const cleSous = cleDeck + '|' + nomSous
          if (!decksParNom.has(cleSous)) {
            const subId = timestamp + (compteur++)
            decksParNom.set(cleSous, subId)
            this.data.decks.push({ id: subId, name: nomSous, parentId: deckId })
          }
          cible = decksParNom.get(cleSous)
        }
        this.data.cards.push({ id: timestamp + (compteur++), deckId: cible, front, back, explication: iExplication >= 0 ? (ligne[iExplication] || '').trim() : '', due: 0, interval: 0, ease: 2.5, reps: 0 })
        cartes++
      }
      if (!cartes) throw new Error('format')
      return cartes
    },

    async importerDecks (event) {
      const input = event.target
      const file = input.files && input.files[0]
      if (!file) return
      try {
        const texte = await file.text()
        const cartes = file.name.toLowerCase().endsWith('.json') ? this.importerDecksJson(texte) : this.importerDecksCsv(texte)
        this.importMessage = LANG === 'en' ? cartes + ' card(s) imported.' : cartes + ' carte(s) importée(s).'
      } catch {
        this.importMessage = LANG === 'en' ? 'Could not read this file. Check its format.' : 'Impossible de lire ce fichier. Vérifie son format.'
      }
      input.value = ''
    },

    // --- Images (markdown syntax ![description](https://...)) ---

    plain (text) {
      return (text || '').replace(/!\[[^\]]*\]\((https?:\/\/[^\s)]+)\)/g, '[image]')
    },

    blocks (content) {
      const blocks = []
      const re = /!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g
      const source = content || ''
      let last = 0
      let match
      while ((match = re.exec(source))) {
        const text = source.slice(last, match.index).trim()
        if (text) blocks.push({ type: 'text', value: text })
        blocks.push({ type: 'image', src: match[2], alt: match[1] || 'image' })
        last = re.lastIndex
      }
      const rest = source.slice(last).trim()
      if (rest) blocks.push({ type: 'text', value: rest })
      return blocks
    },

    openImage (field) {
      this.imageTarget = field
      this.imageUrl = ''
    },

    insertImage () {
      const url = this.imageUrl.trim()
      if (!this.imageTarget || !/^https?:\/\/\S+$/.test(url)) return
      const value = this.form[this.imageTarget].trimEnd()
      this.form[this.imageTarget] = (value ? value + ' ' : '') + '![image](' + url + ')'
      this.imageUrl = ''
      this.imageTarget = null
    },

    // --- Cards ---

    status (card) {
      if (!card.reps) return LANG === 'en' ? 'new' : 'nouvelle'
      if (card.due <= Date.now()) return LANG === 'en' ? 'to review' : 'à réviser'
      const days = Math.ceil((card.due - Date.now()) / DAY)
      return LANG === 'en' ? 'in ' + days + ' d' : 'dans ' + days + ' j'
    },

    edit (card) {
      this.form = { id: card.id, front: card.front, back: card.back, explication: card.explication || '' }
      this.imageTarget = null
      this.imageUrl = ''
      window.scrollTo(0, 0)
      this.$nextTick(() => this.$refs.front.focus())
    },

    reset () {
      this.form = { id: null, front: '', back: '', explication: '' }
      this.imageTarget = null
      this.imageUrl = ''
    },

    save () {
      const front = this.form.front.trim()
      const back = this.form.back.trim()
      const explication = this.form.explication.trim()
      if (!front || !back) return
      if (this.form.id !== null) {
        const card = this.data.cards.find(c => c.id === this.form.id)
        if (card) { card.front = front; card.back = back; card.explication = explication }
      } else {
        this.data.cards.push({ id: Date.now(), deckId: this.currentDeckId, front, back, explication, due: 0, interval: 0, ease: 2.5, reps: 0 })
      }
      this.reset()
      document.activeElement.blur() // closes the phone keyboard
    },

    remove (card) {
      if (!confirm(LANG === 'en' ? 'Delete “' + card.front + '”?' : 'Supprimer « ' + card.front + ' » ?')) return
      this.data.cards = this.data.cards.filter(c => c.id !== card.id)
      if (this.form.id === card.id) this.reset()
    },

    // --- Review ---

    start () {
      const now = Date.now()
      this.queue = this.cardsOf(this.currentDeck).filter(c => c.due <= now).sort((a, b) => a.due - b.due).map(c => c.id)
      this.revealed = false
      this.mode = 'review'
      this.debutRevision = Date.now()
    },

    startShuffled () {
      this.start()
      for (let i = this.queue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[this.queue[i], this.queue[j]] = [this.queue[j], this.queue[i]]
      }
    },

    // SM-2 inspired: interval in days, ease factor (2.5 at first).
    schedule (card, rating) {
      const ease = card.ease || 2.5
      const interval = card.interval || 0
      if (rating === 'again') return { interval: 0, ease: Math.max(1.3, ease - 0.2) }
      if (rating === 'hard') return { interval: Math.max(interval + 1, Math.round(interval * 1.2)), ease: Math.max(1.3, ease - 0.15) }
      if (rating === 'easy') return { interval: interval ? Math.max(interval + 1, Math.round(interval * ease * 1.3)) : 4, ease: ease + 0.15 }
      return { interval: interval ? Math.max(interval + 1, Math.round(interval * ease)) : 1, ease }
    },

    // Text shown under each rating button.
    next (rating) {
      if (!this.current) return ''
      const days = this.schedule(this.current, rating).interval
      return days ? days + (LANG === 'en' ? ' d' : ' j') : '<1 min'
    },

    grade (rating) {
      const card = this.current
      if (!card) return
      const parId = new Map(this.data.decks.map(d => [d.id, d]))
      const deck = parId.get(card.deckId) || this.currentDeck
      const secondes = this.debutRevision ? Math.min(600, Math.max(1, Math.round((Date.now() - this.debutRevision) / 1000))) : 0
      enregistrerStatMatiere(sujetDeDeck(deck, parId), { secondes })
      this.debutRevision = Date.now()
      const s = this.schedule(card, rating)
      card.interval = s.interval
      card.ease = s.ease
      card.reps = (card.reps || 0) + 1
      card.due = Date.now() + s.interval * DAY
      enregistrerActivite('cartes', 1)
      if (rating === 'again') this.queue.push(this.queue.shift()) // comes back at the end of this session
      else this.queue.shift()
      this.revealed = false
    }
  }
}
