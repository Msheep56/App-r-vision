// Shared core, included by every page.

if ('serviceWorker' in navigator) {
  const avaitControleur = !!navigator.serviceWorker.controller
  // Quand une nouvelle version de l'app prend le contrôle, on recharge pour l'afficher tout de suite.
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (avaitControleur) location.reload()
  })
  navigator.serviceWorker.register(new URL('sw.js', document.currentScript.src))
}

// Installation de l'application sur mobile (PWA).
let installPrompt = null

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault()
  installPrompt = event
  document.dispatchEvent(new Event('app:installable'))
})

window.addEventListener('appinstalled', () => {
  installPrompt = null
  document.dispatchEvent(new Event('app:installed'))
})

window.appInstallable = () => !!installPrompt

window.appDejaInstallee = () =>
  matchMedia('(display-mode: standalone)').matches || navigator.standalone === true

// Ouvre la boîte de dialogue d'installation ; renvoie false si indisponible.
window.installerApp = async () => {
  if (!installPrompt) return false
  installPrompt.prompt()
  await installPrompt.userChoice
  installPrompt = null
  document.dispatchEvent(new Event('app:installed'))
  return true
}

// Data of all pages: JSON in localStorage, keys prefixed with "mbx:".
const store = {
  // Version payante publiée sous /payant/ : stockage séparé de la version gratuite.
  prefix: location.pathname.includes('/payant/') ? 'mbx-payant:' : 'mbx:',

  get (key, fallback) {
    const value = localStorage.getItem(this.prefix + key)
    return value === null ? fallback : JSON.parse(value)
  },

  set (key, value) {
    localStorage.setItem(this.prefix + key, JSON.stringify(value))
  },

  keys () {
    return Object.keys(localStorage).filter(k => k.startsWith(this.prefix)).map(k => k.slice(this.prefix.length))
  },

  download () {
    const data = Object.fromEntries(this.keys().map(k => [k, this.get(k)]))
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    a.download = `moubillixyz-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
  },

  async restore (file) {
    const data = JSON.parse(await file.text())
    if (!confirm('Remplacer toutes les données de cet appareil ?')) return
    this.keys().forEach(k => localStorage.removeItem(this.prefix + k))
    Object.entries(data).forEach(([k, v]) => this.set(k, v))
    location.reload()
  }
}

// Pages using Alpine get $store.profile, saved on every change.
document.addEventListener('alpine:init', () => {
  Alpine.store('profile', { name: '', sex: '', ...store.get('profile', {}) })
  Alpine.effect(() => store.set('profile', Alpine.store('profile')))
})
