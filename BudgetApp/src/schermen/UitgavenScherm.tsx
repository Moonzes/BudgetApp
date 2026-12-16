import {useState} from 'react'
import info from '../assets/icons/info.svg'
import {Lijst, Lijstkop, Lijstrij} from '../components/Lijst'
import {Overzichtskaart} from '../components/Overzichtskaart'
import {Periodekiezer} from '../components/Periodekiezer'
import {Segmenten} from '../components/Segmenten'
import {Staafdiagram} from '../components/Staafdiagram'
import {type CategorieId, categorieen} from '../data/categorieen'
import type {Boeking} from '../data/types'
import {formatEuro, meervoud} from '../lib/opmaak'
import {
  aandeel,
  bereik,
  dagKort,
  dagLang,
  inPeriode,
  isHuidigePeriode,
  leesDatum,
  periodeLabel,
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

  // Per dag: de echte betalingen. Per maand en jaar: jaarlijkse uitgaven verdeeld over 12 maanden.
  const telt = (b: Boeking, v: Date, t: Date) =>
    weergave === 'dag' ? (inPeriode(b, v, t) ? b.bedrag : 0) : aandeel(b, v, t)

  const uitgaven = boekingen.filter(b => b.soort === 'uitgave' && telt(b, van, tot) > 0)
  const totaal = uitgaven.reduce((s, b) => s + telt(b, van, tot), 0)
  const aantal = meervoud(uitgaven.length, 'boeking', 'boekingen')
  const huidig = isHuidigePeriode(weergave, anker, vandaag)

  let badge = aantal
  if (huidig && weergave === 'jaar') badge = 'Dit jaar'
  if (huidig && weergave === 'maand') badge = 'Deze maand'

  const staven = vakken(weergave, anker).map(v => ({
    id: v.van.toISOString(),
    label: v.label,
    waarde: uitgaven.reduce((s, b) => s + telt(b, v.van, v.tot), 0),
    actief: vandaag >= v.van && vandaag < v.tot,
  }))

  const perCategorie = new Map<CategorieId, number>()
  for (const b of uitgaven) perCategorie.set(b.categorie, (perCategorie.get(b.categorie) ?? 0) + telt(b, van, tot))

  const jaarlijkse = uitgaven.filter(b => b.jaarlijks).sort((a, b) => a.datum.localeCompare(b.datum))
  const jaarlijksDeel = jaarlijkse.reduce((s, b) => s + telt(b, van, tot), 0)

  function wisselWeergave(w: Weergave) {
    setWeergave(w)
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
          <>
            <PerCategorie
              perCategorie={perCategorie}
              totaal={totaal}
              ondertitel={`Verdeling in ${weergave === 'jaar' ? anker.getFullYear() : anker.toLocaleDateString('nl-BE', {month: 'long'})}`}
            />
            {weergave === 'maand' && jaarlijksDeel > 0 && (
              <p className="uitleg">
                <img src={info} width={16} height={16} alt="" />
                Inclusief {formatEuro(jaarlijksDeel)} aan jaarlijkse uitgaven (÷ 12).
              </p>
            )}
            {weergave === 'jaar' && jaarlijkse.length > 0 && (
              <JaarlijkseUitgaven lijst={jaarlijkse} onWijzig={onWijzig} />
            )}
          </>
        )}
      </div>
    </>
  )
}

type PerCategorieProps = {perCategorie: Map<CategorieId, number>; totaal: number; ondertitel: string}

function PerCategorie({perCategorie, totaal, ondertitel}: PerCategorieProps) {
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

function JaarlijkseUitgaven({lijst, onWijzig}: {lijst: Boeking[]; onWijzig: (b: Boeking) => void}) {
  return (
    <>
      <Lijstkop
        titel="Jaarlijkse uitgaven"
        ondertitel="Per maand telt 1/12 mee"
        rechts={meervoud(lijst.length, 'boeking', 'boekingen')}
      />
      <Lijst leeg="">
        {lijst.map(b => (
          <Lijstrij
            key={b.id}
            pictogram={b.pictogram ?? categorieen[b.categorie].pictogram}
            titel={b.omschrijving}
            toelichting={`${dagKort(leesDatum(b.datum))} · ${formatEuro(b.bedrag / 12)} per maand`}
            bedrag={`− ${formatEuro(b.bedrag)}`}
            onClick={() => onWijzig(b)}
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
            toelichting={`${tijd(leesDatum(b.datum))} · ${categorieen[b.categorie].naam}${b.jaarlijks ? ' · jaarlijks' : ''}`}
            bedrag={`− ${formatEuro(b.bedrag)}`}
            onClick={() => onWijzig(b)}
          />
        ))}
      </Lijst>
    </>
  )
}
