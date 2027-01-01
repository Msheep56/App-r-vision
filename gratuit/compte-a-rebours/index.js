// Compte à rebours : s'arrête quand l'application passe en arrière-plan.
const DEFAULT_MINUTES = 25

function compteARebours () {
  const saved = store.get('compte-a-rebours', {})
  const duration = saved.duration || DEFAULT_MINUTES
  return {
    duration,
    remaining: typeof saved.remaining === 'number' ? saved.remaining : duration * 60000,
    running: false,
    endsAt: 0,
    intervalId: null,

    init () {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.stop()
      })
      window.addEventListener('pagehide', () => this.stop())
    },

    get total () { return this.duration * 60000 },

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

    start () {
      if (this.running) return
      if (this.remaining <= 0) this.remaining = this.total
      this.endsAt = Date.now() + this.remaining
      this.running = true
      this.intervalId = setInterval(() => this.tick(), 100)
    },

    tick () {
      this.remaining = Math.max(0, this.endsAt - Date.now())
      if (this.remaining === 0) {
        clearInterval(this.intervalId)
        this.intervalId = null
        this.running = false
        this.save()
      }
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
      this.save()
    },

    setDuration () {
      let m = Math.round(Number(this.duration))
      if (!Number.isFinite(m) || m < 1) m = 1
      if (m > 180) m = 180
      this.duration = m
      if (!this.running) this.remaining = this.total
      this.save()
    },

    save () {
      store.set('compte-a-rebours', { duration: this.duration, remaining: this.remaining })
    }
  }
}
