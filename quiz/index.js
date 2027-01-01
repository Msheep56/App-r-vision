// Mode quiz : QCM ou saisie libre à partir des cartes et des fiches.
const QUIZ_PLAIN_CARD_MAX = 80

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
    error: '',

    get cardItems () {
      const data = store.get('flashcards', { decks: [], cards: [] })
      return (data.cards || []).map(card => ({
        kind: 'card',
        groupKey: 'deck-' + card.deckId,
        question: quizPlain(card.front),
        answer: quizPlain(card.back)
      })).filter(item => item.question && item.answer && item.answer !== '[image]')
    },

    get sheetItems () {
      const data = store.get('fiches', { sheets: [] })
      return (data.sheets || []).map(sheet => {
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
        const groupAnswers = [...new Set(groups[item.groupKey] || [])]
        for (const candidate of quizShuffle(groupAnswers)) {
          if (options.length >= 4) break
          if (candidate !== item.answer) options.push(candidate)
        }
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
      this.status = 'play'
    },

    answerQcm (option) {
      if (this.answered) return
      this.selected = option
      this.lastCorrect = option === this.currentQuestion.answer
      if (this.lastCorrect) this.score++
      this.answered = true
    },

    answerTyping () {
      if (this.answered || !this.typed.trim()) return
      this.lastCorrect = quizNormalize(this.typed) === quizNormalize(this.currentQuestion.answer)
      if (this.lastCorrect) this.score++
      this.answered = true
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

    backToSetup () {
      this.status = 'setup'
      this.error = ''
      this.questions = []
      this.index = 0
      this.score = 0
      this.answered = false
      this.selected = ''
      this.typed = ''
      this.lastCorrect = false
    }
  }
}
