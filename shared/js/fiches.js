// Fiches de révision : titres, matières et contenus libres, stockés sur l'appareil.
// Sheets: { id, title, subject, content, updated }.
const SUBJECTS = [
  'Français',
  'Mathématiques',
  'Histoire-Géographie',
  'EMC',
  'Philosophie',
  'Anglais',
  'Espagnol',
  'Allemand',
  'Italien',
  'Latin',
  'Grec ancien',
  'SVT',
  'Physique-Chimie',
  'Sciences de l\'ingénieur',
  'Enseignement scientifique',
  'SNT',
  'NSI / Informatique',
  'Technologie',
  'SES',
  'Économie',
  'Droit',
  'Arts plastiques',
  'Éducation musicale',
  'EPS',
  'Culture générale',
  'Autre'
]

function fiches () {
  return {
    data: store.get('fiches', { sheets: [] }),
    mode: 'list', // list | edit | read
    currentId: null,
    search: '',
    openGroups: {},
    form: { id: null, title: '', subject: '', content: '' },
    imageOpen: false,
    imageUrl: '',
    selfTest: false,
    reveler: false,
    importMessage: '',

    init () {
      if (!this.data.sheets) this.data.sheets = []
      // Version payante : ajoute les fiches préremplies sans toucher aux fiches de l'utilisateur.
      const PRELOADED_SHEETS_VERSION = 10
      if (typeof PRELOADED_SHEETS !== 'undefined' && (this.data.sheetsVersion || 0) < PRELOADED_SHEETS_VERSION) {
        const base = Date.now()
        const userSheets = this.data.sheets.filter(s => !s.preset)
        const presets = PRELOADED_SHEETS.map((sheet, i) => ({
          id: base + i,
          title: sheet.title,
          subject: sheet.subject,
          level: sheet.level || 'college',
          year: sheet.year || '',
          content: sheet.content,
          updated: base - i,
          preset: true
        }))
        this.data.sheets = userSheets.concat(presets)
        this.data.sheetsVersion = PRELOADED_SHEETS_VERSION
      }
      Alpine.effect(() => store.set('fiches', this.data))
    },

    get sheets () {
      const q = this.search.trim().toLowerCase()
      return [...this.data.sheets]
        .filter(s => !q ||
          s.title.toLowerCase().includes(q) ||
          (s.subject || '').toLowerCase().includes(q) ||
          s.content.toLowerCase().includes(q))
        .sort((a, b) => {
          const sa = a.subject || ''
          const sb = b.subject || ''
          if (!sa !== !sb) return sa ? -1 : 1
          return sa.localeCompare(sb, 'fr') || (b.updated || 0) - (a.updated || 0)
        })
    },

    get userSheets () { return this.sheets.filter(s => !s.preset) },
    get presetSheets () { return this.sheets.filter(s => s.preset && matchesFilter(s.level, s.year)) },
    get groups () { return this.groupBySubject(this.sheets) },
    get userGroups () { return this.groupBySubject(this.userSheets) },
    get presetGroups () { return this.groupBySubject(this.presetSheets) },
    get presetLevels () {
      return [
        { key: 'college', label: 'Collège' },
        { key: 'lycee', label: 'Lycée' }
      ].map(level => ({
        key: level.key,
        label: level.label,
        groups: this.groupBySubject(this.presetSheets.filter(sheet => (sheet.level || 'college') === level.key))
      })).filter(level => level.groups.length)
    },
    get current () { return this.data.sheets.find(s => s.id === this.currentId) },

    get subjectChoices () {
      const list = [...SUBJECTS]
      if (this.form.subject && !list.includes(this.form.subject)) list.unshift(this.form.subject)
      return list
    },


    groupBySubject (list) {
      const groups = new Map()
      for (const sheet of list) {
        const subject = sheet.subject || ''
        if (!groups.has(subject)) groups.set(subject, [])
        groups.get(subject).push(sheet)
      }
      const order = ['Mathématiques', 'Français', 'Histoire-Géographie', 'Anglais', 'SVT', 'Physique-Chimie', 'EMC', 'SES', 'Philosophie', 'SNT', 'Espagnol']
      return [...groups.entries()]
        .map(([subject, sheets]) => ({ subject, sheets }))
        .sort((a, b) => {
          if (!a.subject !== !b.subject) return a.subject ? -1 : 1
          const ia = order.indexOf(a.subject)
          const ib = order.indexOf(b.subject)
          if (ia !== -1 || ib !== -1) return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib)
          return a.subject.localeCompare(b.subject, 'fr')
        })
    },

    toggleGroup (section, subject) {
      const key = section + '|' + (subject || '')
      this.openGroups = { ...this.openGroups, [key]: !this.openGroups[key] }
    },

    isGroupOpen (section, subject) {
      if (this.search.trim()) return true
      return !!this.openGroups[section + '|' + (subject || '')]
    },

    date (ts) { return new Date(ts).toLocaleDateString(LANG === 'en' ? 'en-GB' : 'fr-FR') },
    subjectLabel (subject) {
      if (LANG !== 'en') return subject
      return {"Français":"French","Mathématiques":"Mathematics","Histoire-Géographie":"History-Geography","EMC":"Civic education","Philosophie":"Philosophy","Anglais":"English","Espagnol":"Spanish","Allemand":"German","Italien":"Italian","Latin":"Latin","Grec ancien":"Ancient Greek","SVT":"Biology-Geology","Physique-Chimie":"Physics-Chemistry","Sciences de l'ingénieur":"Engineering science","Enseignement scientifique":"Scientific education","SNT":"Digital sciences","NSI / Informatique":"Computer science","Technologie":"Technology","SES":"Economics-Sociology","Économie":"Economics","Droit":"Law","Arts plastiques":"Visual arts","Éducation musicale":"Music","EPS":"PE","Culture générale":"General knowledge","Autre":"Other"}[subject] || subject
    },


    excerpt (sheet) {
      const text = sheet.content
        .replace(/!\[[^\]]*\]\([^)]*\)/g, ' [image] ')
        .replace(/\s+/g, ' ')
        .trim()
      return text.length > 120 ? text.slice(0, 120) + '…' : text
    },

    // Images in content use the markdown syntax ![description](https://...).
    contentBlocks (content) {
      const blocks = []
      const re = /!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g
      let last = 0
      let match
      while ((match = re.exec(content))) {
        const text = content.slice(last, match.index).trim()
        if (text) blocks.push({ type: 'text', value: text })
        blocks.push({ type: 'image', src: match[2], alt: match[1] || 'image' })
        last = re.lastIndex
      }
      const rest = content.slice(last).trim()
      if (rest) blocks.push({ type: 'text', value: rest })
      return blocks
    },

    // --- Navigation ---

    insertImage () {
      const url = this.imageUrl.trim()
      if (!/^https?:\/\/\S+$/.test(url)) return
      this.form.content = (this.form.content.trimEnd() + '\n\n![image](' + url + ')\n').trimStart()
      this.imageUrl = ''
      this.imageOpen = false
    },

    create () {
      this.form = { id: null, title: '', subject: '', content: '' }
      this.imageOpen = false
      this.mode = 'edit'
      window.scrollTo(0, 0)
      this.$nextTick(() => this.$refs.title.focus())
    },

    open (sheet) {
      this.currentId = sheet.id
      this.mode = 'read'
      this.selfTest = false
      this.reveler = false
      window.scrollTo(0, 0)
    },

    // --- Mode « je me teste » ---

    demarrerTest () {
      this.selfTest = true
      this.reveler = false
    },

    afficherReponse () {
      this.reveler = true
    },

    masquerReponse () {
      this.reveler = false
    },

    quitterTest () {
      this.selfTest = false
      this.reveler = false
    },

    // --- Import / export des fiches personnelles ---

    exporterFichesJson () {
      const sheets = this.userSheets.map(s => ({ title: s.title, subject: s.subject || '', content: s.content }))
      telechargerFichier('majormind-fiches.json', JSON.stringify({ type: 'majormind-fiches', version: 1, sheets }, null, 2), 'application/json')
      this.importMessage = LANG === 'en' ? 'Sheets exported as JSON.' : 'Fiches exportées en JSON.'
    },

    exporterFichesCsv () {
      const lignes = [['titre', 'matiere', 'contenu']]
      for (const sheet of this.userSheets) lignes.push([sheet.title, sheet.subject || '', sheet.content])
      telechargerFichier('majormind-fiches.csv', '\uFEFF' + csvDepuisLignes(lignes), 'text/csv;charset=utf-8')
      this.importMessage = LANG === 'en' ? 'Sheets exported as CSV.' : 'Fiches exportées en CSV.'
    },

    importerFichesJson (texte) {
      const data = JSON.parse(texte)
      const sheets = Array.isArray(data) ? data : (data && Array.isArray(data.sheets) ? data.sheets : null)
      if (!sheets) throw new Error('format')
      const base = Date.now()
      let ajoutes = 0
      for (const sheet of sheets) {
        if (!sheet || typeof sheet.title !== 'string' || typeof sheet.content !== 'string') continue
        if (!sheet.title.trim() || !sheet.content.trim()) continue
        this.data.sheets.push({
          id: base + (ajoutes++),
          title: sheet.title.trim(),
          subject: typeof sheet.subject === 'string' ? sheet.subject.trim() : '',
          content: sheet.content,
          updated: Date.now() + ajoutes
        })
      }
      if (!ajoutes) throw new Error('format')
      return ajoutes
    },

    importerFichesCsv (texte) {
      const lignes = lignesDepuisCsv(texte)
      if (!lignes.length) throw new Error('format')
      const entete = lignes[0].map(v => v.trim().toLowerCase())
      const trouver = (noms) => entete.findIndex(h => noms.includes(h))
      let iTitre = trouver(['titre', 'title'])
      let iMatiere = trouver(['matiere', 'matière', 'subject'])
      let iContenu = trouver(['contenu', 'content', 'texte'])
      let debut = 1
      if (iTitre === -1 || iContenu === -1) {
        iTitre = 0
        iMatiere = 1
        iContenu = 2
        debut = 0
      }
      const base = Date.now()
      let ajoutes = 0
      for (let i = debut; i < lignes.length; i++) {
        const ligne = lignes[i]
        const titre = (ligne[iTitre] || '').trim()
        const matiere = iMatiere >= 0 ? (ligne[iMatiere] || '').trim() : ''
        const contenu = (ligne[iContenu] || '').trim()
        if (!titre || !contenu) continue
        this.data.sheets.push({ id: base + (ajoutes++), title: titre, subject: matiere, content: contenu, updated: Date.now() + ajoutes })
      }
      if (!ajoutes) throw new Error('format')
      return ajoutes
    },

    async importerFiches (event) {
      const input = event.target
      const file = input.files && input.files[0]
      if (!file) return
      try {
        const texte = await file.text()
        const ajoutes = file.name.toLowerCase().endsWith('.json') ? this.importerFichesJson(texte) : this.importerFichesCsv(texte)
        this.importMessage = LANG === 'en' ? ajoutes + ' sheet(s) imported.' : ajoutes + ' fiche(s) importée(s).'
      } catch {
        this.importMessage = LANG === 'en' ? 'Could not read this file. Check its format.' : 'Impossible de lire ce fichier. Vérifie son format.'
      }
      input.value = ''
    },

    edit (sheet) {
      this.form = { id: sheet.id, title: sheet.title, subject: sheet.subject || '', content: sheet.content }
      this.imageOpen = false
      this.selfTest = false
      this.reveler = false
      this.currentId = sheet.id
      this.mode = 'edit'
      window.scrollTo(0, 0)
      this.$nextTick(() => this.$refs.title.focus())
    },

    cancel () {
      this.imageOpen = false
      if (this.form.id !== null && this.currentId) this.mode = 'read'
      else {
        this.form = { id: null, title: '', subject: '', content: '' }
        this.mode = 'list'
      }
    },

    back () {
      this.currentId = null
      this.selfTest = false
      this.reveler = false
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
      if (!confirm(LANG === 'en' ? 'Delete sheet “' + sheet.title + '”?' : 'Supprimer la fiche « ' + sheet.title + ' » ?')) return
      this.data.sheets = this.data.sheets.filter(s => s.id !== sheet.id)
      if (this.currentId === sheet.id) this.currentId = null
      if (this.form.id === sheet.id) this.form = { id: null, title: '', subject: '', content: '' }
      this.mode = 'list'
    }
  }
}
