// Planificateur de révision : répartit les matières choisies jusqu'à la date d'examen.
function planificateur () {
  const saved = store.get('planning', {})
  return {
    subjects: STUDY_SUBJECTS,
    examDate: saved.examDate || '',
    selected: Array.isArray(saved.selected) ? saved.selected.filter(s => STUDY_SUBJECTS.includes(s)) : [],
    plan: [],
    error: '',

    init () {
      if (this.examDate && this.selected.length) this.generate()
    },

    save () {
      store.set('planning', { examDate: this.examDate, selected: this.selected })
    },

    change () {
      this.save()
    },

    selectAll () {
      this.selected = [...STUDY_SUBJECTS]
      this.save()
    },

    clearAll () {
      this.selected = []
      this.plan = []
      this.error = ''
      this.save()
    },

    dayKey (date) {
      return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0')
    },

    parseDate (key) {
      const [y, m, d] = key.split('-').map(Number)
      return new Date(y, m - 1, d, 12)
    },

    todayDate () {
      const now = new Date()
      return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12)
    },

    generate () {
      this.error = ''
      this.plan = []
      if (!this.examDate) {
        this.error = t("Choisis une date d'examen.")
        return
      }
      const exam = this.parseDate(this.examDate)
      const today = this.todayDate()
      if (isNaN(exam.getTime())) {
        this.error = t("Choisis une date d'examen.")
        return
      }
      if (exam <= today) {
        this.error = t("La date d'examen doit être dans le futur.")
        return
      }
      if (!this.selected.length) {
        this.error = t('Choisis au moins une matière.')
        return
      }
      const plan = []
      const day = new Date(today)
      let i = 0
      while (day < exam) {
        plan.push({ date: this.dayKey(day), subject: this.selected[i % this.selected.length] })
        i++
        day.setDate(day.getDate() + 1)
      }
      this.plan = plan
      this.save()
    },

    formatDate (key) {
      if (!key) return ''
      const date = this.parseDate(key)
      if (isNaN(date.getTime())) return ''
      return date.toLocaleDateString(LANG === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
    },

    formatDay (key) {
      const date = this.parseDate(key)
      const today = this.todayDate()
      const diff = Math.round((date - today) / 864e5)
      if (diff === 0) return t("Aujourd'hui")
      if (diff === 1) return t('Demain')
      return date.toLocaleDateString(LANG === 'en' ? 'en-GB' : 'fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })
    },

    get daysLabel () {
      const n = this.plan.length
      if (LANG === 'en') return n + ' revision day' + (n > 1 ? 's' : '') + ' before the exam'
      return n + ' jour' + (n > 1 ? 's' : '') + " de révision avant l'examen"
    }
  }
}
