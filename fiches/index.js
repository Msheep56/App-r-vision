// Fiches de révision : titres, matières et contenus libres, stockés sur l'appareil.
// Sheets: { id, title, subject, content, updated }.
function fiches () {
  return {
    data: store.get('fiches', { sheets: [] }),
    mode: 'list', // list | edit | read
    currentId: null,
    search: '',
    form: { id: null, title: '', subject: '', content: '' },

    init () {
      if (!this.data.sheets) this.data.sheets = []
      Alpine.effect(() => store.set('fiches', this.data))
    },

    get sheets () {
      const q = this.search.trim().toLowerCase()
      return [...this.data.sheets]
        .filter(s => !q ||
          s.title.toLowerCase().includes(q) ||
          (s.subject || '').toLowerCase().includes(q) ||
          s.content.toLowerCase().includes(q))
        .sort((a, b) => (b.updated || 0) - (a.updated || 0))
    },

    get current () { return this.data.sheets.find(s => s.id === this.currentId) },

    date (ts) { return new Date(ts).toLocaleDateString('fr-FR') },

    excerpt (sheet) {
      const text = sheet.content.replace(/\s+/g, ' ').trim()
      return text.length > 120 ? text.slice(0, 120) + '…' : text
    },

    // --- Navigation ---

    create () {
      this.form = { id: null, title: '', subject: '', content: '' }
      this.mode = 'edit'
      window.scrollTo(0, 0)
      this.$nextTick(() => this.$refs.title.focus())
    },

    open (sheet) {
      this.currentId = sheet.id
      this.mode = 'read'
      window.scrollTo(0, 0)
    },

    edit (sheet) {
      this.form = { id: sheet.id, title: sheet.title, subject: sheet.subject || '', content: sheet.content }
      this.currentId = sheet.id
      this.mode = 'edit'
      window.scrollTo(0, 0)
      this.$nextTick(() => this.$refs.title.focus())
    },

    cancel () {
      if (this.form.id !== null && this.currentId) this.mode = 'read'
      else {
        this.form = { id: null, title: '', subject: '', content: '' }
        this.mode = 'list'
      }
    },

    back () {
      this.currentId = null
      this.mode = 'list'
    },

    // --- Enregistrement ---

    save () {
      const title = this.form.title.trim()
      const subject = this.form.subject.trim()
      const content = this.form.content.trim()
      if (!title || !content) return

      if (this.form.id !== null) {
        const sheet = this.data.sheets.find(s => s.id === this.form.id)
        if (sheet) Object.assign(sheet, { title, subject, content, updated: Date.now() })
      } else {
        const sheet = { id: Date.now(), title, subject, content, updated: Date.now() }
        this.data.sheets.push(sheet)
        this.currentId = sheet.id
      }
      this.mode = 'read'
      document.activeElement.blur() // closes the phone keyboard
      window.scrollTo(0, 0)
    },

    remove (sheet) {
      if (!confirm('Supprimer la fiche « ' + sheet.title + ' » ?')) return
      this.data.sheets = this.data.sheets.filter(s => s.id !== sheet.id)
      if (this.currentId === sheet.id) this.currentId = null
      if (this.form.id === sheet.id) this.form = { id: null, title: '', subject: '', content: '' }
      this.mode = 'list'
    }
  }
}
