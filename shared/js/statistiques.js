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

    get statsMatieres () {
      const parMatiere = new Map()
      const entreePour = (matiere) => {
        const cle = matiere || 'Sans matière'
        if (!parMatiere.has(cle)) {
          parMatiere.set(cle, { id: cle, secondes: 0, reponses: 0, bonnes: 0, chapitres: new Map() })
        }
        return parMatiere.get(cle)
      }

      const matieresProgres = this.progres.matieres || {}
      for (const [matiere, stats] of Object.entries(matieresProgres)) {
        const entree = entreePour(matiere)
        entree.secondes += stats.secondes || 0
        entree.reponses += stats.reponses || 0
        entree.bonnes += stats.bonnes || 0
      }

      const data = store.get('flashcards', { decks: [], cards: [] })
      const decks = data.decks || []
      const parId = new Map(decks.map(deck => [deck.id, deck]))
      for (const card of data.cards || []) {
        const deck = parId.get(card.deckId)
        const matiere = deck ? sujetDeDeck(deck, parId) : (card.subject || 'Sans matière')
        const chapitre = deck ? chapitreDeDeck(deck, parId) : 'Sans matière'
        const entree = entreePour(matiere)
        let info = entree.chapitres.get(chapitre)
        if (!info) {
          info = { id: chapitre, nom: chapitre, maitrisees: 0, total: 0 }
          entree.chapitres.set(chapitre, info)
        }
        info.total++
        if ((card.interval || 0) >= 4) info.maitrisees++
      }

      return [...parMatiere.values()]
        .filter(matiere => matiere.secondes > 0 || matiere.reponses > 0 || matiere.chapitres.size > 0)
        .map(matiere => {
          const chapitres = [...matiere.chapitres.values()]
            .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))
            .map(chapitre => ({
              ...chapitre,
              pourcentage: chapitre.total ? Math.round(chapitre.maitrisees * 100 / chapitre.total) : 0
            }))
          const totalCartes = chapitres.reduce((total, chapitre) => total + chapitre.total, 0)
          const cartesMaitrisees = chapitres.reduce((total, chapitre) => total + chapitre.maitrisees, 0)
          const taux = matiere.reponses ? Math.round(matiere.bonnes * 100 / matiere.reponses) : null
          return {
            id: matiere.id,
            label: matiere.id === 'Sans matière' ? t('Sans matière') : subjectLabel(matiere.id),
            secondes: matiere.secondes,
            tempsTexte: formaterDuree(matiere.secondes),
            reponses: matiere.reponses,
            bonnes: matiere.bonnes,
            taux,
            tauxTexte: taux === null ? '—' : taux + ' %',
            reponsesTexte: matiere.reponses ? matiere.bonnes + ' / ' + matiere.reponses : t('Aucune réponse'),
            totalCartes,
            cartesMaitrisees,
            chapitres
          }
        })
        .sort((a, b) => {
          if (a.id === 'Sans matière') return 1
          if (b.id === 'Sans matière') return -1
          return a.label.localeCompare(b.label, 'fr')
        })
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
