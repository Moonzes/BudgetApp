import {useState} from 'react'
import info from '../assets/icons/info.svg'
import {Lijst, Lijstkop, Lijstrij} from '../components/Lijst'
import {Overzichtskaart} from '../components/Overzichtskaart'
import {Periodekiezer} from '../components/Periodekiezer'
import {Weekvergelijking} from '../components/Weekvergelijking'
import {categorieen} from '../data/categorieen'
import type {Boeking} from '../data/types'
import {formatEuro, meervoud} from '../lib/opmaak'
import {bereik, dagKort, inPeriode, leesDatum, periodeLabel, som, vakken, verdeeldeSom, verschuif} from '../lib/periode'

type Props = {boekingen: Boeking[]; vandaag: Date; onWijzig: (b: Boeking) => void}

export function InkomstenScherm({boekingen, vandaag, onWijzig}: Props) {
  const [anker, setAnker] = useState(vandaag)
  const {van, tot} = bereik('maand', anker)
  const label = periodeLabel('maand', anker)

  const inMaand = boekingen.filter(b => inPeriode(b, van, tot))
  const inkomsten = inMaand.filter(b => b.soort === 'inkomst').sort((a, b) => b.datum.localeCompare(a.datum))
  // Zelfde rekenwijze als Uitgaven → Maandelijks: jaarlijkse uitgaven ÷ 12
  const uitgaven = boekingen.filter(b => b.soort === 'uitgave')
  const aantal = meervoud(inkomsten.length, 'boeking', 'boekingen')

  const weken = vakken('maand', anker).map(v => ({
    label: v.label,
    inkomsten: som(inkomsten.filter(b => inPeriode(b, v.van, v.tot))),
    uitgaven: verdeeldeSom(uitgaven, v.van, v.tot),
    actief: vandaag >= v.van && vandaag < v.tot,
  }))

  return (
    <>
      <div className="scherm__overzicht">
        <Periodekiezer
          label={label}
          onVorige={() => setAnker(verschuif('maand', anker, -1))}
          onVolgende={() => setAnker(verschuif('maand', anker, 1))}
        />
        <Overzichtskaart
          soort="inkomst"
          titel="Totaal inkomsten"
          totaal={som(inkomsten)}
          badge={aantal}
          grafiektitel="Inkomsten en uitgaven per week"
        >
          <Weekvergelijking
            key={label}
            weken={weken}
            totaalInkomsten={som(inkomsten)}
            totaalUitgaven={verdeeldeSom(uitgaven, van, tot)}
          />
        </Overzichtskaart>
      </div>

      <div className="scherm__details">
        <Lijstkop titel="Bijschrijvingen" ondertitel={label} rechts={aantal} />
        <Lijst leeg="Nog geen inkomsten in deze maand.">
          {inkomsten.map(b => (
            <Lijstrij
              key={b.id}
              ruim
              pictogram={b.pictogram ?? categorieen[b.categorie].pictogram}
              titel={b.omschrijving}
              toelichting={dagKort(leesDatum(b.datum))}
              bedrag={`+ ${formatEuro(b.bedrag)}`}
              positief
              onClick={() => onWijzig(b)}
            />
          ))}
        </Lijst>
        <p className="uitleg">
          <img src={info} width={16} height={16} alt="" />
          Bijschrijvingen die al zijn ontvangen.
        </p>
      </div>
    </>
  )
}
