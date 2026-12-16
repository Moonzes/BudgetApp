import type {User} from 'firebase/auth'
import {useEffect, useState} from 'react'
import './app.css'
import {Accountvenster} from './components/Accountvenster'
import {Hoofdnavigatie} from './components/Hoofdnavigatie'
import {Invoerformulier} from './components/Invoerformulier'
import {foutmelding, useGebruiker} from './data/aanmelden'
import {bewaarBoeking, nieuweId, useBoekingen, verwijderBoeking} from './data/boekingen'
import type {Boeking, Soort} from './data/types'
import {Aanmeldscherm} from './schermen/Aanmeldscherm'
import {InkomstenScherm} from './schermen/InkomstenScherm'
import {UitgavenScherm} from './schermen/UitgavenScherm'

function App() {
  const gebruiker = useGebruiker()
  if (gebruiker === undefined) return <p className="laden">Laden…</p>
  if (gebruiker === null) return <Aanmeldscherm />
  // key: bij een andere gebruiker begint alles opnieuw
  return <Budget key={gebruiker.uid} gebruiker={gebruiker} />
}

type Formulier = {soort: Soort; boeking?: Boeking}

function useOnline() {
  const [online, setOnline] = useState(() => navigator.onLine)
  useEffect(() => {
    const aan = () => setOnline(true)
    const uit = () => setOnline(false)
    window.addEventListener('online', aan)
    window.addEventListener('offline', uit)
    return () => {
      window.removeEventListener('online', aan)
      window.removeEventListener('offline', uit)
    }
  }, [])
  return online
}

function dagSleutel(d: Date) {
  return d.toDateString()
}

/** "Vandaag" schuift mee als de app openstaat na middernacht. */
function useVandaag() {
  const [vandaag, setVandaag] = useState(() => new Date())
  useEffect(() => {
    const bijwerken = () => setVandaag(oud => (dagSleutel(oud) === dagSleutel(new Date()) ? oud : new Date()))
    document.addEventListener('visibilitychange', bijwerken)
    window.addEventListener('focus', bijwerken)
    const klok = setInterval(bijwerken, 60_000)
    return () => {
      document.removeEventListener('visibilitychange', bijwerken)
      window.removeEventListener('focus', bijwerken)
      clearInterval(klok)
    }
  }, [])
  return vandaag
}

function Budget({gebruiker}: {gebruiker: User}) {
  const uid = gebruiker.uid
  const {boekingen, geladen, fout: laadfout} = useBoekingen(uid)
  const [tab, setTab] = useState<Soort>('inkomst')
  const [formulier, setFormulier] = useState<Formulier | null>(null)
  const [fout, setFout] = useState('')
  const [accountOpen, setAccountOpen] = useState(false)
  const vandaag = useVandaag()
  const online = useOnline()

  // Het venster sluit meteen; Firebase bewaart op de achtergrond
  function bewaarOp(actie: Promise<void>) {
    setFormulier(null)
    setFout('')
    actie.catch(e => {
      console.error(e)
      setFout(`Opslaan mislukt. ${foutmelding(e)}`)
    })
  }

  const opslaan = (boeking: Boeking) => bewaarOp(bewaarBoeking(uid, {...boeking, id: boeking.id || nieuweId(uid)}))
  const verwijderen = (id: string) => bewaarOp(verwijderBoeking(uid, id))
  const wijzig = (boeking: Boeking) => setFormulier({soort: boeking.soort, boeking})

  const melding = fout || (laadfout ? foutmelding(laadfout) : '')

  return (
    <div className="app">
      <main className="scherm">
        <div className="scherm__kop">
          <h1 className="scherm__titel">{tab === 'inkomst' ? 'Inkomsten' : 'Uitgaven'}</h1>
          <button
            type="button"
            className="knop-account"
            aria-label="Account, back-up en afmelden"
            onClick={() => setAccountOpen(true)}
          >
            {(gebruiker.displayName || gebruiker.email || '?').charAt(0).toUpperCase()}
          </button>
        </div>
        {!online && (
          <p className="melding melding--offline" role="status">
            Je bent offline. Wat je ingeeft, wordt bewaard zodra je weer verbinding hebt.
          </p>
        )}
        {melding && (
          <div className="melding" role="alert">
            <p>{melding}</p>
            {fout && (
              <button
                type="button"
                className="melding__sluiten"
                aria-label="Melding sluiten"
                onClick={() => setFout('')}
              >
                ×
              </button>
            )}
          </div>
        )}
        {geladen && boekingen.length === 0 && (
          <p className="welkom">
            <strong>Welkom!</strong> Tik onderaan op{' '}
            <strong>{tab === 'inkomst' ? 'Inkomsten ingeven' : 'Uitgave ingeven'}</strong> om je eerste{' '}
            {tab === 'inkomst' ? 'inkomst' : 'uitgave'} toe te voegen.
          </p>
        )}
        {!geladen ? (
          <p className="laden">Je gegevens laden…</p>
        ) : (
          <div className="scherm__inhoud" key={dagSleutel(vandaag)}>
            {tab === 'inkomst' ? (
              <InkomstenScherm boekingen={boekingen} vandaag={vandaag} onWijzig={wijzig} />
            ) : (
              <UitgavenScherm boekingen={boekingen} vandaag={vandaag} onWijzig={wijzig} />
            )}
          </div>
        )}
      </main>

      <Hoofdnavigatie tab={tab} onTab={setTab} onIngeven={() => setFormulier({soort: tab})} />

      {accountOpen && (
        <Accountvenster gebruiker={gebruiker} boekingen={boekingen} onSluiten={() => setAccountOpen(false)} />
      )}

      {formulier && (
        <Invoerformulier
          key={formulier.boeking?.id ?? 'nieuw'}
          soort={formulier.soort}
          boeking={formulier.boeking}
          onOpslaan={opslaan}
          onVerwijderen={verwijderen}
          onSluiten={() => setFormulier(null)}
        />
      )}
    </div>
  )
}

export default App
