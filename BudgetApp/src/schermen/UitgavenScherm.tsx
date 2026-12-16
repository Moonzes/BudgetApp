import {useState} from 'react'
import {Lijst, Lijstkop, Lijstrij} from '../components/Lijst'
import {Overzichtskaart} from '../components/Overzichtskaart'
import {Periodekiezer} from '../components/Periodekiezer'
import {Segmenten} from '../components/Segmenten'
import {Staafdiagram} from '../components/Staafdiagram'
import {type CategorieId, categorieen} from '../data/categorieen'
import type {Boeking} from '../data/types'
import {formatEuro, meervoud} from '../lib/opmaak'
import {
  bereik,
  dagLang,
  inPeriode,
  isHuidigePeriode,
  leesDatum,
  periodeLabel,
  som,
  tijd,
  vakken,
  verschuif,
  type Weergave,
} from '../lib/periode'

type Props = {boekingen: Boeking[]; vandaag: Date; onWijzig: (b: Boeking) => void}

const GRAFIEKTITEL: Record<Weergave, string> = {
  jaar: 'Uitgaven per maand',
  maand: 'Uitgaven per week',
  dag: 'Uitgaven per dagdeel',
}

export function UitgavenScherm({boekingen, vandaag, onWijzig}: Props) {
  const [weergave, setWeergave] = useState<Weergave>('maand')
  const [anker, setAnker] = useState(vandaag)
  const {van, tot} = bereik(weergave, anker)

  const uitgaven = boekingen.filter(b => b.soort === 'uitgave' && inPeriode(b, van, tot))
  const totaal = som(uitgaven)
  const aantal = meervoud(uitgaven.length, 'boeking', 'boekingen')
  const huidig = isHuidigePeriode(weergave, anker, vandaag)

  let badge = aantal
  if (huidig && weergave === 'jaar') badge = 'Dit jaar'
  if (huidig && weergave === 'maand') badge = 'Deze maand'

  const staven = vakken(weergave, anker).map(v => ({
    id: v.van.toISOString(),
    label: v.label,
    waarde: som(uitgaven.filter(b => inPeriode(b, v.van, v.tot))),
    actief: vandaag >= v.van && vandaag < v.tot,
  }))

  function wisselWeergave(w: Weergave) {
    setWeergave(w)
    // Blijf in dezelfde periode als vandaag erin valt, anders terug naar vandaag
    setAnker(vandaag)
  }

  return (
    <>
      <div className="scherm__overzicht">
        <Segmenten waarde={weergave} onChange={wisselWeergave} />
        <Periodekiezer
          label={periodeLabel(weergave, anker)}
          onVorige={() => setAnker(verschuif(weergave, anker, -1))}
          onVolgende={() => setAnker(verschuif(weergave, anker, 1))}
        />
        <Overzichtskaart
          soort="uitgave"
          titel="Totaal uitgaven"
          totaal={totaal}
          badge={badge}
          grafiektitel={GRAFIEKTITEL[weergave]}
        >
          <Staafdiagram staven={staven} />
        </Overzichtskaart>
      </div>

      <div className="scherm__details">
        {weergave === 'dag' ? (
          <Transacties uitgaven={uitgaven} anker={anker} aantal={aantal} onWijzig={onWijzig} />
        ) : (
          <PerCategorie
            uitgaven={uitgaven}
            totaal={totaal}
            ondertitel={`Verdeling in ${weergave === 'jaar' ? anker.getFullYear() : anker.toLocaleDateString('nl-BE', {month: 'long'})}`}
          />
        )}
      </div>
    </>
  )
}

function PerCategorie({uitgaven, totaal, ondertitel}: {uitgaven: Boeking[]; totaal: number; ondertitel: string}) {
  const perCategorie = new Map<CategorieId, number>()
  for (const b of uitgaven) perCategorie.set(b.categorie, (perCategorie.get(b.categorie) ?? 0) + b.bedrag)
  const rijen = [...perCategorie].sort((a, b) => b[1] - a[1])

  return (
    <>
      <Lijstkop
        titel="Per categorie"
        ondertitel={ondertitel}
        rechts={meervoud(rijen.length, 'categorie', 'categorieën')}
      />
      <Lijst leeg="Nog geen uitgaven in deze periode.">
        {rijen.map(([id, bedrag]) => (
          <Lijstrij
            key={id}
            pictogram={categorieen[id].pictogram}
            titel={categorieen[id].naam}
            toelichting={`${Math.round((bedrag / totaal) * 100)}% van het totaal`}
            bedrag={formatEuro(bedrag)}
          />
        ))}
      </Lijst>
    </>
  )
}

type TransactieProps = {uitgaven: Boeking[]; anker: Date; aantal: string; onWijzig: (b: Boeking) => void}

function Transacties({uitgaven, anker, aantal, onWijzig}: TransactieProps) {
  const lijst = [...uitgaven].sort((a, b) => b.datum.localeCompare(a.datum))
  return (
    <>
      <Lijstkop titel="Transacties" ondertitel={dagLang(anker)} rechts={aantal} />
      <Lijst leeg="Nog geen uitgaven op deze dag.">
        {lijst.map(b => (
          <Lijstrij
            key={b.id}
            pictogram={b.pictogram ?? categorieen[b.categorie].pictogram}
            titel={b.omschrijving}
            toelichting={`${tijd(leesDatum(b.datum))} · ${categorieen[b.categorie].naam}`}
            bedrag={`− ${formatEuro(b.bedrag)}`}
            onClick={() => onWijzig(b)}
          />
        ))}
      </Lijst>
    </>
  )
}
