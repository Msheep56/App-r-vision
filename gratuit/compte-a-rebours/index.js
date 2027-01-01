// Compte à rebours et Pomodoro : s'arrêtent quand l'application passe en arrière-plan.
const DEFAULT_MINUTES = 25
const WORK_MS = 25 * 60000
const BREAK_MS = 5 * 60000

function compteARebours () {
  const saved = store.get('compte-a-rebours', {})
  const duration = saved.duration || DEFAULT_MINUTES
  const mode = saved.mode === 'pomodoro' ? 'pomodoro' : 'countdown'
  const phase = saved.phase === 'break' ? 'break' : 'work'
  let initialRemaining
  if (mode === 'pomodoro') {
    initialRemaining = typeof saved.pomodoroRemaining === 'number' ? saved.pomodoroRemaining : (phase === 'break' ? BREAK_MS : WORK_MS)
  } else {
    initialRemaining = typeof saved.remaining === 'number' ? saved.remaining : duration * 60000
  }
  return {
    duration,
    mode,
    phase,
    remaining: initialRemaining,
    running: false,
    endsAt: 0,
    intervalId: null,
    notice: '',
    stats: store.get('pomodoro-stats', { days: {} }),

    init () {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.stop()
      })
      window.addEventListener('pagehide', () => this.stop())
    },

    get total () {
      if (this.mode === 'pomodoro') return this.phase === 'work' ? WORK_MS : BREAK_MS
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

    start () {
      if (this.running) return
      if (this.remaining <= 0) this.remaining = this.total
      this.notice = ''
      this.endsAt = Date.now() + this.remaining
      this.running = true
      this.intervalId = setInterval(() => this.tick(), 100)
    },

    tick () {
      this.remaining = Math.max(0, this.endsAt - Date.now())
      if (this.remaining > 0) return
      if (this.mode !== 'pomodoro') {
        clearInterval(this.intervalId)
        this.intervalId = null
        this.running = false
        this.save()
        return
      }
      if (this.phase === 'work') {
        this.recordSession(25)
        this.phase = 'break'
        this.remaining = BREAK_MS
        this.notice = t('Travail terminé, place à la pause !')
        this.endsAt = Date.now() + this.remaining
        this.save()
      } else {
        clearInterval(this.intervalId)
        this.intervalId = null
        this.phase = 'work'
        this.remaining = WORK_MS
        this.running = false
        this.notice = t('Pause terminée, prêt pour un nouveau cycle.')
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
    },

    stop () {
      if (!this.running) return
      clearInterval(this.intervalId)
      this.intervalId = null
      this.remaining = Math.max(0, this.endsAt - Date.now())
      this.running = false
      this.save()
    },

    reset () {
      this.stop()
      this.remaining = this.total
      this.notice = ''
      this.save()
    },

    setMode (mode) {
      if (mode === this.mode) return
      this.stop()
      this.mode = mode
      this.phase = 'work'
      this.notice = ''
      this.remaining = this.mode === 'pomodoro' ? WORK_MS : this.duration * 60000
      this.save()
    },

    setDuration () {
      let m = Math.round(Number(this.duration))
      if (!Number.isFinite(m) || m < 1) m = 1
      if (m > 180) m = 180
      this.duration = m
      if (!this.running && this.mode === 'countdown') this.remaining = this.total
      this.save()
    },

    save () {
      const countdownRemaining = this.mode === 'countdown' ? this.remaining : this.duration * 60000
      const pomodoroRemaining = this.mode === 'pomodoro' ? this.remaining : (this.phase === 'break' ? BREAK_MS : WORK_MS)
      store.set('compte-a-rebours', {
        duration: this.duration,
        remaining: countdownRemaining,
        pomodoroRemaining,
        mode: this.mode,
        phase: this.phase
      })
    }
  }
}
