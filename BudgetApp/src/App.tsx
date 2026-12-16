import {useState} from 'react'
import './app.css'
import {Hoofdnavigatie} from './components/Hoofdnavigatie'
import {Invoerformulier} from './components/Invoerformulier'
import type {Boeking, Soort} from './data/types'
import {voorbeeldgegevens} from './data/voorbeeldgegevens'
import {InkomstenScherm} from './schermen/InkomstenScherm'
import {UitgavenScherm} from './schermen/UitgavenScherm'

type Formulier = {soort: Soort; boeking?: Boeking}

function App() {
  const [tab, setTab] = useState<Soort>('inkomst')
  // Fase 2: nepgegevens in het geheugen. Na herladen staan ze terug zoals eerst.
  const [boekingen, setBoekingen] = useState(voorbeeldgegevens)
  const [formulier, setFormulier] = useState<Formulier | null>(null)
  const [vandaag] = useState(() => new Date())

  function opslaan(nieuw: Boeking) {
    setBoekingen(lijst =>
      lijst.some(b => b.id === nieuw.id) ? lijst.map(b => (b.id === nieuw.id ? nieuw : b)) : [...lijst, nieuw],
    )
    setFormulier(null)
  }

  function verwijderen(id: string) {
    setBoekingen(lijst => lijst.filter(b => b.id !== id))
    setFormulier(null)
  }

  const wijzig = (boeking: Boeking) => setFormulier({soort: boeking.soort, boeking})

  return (
    <div className="app">
      <main className="scherm">
        <h1 className="scherm__titel">{tab === 'inkomst' ? 'Inkomsten' : 'Uitgaven'}</h1>
        <div className="scherm__inhoud">
          {tab === 'inkomst' ? (
            <InkomstenScherm boekingen={boekingen} vandaag={vandaag} onWijzig={wijzig} />
          ) : (
            <UitgavenScherm boekingen={boekingen} vandaag={vandaag} onWijzig={wijzig} />
          )}
        </div>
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
