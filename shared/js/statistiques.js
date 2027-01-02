// Statistiques simples : cartes maîtrisées, série de jours, temps et graphique sur 7 jours.
function statistiques () {
  return {
    get progres () { return chargerProgres() },
    get days () { return this.progres.days || {} },

    get cartes () {
      const data = store.get('flashcards', { decks: [], cards: [] })
      return data.cards || []
    },
    get totalCartes () { return this.cartes.length },
    get cartesMaitrisees () { return this.cartes.filter(c => (c.interval || 0) >= 4).length },

    get serie () { return progresSerie(this.progres) },

    get badges () {
      const obtenus = new Set(badgesObtenus())
      return BADGES.map(badge => ({ ...badge, obtenu: obtenus.has(badge.id) }))
    },

    get totalSecondes () {
      return Object.values(this.days).reduce((total, jour) => total + (jour.secondes || 0), 0)
    },
    get tempsTotalTexte () { return formaterDuree(this.totalSecondes) },
    get tempsAujourdhuiTexte () {
      const jour = this.days[progresJourKey()] || {}
      return formaterDuree(jour.secondes || 0)
    },
    get revisesAujourdhui () {
      return (this.days[progresJourKey()] || {}).cartes || 0
    },

    get septJours () {
      const locale = LANG === 'en' ? 'en-GB' : 'fr-FR'
      const aujourdhui = new Date()
      const cles = []
      for (let i = 6; i >= 0; i--) {
        const date = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate() - i, 12)
        cles.push({ date, key: progresJourKey(date) })
      }
      const max = Math.max(1, ...cles.map(c => (this.days[c.key] || {}).secondes || 0))
      return cles.map(({ date, key }) => {
        const secondes = (this.days[key] || {}).secondes || 0
        return {
          key,
          label: date.toLocaleDateString(locale, { weekday: 'short' }),
          titre: date.toLocaleDateString(locale, { day: 'numeric', month: 'long' }),
          secondes,
          minutes: Math.round(secondes / 60),
          hauteur: secondes ? Math.max(8, Math.round(secondes / max * 100)) : 0
        }
      })
    }
  }
}
