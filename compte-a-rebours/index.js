// Compte à rebours et Pomodoro : s'arrêtent quand l'application passe en arrière-plan.
const DEFAULT_MINUTES = 25
const DEFAULT_TRAVAIL = 25
const DEFAULT_PAUSE = 5

function compteARebours () {
  const saved = store.get('compte-a-rebours', {})
  const duration = saved.duration || DEFAULT_MINUTES
  const travailMinutes = Number(saved.travailMinutes) >= 1 ? Math.min(180, Math.round(saved.travailMinutes)) : DEFAULT_TRAVAIL
  const pauseMinutes = Number(saved.pauseMinutes) >= 1 ? Math.min(60, Math.round(saved.pauseMinutes)) : DEFAULT_PAUSE
  const mode = saved.mode === 'pomodoro' ? 'pomodoro' : 'countdown'
  const phase = saved.phase === 'break' ? 'break' : 'work'
  const travailMs = travailMinutes * 60000
  const pauseMs = pauseMinutes * 60000
  let initialRemaining
  if (mode === 'pomodoro') {
    initialRemaining = typeof saved.pomodoroRemaining === 'number' ? saved.pomodoroRemaining : (phase === 'break' ? pauseMs : travailMs)
  } else {
    initialRemaining = typeof saved.remaining === 'number' ? saved.remaining : duration * 60000
  }
  return {
    duration,
    travailMinutes,
    pauseMinutes,
    mode,
    phase,
    remaining: initialRemaining,
    running: false,
    endsAt: 0,
    intervalId: null,
    notice: '',
    audioCtx: null,
    restantAuDepart: initialRemaining,
    stats: store.get('pomodoro-stats', { days: {} }),

    init () {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.stop()
      })
      window.addEventListener('pagehide', () => this.stop())
    },

    get total () {
      if (this.mode === 'pomodoro') return this.phase === 'work' ? this.travailMinutes * 60000 : this.pauseMinutes * 60000
      return this.duration * 60000
    },

    get display () {
      let s = Math.ceil(this.remaining / 1000)
      const h = Math.floor(s / 3600)
      const m = Math.floor((s % 3600) / 60)
      s = s % 60
      const pad = n => String(n).padStart(2, '0')
      return h ? h + ':' + pad(m) + ':' + pad(s) : pad(m) + ':' + pad(s)
    },

    get progress () {
      if (!this.total) return 0
      return Math.min(100, Math.max(0, (1 - this.remaining / this.total) * 100))
    },

    get todayKey () {
      const d = new Date()
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
    },

    get todayStats () {
      return (this.stats.days && this.stats.days[this.todayKey]) || { sessions: 0, minutes: 0 }
    },

    get totalStats () {
      return Object.values(this.stats.days || {}).reduce((total, day) => ({
        sessions: total.sessions + (day.sessions || 0),
        minutes: total.minutes + (day.minutes || 0)
      }), { sessions: 0, minutes: 0 })
    },

    formatMinutes (minutes) {
      if (minutes < 60) return minutes + ' min'
      const h = Math.floor(minutes / 60)
      const m = minutes % 60
      return h + ' h' + (m ? ' ' + m + ' min' : '')
    },

    sessionWord (n) {
      return n > 1 ? 'sessions' : 'session'
    },

    todayLine () {
      const s = this.todayStats.sessions
      if (!s) return t("Aucune session terminée pour l'instant.")
      return s + ' ' + this.sessionWord(s) + ' · ' + this.formatMinutes(this.todayStats.minutes)
    },

    totalLine () {
      const s = this.totalStats.sessions
      if (!s) return '—'
      return s + ' ' + this.sessionWord(s) + ' · ' + this.formatMinutes(this.totalStats.minutes)
    },

    // --- Sonnerie et vibration ---

    preparerSon () {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return
      try {
        if (!this.audioCtx) this.audioCtx = new AudioCtx()
        if (this.audioCtx.state === 'suspended') this.audioCtx.resume().catch(() => {})
      } catch {
        this.audioCtx = null
      }
    },

    sonner () {
      this.preparerSon()
      try {
        const ctx = this.audioCtx
        if (ctx) {
          const now = ctx.currentTime
          ;[0, 0.22, 0.44].forEach((delai) => {
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()
            osc.type = 'sine'
            osc.frequency.value = 880
            gain.gain.setValueAtTime(0.0001, now + delai)
            gain.gain.exponentialRampToValueAtTime(0.25, now + delai + 0.02)
            gain.gain.exponentialRampToValueAtTime(0.0001, now + delai + 0.2)
            osc.connect(gain)
            gain.connect(ctx.destination)
            osc.start(now + delai)
            osc.stop(now + delai + 0.22)
          })
        }
      } catch {
        // Pas de son disponible : la vibration suffit.
      }
      if (navigator.vibrate) {
        try { navigator.vibrate([200, 100, 200]) } catch {}
      }
    },

    // --- Temps de révision (onglet Statistiques) ---

    enregistrerTempsEcoule () {
      if (this.mode !== 'countdown') return
      const ecoule = Math.floor((this.restantAuDepart - this.remaining) / 1000)
      if (ecoule > 0) {
        enregistrerActivite('secondes', ecoule)
        this.restantAuDepart = this.remaining
      }
    },

    start () {
      if (this.running) return
      if (this.remaining <= 0) this.remaining = this.total
      this.notice = ''
      this.preparerSon()
      this.restantAuDepart = this.remaining
      this.endsAt = Date.now() + this.remaining
      this.running = true
      this.intervalId = setInterval(() => this.tick(), 100)
    },

    tick () {
      this.remaining = Math.max(0, this.endsAt - Date.now())
      if (this.remaining > 0) return
      if (this.mode !== 'pomodoro') {
        this.enregistrerTempsEcoule()
        clearInterval(this.intervalId)
        this.intervalId = null
        this.running = false
        this.sonner()
        this.save()
        return
      }
      if (this.phase === 'work') {
        this.recordSession(this.travailMinutes)
        this.phase = 'break'
        this.remaining = this.pauseMinutes * 60000
        this.notice = t('Travail terminé, place à la pause !')
        this.endsAt = Date.now() + this.remaining
        this.sonner()
        this.save()
      } else {
        clearInterval(this.intervalId)
        this.intervalId = null
        this.phase = 'work'
        this.remaining = this.travailMinutes * 60000
        this.running = false
        this.notice = t('Pause terminée, prêt pour un nouveau cycle.')
        this.sonner()
        this.save()
      }
    },

    recordSession (minutes) {
      const key = this.todayKey
      const days = { ...(this.stats.days || {}) }
      const day = { ...(days[key] || { sessions: 0, minutes: 0 }) }
      day.sessions += 1
      day.minutes += minutes
      days[key] = day
      this.stats = { days }
      store.set('pomodoro-stats', this.stats)
      enregistrerActivite('secondes', minutes * 60)
    },

    stop () {
      if (!this.running) return
      clearInterval(this.intervalId)
      this.intervalId = null
      this.remaining = Math.max(0, this.endsAt - Date.now())
      this.running = false
      this.enregistrerTempsEcoule()
      this.save()
    },

    reset () {
      this.stop()
      this.remaining = this.total
      this.restantAuDepart = this.remaining
      this.notice = ''
      this.save()
    },

    setMode (mode) {
      if (mode === this.mode) return
      this.stop()
      this.mode = mode
      this.phase = 'work'
      this.notice = ''
      this.remaining = this.mode === 'pomodoro' ? this.travailMinutes * 60000 : this.duration * 60000
      this.restantAuDepart = this.remaining
      this.save()
    },

    setPomodoro (travail, pause) {
      const t = Math.min(180, Math.max(1, Math.round(Number(travail) || DEFAULT_TRAVAIL)))
      const p = Math.min(60, Math.max(1, Math.round(Number(pause) || DEFAULT_PAUSE)))
      this.stop()
      this.travailMinutes = t
      this.pauseMinutes = p
      this.phase = 'work'
      this.remaining = this.total
      this.restantAuDepart = this.remaining
      this.notice = ''
      this.save()
    },

    appliquerPomodoro () {
      this.setPomodoro(this.travailMinutes, this.pauseMinutes)
    },

    setDuration () {
      let m = Math.round(Number(this.duration))
      if (!Number.isFinite(m) || m < 1) m = 1
      if (m > 180) m = 180
      this.duration = m
      if (!this.running && this.mode === 'countdown') {
        this.remaining = this.total
        this.restantAuDepart = this.remaining
      }
      this.save()
    },

    save () {
      const countdownRemaining = this.mode === 'countdown' ? this.remaining : this.duration * 60000
      const pomodoroRemaining = this.mode === 'pomodoro'
        ? this.remaining
        : (this.phase === 'break' ? this.pauseMinutes * 60000 : this.travailMinutes * 60000)
      store.set('compte-a-rebours', {
        duration: this.duration,
        remaining: countdownRemaining,
        pomodoroRemaining,
        mode: this.mode,
        phase: this.phase,
        travailMinutes: this.travailMinutes,
        pauseMinutes: this.pauseMinutes
      })
    }
  }
}
