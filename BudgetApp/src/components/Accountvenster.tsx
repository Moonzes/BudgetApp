import type {User} from 'firebase/auth'
import {useEffect, useRef, useState} from 'react'
import {afmelden, foutmelding} from '../data/aanmelden'
import {bewaarBestand, maakCsv} from '../data/backup'
import type {Boeking} from '../data/types'
import {meervoud} from '../lib/opmaak'

type Props = {gebruiker: User; boekingen: Boeking[]; onSluiten: () => void}

/** Venster met je account, de back-up en afmelden. */
export function Accountvenster({gebruiker, boekingen, onSluiten}: Props) {
  const venster = useRef<HTMLDialogElement>(null)
  const [bezig, setBezig] = useState(false)
  const [melding, setMelding] = useState('')

  useEffect(() => {
    venster.current?.showModal()
  }, [])

  async function backup() {
    setMelding('')
    const datum = new Date().toLocaleDateString('sv-SE') // 2026-12-16
    await bewaarBestand(maakCsv(boekingen), `mijn-budget-${datum}.csv`)
  }

  async function afmeldenNu() {
    setBezig(true)
    setMelding('')
    try {
      await afmelden()
    } catch (e) {
      console.error(e)
      setMelding(foutmelding(e))
      setBezig(false)
    }
  }

  return (
    <dialog ref={venster} className="formulier" aria-labelledby="account-titel" onClose={onSluiten}>
      <div className="formulier__inhoud">
        <h2 id="account-titel" className="formulier__titel">
          Account
        </h2>
        <p className="account__email">
          Aangemeld als <strong>{gebruiker.email}</strong>
        </p>

        <section className="account__blok">
          <h3 className="account__kop">Back-up</h3>
          <p className="account__uitleg">
            Bewaar al je {meervoud(boekingen.length, 'boeking', 'boekingen')} in een bestand dat je met Excel kunt
            openen.
          </p>
          <button type="button" className="knop-secundair" onClick={backup} disabled={boekingen.length === 0}>
            Back-up downloaden
          </button>
        </section>

        {melding && (
          <p className="formulier__fout" role="alert">
            {melding}
          </p>
        )}

        <div className="formulier__knoppen">
          <button type="button" className="knop-tekst" onClick={afmeldenNu} disabled={bezig}>
            {bezig ? 'Afmelden…' : 'Afmelden'}
          </button>
          <button type="button" className="knop-primair" onClick={() => venster.current?.close()}>
            Sluiten
          </button>
        </div>
      </div>
    </dialog>
  )
}
