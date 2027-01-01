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
    subjectFilter: 'all',
    subjects: STUDY_SUBJECTS,
    currentDeckId: null,
    form: { id: null, front: '', back: '' },
    imageTarget: null, // front | back | null
    imageUrl: '',
    queue: [], // ids of the cards left to review
    revealed: false,
    reverse: false, // false: recto → verso, true: verso → recto

    init () {
      if (!this.data.decks) this.data.decks = []
      // Version gratuite : retire les decks préremplis laissés par la version payante.
      if (this.data.presets) {
        const presetNames = ['Mathématiques', 'Français', 'Histoire', 'Histoire-Géographie', 'Anglais', 'SVT', 'Physique-Chimie', 'Capitales']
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
      Alpine.effect(() => store.set('flashcards', this.data))
    },

    get currentDeck () { return this.data.decks.find(d => d.id === this.currentDeckId) },
    get filteredDecks () { return this.filterDecks(this.data.decks) },
    get filteredCards () {
      const q = this.cardSearch.trim().toLowerCase()
      if (!q) return this.deckCards
      return this.deckCards.filter(c => this.matchesQuery(c, q))
    },

    matchesQuery (card, q) {
      return (this.plain(card.front) + ' ' + this.plain(card.back)).toLowerCase().includes(q)
    },

    filterDecks (decks) {
      const q = this.deckSearch.trim().toLowerCase()
      return decks.filter(d => {
        if (q && !d.name.toLowerCase().includes(q) && !this.cardsOf(d).some(c => this.matchesQuery(c, q))) return false
        const subject = d.subject || ''
        if (this.subjectFilter === 'all') return true
        if (this.subjectFilter === 'none') return !subject
        return subject === this.subjectFilter
      })
    },
    get deckCards () { return this.currentDeck ? this.cardsOf(this.currentDeck) : [] },
    get dueCount () { return this.deckCards.filter(c => c.due <= Date.now()).length },
    get current () { return this.data.cards.find(c => c.id === this.queue[0]) },
    get question () { return !this.current ? '' : this.reverse ? this.current.back : this.current.front },
    get answer () { return !this.current ? '' : this.reverse ? this.current.front : this.current.back },

    cardsOf (deck) { return this.data.cards.filter(c => c.deckId === deck.id) },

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

    open (deck) {
      this.currentDeckId = deck.id
      this.cardSearch = ''
      this.reset()
      this.mode = 'deck'
    },

    removeDeck (deck) {
      const n = this.cardsOf(deck).length
      const cards = n ? (LANG === 'en' ? ' and its ' + n + ' card' + (n > 1 ? 's' : '') : ' et ses ' + n + ' carte' + (n > 1 ? 's' : '')) : ''
      const question = LANG === 'en' ? 'Delete deck “' + deck.name + '”' + cards + '?' : 'Supprimer le deck « ' + deck.name + ' »' + cards + ' ?'
      if (!confirm(question)) return
      this.data.decks = this.data.decks.filter(d => d.id !== deck.id)
      this.data.cards = this.data.cards.filter(c => c.deckId !== deck.id)
      if (this.currentDeckId === deck.id) this.currentDeckId = null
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
      this.form = { id: card.id, front: card.front, back: card.back }
      this.imageTarget = null
      this.imageUrl = ''
      window.scrollTo(0, 0)
      this.$nextTick(() => this.$refs.front.focus())
    },

    reset () {
      this.form = { id: null, front: '', back: '' }
      this.imageTarget = null
      this.imageUrl = ''
    },

    save () {
      const front = this.form.front.trim()
      const back = this.form.back.trim()
      if (!front || !back) return
      if (this.form.id !== null) {
        const card = this.data.cards.find(c => c.id === this.form.id)
        if (card) { card.front = front; card.back = back }
      } else {
        this.data.cards.push({ id: Date.now(), deckId: this.currentDeckId, front, back, due: 0, interval: 0, ease: 2.5, reps: 0 })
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
      this.queue = this.deckCards.filter(c => c.due <= now).sort((a, b) => a.due - b.due).map(c => c.id)
      this.revealed = false
      this.mode = 'review'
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
      const s = this.schedule(card, rating)
      card.interval = s.interval
      card.ease = s.ease
      card.reps = (card.reps || 0) + 1
      card.due = Date.now() + s.interval * DAY
      if (rating === 'again') this.queue.push(this.queue.shift()) // comes back at the end of this session
      else this.queue.shift()
      this.revealed = false
    }
  }
}
