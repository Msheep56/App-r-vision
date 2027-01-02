// Planificateur de révision : construit un programme détaillé par jour.
function planificateur () {
  const saved = store.get('planning', {})
  const activitesSauvees = saved.activities || {}
  const minutesSauvees = Number(saved.dailyMinutes)
  return {
    subjects: STUDY_SUBJECTS,
    examDate: saved.examDate || '',
    selected: Array.isArray(saved.selected) ? saved.selected.filter(s => STUDY_SUBJECTS.includes(s)) : [],
    dailyMinutes: Number.isFinite(minutesSauvees) ? Math.min(240, Math.max(25, Math.round(minutesSauvees / 5) * 5)) : 45,
    activites: {
      cours: activitesSauvees.cours !== false,
      flashcards: activitesSauvees.flashcards !== false,
      fiches: activitesSauvees.fiches !== false,
      quiz: activitesSauvees.quiz !== false
    },
    plan: [],
    error: '',

    init () {
      if (this.examDate && this.selected.length) this.generate()
    },

    save () {
      store.set('planning', {
        examDate: this.examDate,
        selected: this.selected,
        dailyMinutes: this.dailyMinutes,
        activities: { ...this.activites }
      })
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

    normaliserTemps () {
      const valeur = Number(this.dailyMinutes)
      this.dailyMinutes = Number.isFinite(valeur)
        ? Math.min(240, Math.max(25, Math.round(valeur / 5) * 5))
        : 45
      this.save()
    },

    choisirTemps (valeur) {
      this.dailyMinutes = valeur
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

    get joursAvantExamen () {
      if (!this.examDate) return 0
      const exam = this.parseDate(this.examDate)
      const today = this.todayDate()
      if (isNaN(exam.getTime()) || exam <= today) return 0
      return Math.round((exam - today) / 864e5)
    },

    get recommandation () {
      const jours = this.joursAvantExamen
      const nbMatières = this.selected.length
      if (!jours || !nbMatières) {
        return {
          minutes: 45,
          texte: LANG === 'en'
            ? 'For optimal learning, aim for about 45 minutes per day (1 to 2 Pomodoro sessions), spread over several days rather than everything the day before.'
            : "Pour un apprentissage optimal, vise environ 45 min par jour (1 à 2 sessions Pomodoro), réparties sur plusieurs jours plutôt que tout la veille."
        }
      }
      const brut = Math.ceil((nbMatières * 90) / jours / 5) * 5
      const minutes = Math.max(25, Math.min(120, brut))
      let texte
      if (LANG === 'en') {
        if (brut > 120) {
          texte = 'Your exam is close: aim for up to 2 hours per day maximum, prioritising flashcards and exam-mode quizzes, with regular breaks.'
        } else if (minutes <= 30) {
          texte = 'Recommended workload: about ' + minutes + ' minutes per day (1 Pomodoro session), spread regularly until the exam.'
        } else {
          texte = 'Recommended workload: about ' + minutes + ' minutes per day, split into Pomodoro sessions (25/5), with active recall (flashcards and quizzes).'
        }
      } else if (brut > 120) {
        texte = "Ton examen est proche : vise jusqu'à 2 h par jour maximum, en priorisant les flashcards et les quiz en mode examen, avec des pauses régulières."
      } else if (minutes <= 30) {
        texte = 'Charge recommandée : environ ' + minutes + ' min par jour (1 session Pomodoro), à répartir régulièrement jusqu\'à l\'examen.'
      } else {
        texte = 'Charge recommandée : environ ' + minutes + ' min par jour, en sessions Pomodoro (25/5), avec du rappel actif (flashcards et quiz).'
      }
      return { minutes, texte }
    },

    appliquerRecommandation () {
      this.dailyMinutes = this.recommandation.minutes
      this.save()
    },

    ressourcesParMatiere () {
      const map = new Map()
      const obtenir = (matiere) => {
        const cle = matiere || 'Sans matière'
        if (!map.has(cle)) map.set(cle, { cartes: 0, fiches: 0, chapitres: new Set() })
        return map.get(cle)
      }

      const flashcards = store.get('flashcards', { decks: [], cards: [] })
      const decks = flashcards.decks || []
      const parId = new Map(decks.map(deck => [deck.id, deck]))
      for (const card of flashcards.cards || []) {
        const deck = parId.get(card.deckId)
        const matiere = deck ? sujetDeDeck(deck, parId) : (card.subject || 'Sans matière')
        const entree = obtenir(matiere)
        entree.cartes++
        if (deck) entree.chapitres.add(chapitreDeDeck(deck, parId))
      }
      if (typeof PRELOADED_DECKS !== 'undefined' && !flashcards.presets) {
        for (const deck of PRELOADED_DECKS) {
          const matiere = deck.subject || deck.name || 'Sans matière'
          const entree = obtenir(matiere)
          const ajouter = (cards, chapitre) => (cards || []).forEach(() => {
            entree.cartes++
            if (chapitre) entree.chapitres.add(chapitre)
          })
          if (deck.cards) ajouter(deck.cards, deck.name)
          ;(deck.subdecks || []).forEach(sub => ajouter(sub.cards, sub.name))
        }
      }

      const fiches = store.get('fiches', { sheets: [] })
      for (const sheet of fiches.sheets || []) {
        obtenir(sheet.subject || 'Sans matière').fiches++
      }
      if (typeof PRELOADED_SHEETS !== 'undefined' && !fiches.sheetsVersion) {
        for (const sheet of PRELOADED_SHEETS) {
          obtenir(sheet.subject || 'Sans matière').fiches++
        }
      }
      return map
    },

    get ressourcesSelectionTexte () {
      if (!this.selected.length) return ''
      const ressources = this.ressourcesParMatiere()
      let cartes = 0
      let fiches = 0
      const chapitres = new Set()
      for (const matiere of this.selected) {
        const res = ressources.get(matiere)
        if (!res) continue
        cartes += res.cartes
        fiches += res.fiches
        res.chapitres.forEach(chapitre => chapitres.add(matiere + '||' + chapitre))
      }
      if (LANG === 'en') {
        return 'Available resources for your selection: ' + cartes + ' card' + (cartes > 1 ? 's' : '') + ', ' + fiches + ' sheet' + (fiches > 1 ? 's' : '') + (chapitres.size ? ' (' + chapitres.size + ' chapter' + (chapitres.size > 1 ? 's' : '') + ')' : '') + '.'
      }
      return 'Ressources disponibles pour ta sélection : ' + cartes + ' carte' + (cartes > 1 ? 's' : '') + ', ' + fiches + ' fiche' + (fiches > 1 ? 's' : '') + (chapitres.size ? ' (' + chapitres.size + ' chapitre' + (chapitres.size > 1 ? 's' : '') + ')' : '') + '.'
    },

    tachesPourMatiere (matiere, ressources) {
      const label = subjectLabel(matiere)
      const res = ressources.get(matiere) || { cartes: 0, fiches: 0, chapitres: new Set() }
      const taches = []
      if (this.activites.cours) {
        taches.push({
          type: 'cours',
          matiere,
          duree: 25,
          titre: LANG === 'en' ? 'Reread the lesson (Pomodoro 25/5 session)' : 'Relire le cours (session Pomodoro 25/5)',
          detail: label
        })
      }
      if (this.activites.flashcards) {
        let detail = label
        if (res.cartes) {
          detail += LANG === 'en'
            ? ' · ' + res.cartes + ' card' + (res.cartes > 1 ? 's' : '') + (res.chapitres.size ? ' · ' + res.chapitres.size + ' chapter' + (res.chapitres.size > 1 ? 's' : '') : '')
            : ' · ' + res.cartes + ' carte' + (res.cartes > 1 ? 's' : '') + (res.chapitres.size ? ' · ' + res.chapitres.size + ' chapitre' + (res.chapitres.size > 1 ? 's' : '') : '')
        } else {
          detail += LANG === 'en' ? ' · no cards yet' : " · aucune carte pour l'instant"
        }
        taches.push({
          type: 'flashcards',
          matiere,
          duree: 15,
          titre: LANG === 'en' ? 'Review all the relevant flashcards' : 'Réviser toutes les flashcards concernées',
          detail
        })
      }
      if (this.activites.fiches) {
        const detail = label + (res.fiches
          ? (LANG === 'en' ? ' · ' + res.fiches + ' sheet' + (res.fiches > 1 ? 's' : '') : ' · ' + res.fiches + ' fiche' + (res.fiches > 1 ? 's' : ''))
          : (LANG === 'en' ? ' · no sheets yet' : " · aucune fiche pour l'instant"))
        taches.push({
          type: 'fiches',
          matiere,
          duree: 15,
          titre: LANG === 'en' ? 'Reread the relevant revision sheets' : 'Relire les fiches de révision concernées',
          detail
        })
      }
      if (this.activites.quiz) {
        const dispo = res.cartes + res.fiches
        const detail = label + (dispo
          ? (LANG === 'en' ? ' · ' + dispo + ' question source' + (dispo > 1 ? 's' : '') : ' · ' + dispo + ' question' + (dispo > 1 ? 's' : '') + ' disponible' + (dispo > 1 ? 's' : ''))
          : (LANG === 'en' ? ' · no content yet' : " · aucun contenu pour l'instant"))
        taches.push({
          type: 'quiz',
          matiere,
          duree: 20,
          titre: LANG === 'en' ? 'Take an exam-mode quiz on the relevant chapters' : 'Faire un quiz en mode examen sur les chapitres concernés',
          detail
        })
      }
      return taches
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
      if (!this.activites.cours && !this.activites.flashcards && !this.activites.fiches && !this.activites.quiz) {
        this.error = t('Choisis au moins une activité.')
        return
      }

      const minutes = Number(this.dailyMinutes)
      const daily = Number.isFinite(minutes)
        ? Math.min(240, Math.max(25, Math.round(minutes / 5) * 5))
        : 45
      this.dailyMinutes = daily

      const ressources = this.ressourcesParMatiere()
      const tachesParMatiere = new Map()
      const listePour = (matiere) => {
        if (!tachesParMatiere.has(matiere)) tachesParMatiere.set(matiere, this.tachesPourMatiere(matiere, ressources))
        return tachesParMatiere.get(matiere)
      }

      let indexMatiere = 0
      let listeCourante = []
      let indexTache = 0
      const tacheSuivante = () => {
        while (indexTache >= listeCourante.length) {
          const matiere = this.selected[indexMatiere % this.selected.length]
          indexMatiere++
          listeCourante = listePour(matiere)
          indexTache = 0
        }
        return listeCourante[indexTache++]
      }

      let suivante = tacheSuivante()
      const plan = []
      const day = new Date(today)
      while (day < exam) {
        const taches = []
        let total = 0
        while (total === 0 || total + suivante.duree <= daily) {
          taches.push(suivante)
          total += suivante.duree
          suivante = tacheSuivante()
        }
        const matieres = []
        for (const tache of taches) {
          if (!matieres.includes(tache.matiere)) matieres.push(tache.matiere)
        }
        plan.push({ date: this.dayKey(day), matieres, taches, totalMinutes: total })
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

    formatDayLong (key) {
      const date = this.parseDate(key)
      if (isNaN(date.getTime())) return ''
      return date.toLocaleDateString(LANG === 'en' ? 'en-GB' : 'fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
    },

    iconeTache (type) {
      return { cours: '⏱️', flashcards: '🃏', fiches: '📝', quiz: '🎯' }[type] || '•'
    },

    get daysLabel () {
      const n = this.plan.length
      if (LANG === 'en') return n + ' revision day' + (n > 1 ? 's' : '') + ' before the exam'
      return n + ' jour' + (n > 1 ? 's' : '') + " de révision avant l'examen"
    }
  }
}
