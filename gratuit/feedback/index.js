// Page de feedbacks : catégorie, message, envoi via POST /api/feedbacks.
function feedback () {
  return {
    categories: [
      { value: 'idee', label: t('Idée') },
      { value: 'bug', label: t('Bug') },
      { value: 'autre', label: t('Autre') }
    ],
    category: 'idee',
    name: '',
    message: '',
    sending: false,
    error: '',
    step: 'form', // form | confirm
    last: null,

    get valid () { return this.message.trim() !== '' },

    choose (value) {
      this.category = value
    },

    categoryLabel (value) {
      return (this.categories.find(c => c.value === value) || this.categories[0]).label
    },

    async submit () {
      if (!this.valid || this.sending) return
      this.sending = true
      this.error = ''
      const entry = {
        category: this.category,
        name: this.name.trim(),
        message: this.message.trim()
      }
      const sent = await this.send(entry)
      this.sending = false
      if (!sent) {
        this.error = t("Ton feedback n'a pas pu être envoyé (serveur indisponible). Réessaie dans un instant.")
        return
      }
      const history = store.get('feedbacks', [])
      history.push({ ...entry, date: new Date().toISOString() })
      store.set('feedbacks', history.slice(-50))
      this.last = { ...entry, categoryLabel: this.categoryLabel(entry.category) }
      this.step = 'confirm'
    },

    async send (entry) {
      try {
        const response = await fetch('/api/feedbacks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entry)
        })
        return response.ok
      } catch {
        return false
      }
    },

    again () {
      this.step = 'form'
      this.last = null
      this.error = ''
      this.category = 'idee'
      this.name = ''
      this.message = ''
    }
  }
}
