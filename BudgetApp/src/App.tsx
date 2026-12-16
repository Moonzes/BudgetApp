import type {User} from 'firebase/auth'
import {useEffect, useState} from 'react'
import './app.css'
import {Hoofdnavigatie} from './components/Hoofdnavigatie'
import {Invoerformulier} from './components/Invoerformulier'
import {afmelden, foutmelding, useGebruiker} from './data/aanmelden'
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

function Budget({gebruiker}: {gebruiker: User}) {
  const uid = gebruiker.uid
  const {boekingen, geladen, fout: laadfout} = useBoekingen(uid)
  const [tab, setTab] = useState<Soort>('inkomst')
  const [formulier, setFormulier] = useState<Formulier | null>(null)
  const [fout, setFout] = useState('')
  const [vandaag] = useState(() => new Date())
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
          <button type="button" className="knop-afmelden" onClick={afmelden}>
            Afmelden
          </button>
        </div>
        {!online && (
          <p className="melding melding--offline" role="status">
            Je bent offline. Wat je ingeeft, wordt bewaard zodra je weer verbinding hebt.
          </p>
        )}
        {melding && (
          <p className="melding" role="alert">
            {melding}
          </p>
        )}
        {!geladen ? (
          <p className="laden">Je gegevens laden…</p>
        ) : (
          <div className="scherm__inhoud">
            {tab === 'inkomst' ? (
              <InkomstenScherm boekingen={boekingen} vandaag={vandaag} onWijzig={wijzig} />
            ) : (
              <UitgavenScherm boekingen={boekingen} vandaag={vandaag} onWijzig={wijzig} />
            )}
          </div>
        )}
      </main>

      <Hoofdnavigatie tab={tab} onTab={setTab} onIngeven={() => setFormulier({soort: tab})} />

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
