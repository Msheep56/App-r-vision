// Chronomètre d'étude : s'arrête quand l'application passe en arrière-plan.
function timer () {
  return {
    elapsed: store.get('timer', { elapsed: 0 }).elapsed || 0,
    running: false,
    startedAt: 0,
    intervalId: null,

    init () {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) this.stop()
      })
      window.addEventListener('pagehide', () => this.stop())
    },

    get display () {
      let s = Math.floor(this.elapsed / 1000)
      const h = Math.floor(s / 3600)
      const m = Math.floor((s % 3600) / 60)
      s = s % 60
      const pad = n => String(n).padStart(2, '0')
      return h ? h + ':' + pad(m) + ':' + pad(s) : pad(m) + ':' + pad(s)
    },

    start () {
      if (this.running) return
      this.startedAt = Date.now() - this.elapsed
      this.running = true
      this.intervalId = setInterval(() => {
        this.elapsed = Date.now() - this.startedAt
      }, 250)
    },

    stop () {
      if (!this.running) return
      clearInterval(this.intervalId)
      this.intervalId = null
      this.elapsed = Date.now() - this.startedAt
      this.running = false
      store.set('timer', { elapsed: this.elapsed })
    },

    reset () {
      this.stop()
      this.elapsed = 0
      store.set('timer', { elapsed: 0 })
    }
  }
}
