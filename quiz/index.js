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

    get cardItems () {
      const data = store.get('flashcards', { decks: [], cards: [] })
      return (data.cards || []).filter(card => matchesFilter(card.level, card.year, null)).map(card => ({
        kind: 'card',
        groupKey: 'deck-' + card.deckId,
        question: quizPlain(card.front),
        answer: quizPlain(card.back)
      })).filter(item => item.question && item.answer && item.answer !== '[image]')
    },

    get sheetItems () {
      const data = store.get('fiches', { sheets: [] })
      return (data.sheets || []).filter(sheet => !sheet.preset || matchesFilter(sheet.level, sheet.year)).map(sheet => {
        const content = quizPlain(sheet.content)
        return {
          kind: 'sheet',
          groupKey: 'subject-' + (sheet.subject || ''),
          question: content.length > 160 ? content.slice(0, 160) + '…' : content,
          answer: String(sheet.title || '').trim()
        }
      }).filter(item => item.question && item.answer)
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

    save () {
      store.set('quiz', { source: this.source, mode: this.mode, count: this.count })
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
      // Les mauvaises réponses viennent du même sous-deck (ou de la même matière pour les fiches).
      const groups = {}
      for (const item of allItems) {
        const key = item.groupKey || ''
        if (!groups[key]) groups[key] = []
        groups[key].push(item.answer)
      }
      return chosen.map(item => {
        const options = [item.answer]
        const groupAnswers = [...new Set(groups[item.groupKey] || [])].filter(answer => answer !== item.answer)
        const ranked = quizShuffle(groupAnswers).sort((a, b) => quizSimilarity(item.answer, b) - quizSimilarity(item.answer, a))
        for (const candidate of ranked.slice(0, 3)) options.push(candidate)
        return { ...item, options: quizShuffle(options) }
      })
    },

    start () {
      this.error = ''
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
      this.status = 'play'
    },

    answerQcm (option) {
      if (this.answered) return
      this.selected = option
      this.lastCorrect = option === this.currentQuestion.answer
      if (this.lastCorrect) this.score++
      else this.mistakes.push(this.currentQuestion)
      this.answered = true
      enregistrerActivite('quiz', 1)
    },

    answerTyping () {
      if (this.answered || !this.typed.trim()) return
      this.lastCorrect = quizNormalize(this.typed) === quizNormalize(this.currentQuestion.answer)
      if (this.lastCorrect) this.score++
      else this.mistakes.push(this.currentQuestion)
      this.answered = true
      enregistrerActivite('quiz', 1)
    },

    next () {
      if (this.index + 1 < this.total) {
        this.index++
        this.answered = false
        this.selected = ''
        this.typed = ''
        this.lastCorrect = false
      } else {
        this.status = 'result'
      }
    },

    restart () {
      this.start()
    },

    replayMistakes () {
      if (!this.mistakes.length) return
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
    },

    backToSetup () {
      this.status = 'setup'
      this.error = ''
      this.questions = []
      this.mistakes = []
      this.index = 0
      this.score = 0
      this.answered = false
      this.selected = ''
      this.typed = ''
      this.lastCorrect = false
    }
  }
}
