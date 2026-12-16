import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth'
import {useEffect, useState} from 'react'
import {auth} from '../firebase'

/** undefined = nog aan het laden, null = niet aangemeld */
export function useGebruiker(): User | null | undefined {
  const [gebruiker, setGebruiker] = useState<User | null | undefined>(undefined)
  useEffect(() => onAuthStateChanged(auth, setGebruiker), [])
  return gebruiker
}

export async function aanmeldenMetGoogle() {
  const provider = new GoogleAuthProvider()
  provider.setCustomParameters({prompt: 'select_account'})
  try {
    await signInWithPopup(auth, provider)
  } catch (fout) {
    const code = (fout as {code?: string}).code
    // Sommige browsers blokkeren het venster; dan via een omweg aanmelden
    if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
      await signInWithRedirect(auth, provider)
      return
    }
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return
    throw fout
  }
}

export function afmelden() {
  return signOut(auth)
}

export function foutmelding(fout: unknown): string {
  const code = (fout as {code?: string}).code ?? ''
  if (code === 'auth/network-request-failed' || code === 'unavailable')
    return 'Geen internetverbinding. Probeer het opnieuw.'
  if (code === 'auth/unauthorized-domain')
    return 'Deze website is nog niet toegestaan in Firebase (Geautoriseerde domeinen).'
  if (code === 'auth/operation-not-allowed') return 'Aanmelden met Google staat nog niet aan in Firebase.'
  if (code === 'permission-denied') return 'Geen toegang tot je gegevens. Kloppen de beveiligingsregels in Firebase?'
  return 'Er ging iets mis. Probeer het opnieuw.'
}
