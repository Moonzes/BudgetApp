import {type FormEvent, useEffect, useRef, useState} from 'react'
import {type CategorieId, categorieen, categorieenVoor, pictogrammen} from '../data/categorieen'
import type {Boeking, Soort} from '../data/types'
import {bedragAlsTekst, leesBedrag} from '../lib/opmaak'

type Props = {
  soort: Soort
  /** De boeking die je wijzigt; leeg bij een nieuwe boeking. */
  boeking?: Boeking
  onOpslaan: (boeking: Boeking) => void
  onVerwijderen: (id: string) => void
  onSluiten: () => void
}

function nu(): string {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`
}

/** Venster om een inkomst of uitgave toe te voegen of te wijzigen. */
export function Invoerformulier({soort, boeking, onOpslaan, onVerwijderen, onSluiten}: Props) {
  const venster = useRef<HTMLDialogElement>(null)
  const keuzes = categorieenVoor(soort)
  const start = boeking?.datum ?? nu()

  const [omschrijving, setOmschrijving] = useState(boeking?.omschrijving ?? '')
  const [bedrag, setBedrag] = useState(boeking ? bedragAlsTekst(boeking.bedrag) : '')
  const [categorie, setCategorie] = useState<CategorieId>(boeking?.categorie ?? keuzes[0])
  const [dag, setDag] = useState(start.slice(0, 10))
  const [uur, setUur] = useState(start.slice(11, 16))
  const [jaarlijks, setJaarlijks] = useState(boeking?.jaarlijks ?? false)
  const [fout, setFout] = useState('')
  const [zekerVerwijderen, setZekerVerwijderen] = useState(false)

  useEffect(() => {
    venster.current?.showModal()
  }, [])

  function opslaan(e: FormEvent) {
    e.preventDefault()
    const cent = leesBedrag(bedrag)
    if (!omschrijving.trim()) return setFout('Vul een omschrijving in.')
    if (cent === null) return setFout('Vul een geldig bedrag in, bv. 49,99.')
    if (!dag) return setFout('Kies een datum.')
    onOpslaan({
      // Een nieuwe boeking krijgt haar id bij het bewaren
      id: boeking?.id ?? '',
      soort,
      omschrijving: omschrijving.trim(),
      bedrag: cent,
      categorie,
      datum: `${dag}T${uur || '12:00'}`,
      // Een eigen pictogram blijft alleen als de categorie niet wijzigt
      pictogram: boeking?.categorie === categorie ? boeking.pictogram : undefined,
      jaarlijks: soort === 'uitgave' && jaarlijks ? true : undefined,
    })
  }

  const titel = `${soort === 'inkomst' ? 'Inkomsten' : 'Uitgave'} ${boeking ? 'wijzigen' : 'ingeven'}`

  return (
    <dialog ref={venster} className="formulier" aria-labelledby="formulier-titel" onClose={onSluiten}>
      <form method="dialog" onSubmit={opslaan} noValidate>
        <h2 id="formulier-titel" className="formulier__titel">
          {titel}
        </h2>

        <label className="veld">
          <span className="veld__label">Omschrijving</span>
          <input
            className="veld__invoer"
            value={omschrijving}
            onChange={e => setOmschrijving(e.target.value)}
            placeholder={soort === 'inkomst' ? 'bv. Salaris' : 'bv. Supermarkt'}
            autoComplete="off"
          />
        </label>

        <label className="veld">
          <span className="veld__label">Bedrag</span>
          <span className="veld__bedrag">
            <span aria-hidden="true">€</span>
            <input
              className="veld__invoer"
              value={bedrag}
              onChange={e => setBedrag(e.target.value)}
              inputMode="decimal"
              placeholder="0,00"
              autoComplete="off"
            />
          </span>
        </label>

        <fieldset className="veld">
          <legend className="veld__label">Categorie</legend>
          <div className="categoriekeuze">
            {keuzes.map(id => {
              const c = categorieen[id]
              return (
                <button
                  key={id}
                  type="button"
                  className="categoriekeuze__optie"
                  aria-pressed={categorie === id}
                  onClick={() => setCategorie(id)}
                >
                  <span className="lijstrij__pictogram" style={{background: pictogrammen[c.pictogram].kleur}}>
                    <img src={pictogrammen[c.pictogram].src} width={17} height={17} alt="" />
                  </span>
                  {c.naam}
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="formulier__rij">
          <label className="veld">
            <span className="veld__label">Datum</span>
            <input className="veld__invoer" type="date" value={dag} onChange={e => setDag(e.target.value)} />
          </label>
          <label className="veld">
            <span className="veld__label">Tijd</span>
            <input className="veld__invoer" type="time" value={uur} onChange={e => setUur(e.target.value)} />
          </label>
        </div>

        {soort === 'uitgave' && (
          <label className="vinkje">
            <input type="checkbox" checked={jaarlijks} onChange={e => setJaarlijks(e.target.checked)} />
            <span>
              <span className="vinkje__titel">Jaarlijkse uitgave</span>
              <span className="vinkje__uitleg">
                Bv. een verzekering. Telt in de maandweergave voor 1/12 mee in elke maand van dat jaar.
              </span>
            </span>
          </label>
        )}

        {fout && (
          <p className="formulier__fout" role="alert">
            {fout}
          </p>
        )}

        <div className="formulier__knoppen">
          <button type="submit" className="knop-primair">
            Opslaan
          </button>
          <button type="button" className="knop-secundair" onClick={() => venster.current?.close()}>
            Annuleren
          </button>
          {boeking &&
            (zekerVerwijderen ? (
              <button type="button" className="knop-gevaar" onClick={() => onVerwijderen(boeking.id)}>
                Ja, verwijderen
              </button>
            ) : (
              <button type="button" className="knop-tekst" onClick={() => setZekerVerwijderen(true)}>
                Verwijderen
              </button>
            ))}
        </div>
      </form>
    </dialog>
  )
}
