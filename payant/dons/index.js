// Page de dons : montant, message, puis paiement PayPal (dons ponctuels).
// Le montant et le message sont enregistrés via POST /api/dons avant le départ vers PayPal.
// Un lien vers Ko-fi est aussi proposé comme alternative.
const PAYPAL_ME = 'tricksho'
const KOFI_USER = 'tricksho'

function dons () {
  return {
    presets: [1, 5, 10, 20],
    amount: 5,
    custom: '',
    name: '',
    message: '',
    sending: false,
    step: 'form', // form | confirm
    sent: false,
    last: null,

    get effectiveAmount () {
      const value = this.custom === '' ? this.amount : Number(String(this.custom).replace(',', '.'))
      return Number.isFinite(value) && value > 0 ? Math.round(value * 100) / 100 : 0
    },

    get valid () { return this.effectiveAmount >= 1 },

    get formatted () {
      const n = this.effectiveAmount
      return n.toLocaleString(LANG === 'en' ? 'en-GB' : 'fr-FR', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }) + ' €'
    },

    // Lien PayPal.Me avec le montant pré-rempli : https://paypal.me/tricksho/10EUR
    get savedLabel () {
      if (this.sent) return this.last?.message ? t('Message enregistré ✓') : t('Don enregistré ✓')
      return this.last?.message
        ? t("Ton message n'a pas pu être enregistré (serveur indisponible), mais tu peux quand même faire ton don sur PayPal.")
        : t('Le serveur est indisponible, mais tu peux quand même faire ton don sur PayPal.')
    },

    get paypalUrl () {
      const amount = this.last ? this.last.amount : this.effectiveAmount
      const text = Number.isInteger(amount) ? String(amount) : amount.toFixed(2)
      return 'https://paypal.me/' + PAYPAL_ME + '/' + text + 'EUR'
    },

    // Page Ko-fi : https://ko-fi.com/tricksho
    get kofiUrl () {
      return 'https://ko-fi.com/' + KOFI_USER
    },

    choose (value) {
      this.amount = value
      this.custom = ''
    },

    async submit () {
      if (!this.valid || this.sending) return
      this.sending = true
      const donation = {
        amount: this.effectiveAmount,
        name: this.name.trim(),
        message: this.message.trim()
      }
      const label = this.formatted
      this.sent = await this.send(donation)
      this.last = { ...donation, label }
      const history = store.get('dons', [])
      history.push({ ...donation, sent: this.sent, date: new Date().toISOString() })
      store.set('dons', history.slice(-50))
      this.sending = false
      this.step = 'confirm'
    },

    async send (donation) {
      try {
        const response = await fetch('/api/dons', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(donation)
        })
        return response.ok
      } catch {
        return false
      }
    },

    edit () {
      this.step = 'form'
    },

    reset () {
      this.step = 'form'
      this.sent = false
      this.last = null
      this.name = ''
      this.message = ''
      this.custom = ''
      this.amount = 5
    }
  }
}
