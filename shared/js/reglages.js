// Réglages de confort de lecture et rappels de révision.
function reglages () {
  const affichage = store.get('affichage', {})
  const taille = Number(affichage.taille)
  const rappel = store.get('rappel', { actif: false, heure: '18:00' })
  return {
    police: affichage.police || 'defaut',
    taille: Number.isFinite(taille) && taille >= 80 && taille <= 160 ? taille : 100,
    rappelActif: !!rappel.actif,
    heureRappel: /^\d{2}:\d{2}$/.test(rappel.heure || '') ? rappel.heure : '18:00',
    messageRappel: '',

    enregistrer () {
      store.set('affichage', { police: this.police, taille: this.taille })
      appliquerAffichage()
    },

    choisirPolice (police) {
      this.police = police
      this.enregistrer()
    },

    changerTaille (valeur) {
      const n = Math.round(Number(valeur))
      this.taille = Math.min(160, Math.max(80, Number.isFinite(n) ? n : 100))
      this.enregistrer()
    },

    reinitialiser () {
      this.police = 'defaut'
      this.taille = 100
      this.enregistrer()
    },

    async changerRappelActif () {
      if (this.rappelActif) {
        const etat = await demanderPermissionRappel()
        if (etat !== 'granted') {
          this.rappelActif = false
          this.messageRappel = etat === 'unsupported'
            ? t('Les notifications ne sont pas disponibles sur cet appareil.')
            : t('Autorise les notifications dans ton navigateur pour activer le rappel.')
          store.set('rappel', { actif: false, heure: this.heureRappel })
          programmeRappelRevision()
          return
        }
      }
      store.set('rappel', { actif: this.rappelActif, heure: this.heureRappel })
      programmeRappelRevision()
      this.messageRappel = this.rappelActif ? t('Rappel activé à ') + this.heureRappel : t('Rappel désactivé.')
    },

    changerHeureRappel () {
      if (!/^\d{2}:\d{2}$/.test(this.heureRappel || '')) this.heureRappel = '18:00'
      store.set('rappel', { actif: this.rappelActif, heure: this.heureRappel })
      programmeRappelRevision()
      if (this.rappelActif) this.messageRappel = t('Rappel activé à ') + this.heureRappel
    },

    async testerNotification () {
      const etat = await demanderPermissionRappel()
      if (etat !== 'granted') {
        this.messageRappel = etat === 'unsupported'
          ? t('Les notifications ne sont pas disponibles sur cet appareil.')
          : t('Autorise les notifications dans ton navigateur pour activer le rappel.')
        return
      }
      const ok = await afficherNotificationRappel()
      this.messageRappel = ok ? t('Notification de test envoyée.') : t("Impossible d'envoyer la notification.")
    }
  }
}
