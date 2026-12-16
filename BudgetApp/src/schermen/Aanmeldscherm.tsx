import {useState} from 'react'
import {aanmeldenMetGoogle, foutmelding} from '../data/aanmelden'

export function Aanmeldscherm() {
  const [bezig, setBezig] = useState(false)
  const [fout, setFout] = useState('')

  async function aanmelden() {
    setBezig(true)
    setFout('')
    try {
      await aanmeldenMetGoogle()
    } catch (e) {
      console.error(e)
      setFout(foutmelding(e))
    } finally {
      setBezig(false)
    }
  }

  return (
    <main className="aanmelden">
      <div className="aanmelden__kaart">
        <h1 className="scherm__titel">Mijn Budget</h1>
        <p className="aanmelden__tekst">
          Hou je inkomsten en uitgaven bij, op je gsm en je tablet. Meld je aan om je gegevens op elk toestel te zien.
        </p>
        <button type="button" className="knop-primair" onClick={aanmelden} disabled={bezig}>
          {bezig ? 'Even geduld…' : 'Aanmelden met Google'}
        </button>
        {fout && (
          <p className="formulier__fout" role="alert">
            {fout}
          </p>
        )}
        <p className="aanmelden__klein">Alleen jij kunt je gegevens zien.</p>
      </div>
    </main>
  )
}
