import type {ReactNode} from 'react'
import type {Soort} from '../data/types'
import {formatEuro} from '../lib/opmaak'

type Props = {
  soort: Soort
  titel: string
  totaal: number
  badge: string
  grafiektitel: string
  children: ReactNode
}

/** Donkere kaart met het totaal van de periode en een grafiek. */
export function Overzichtskaart({soort, titel, totaal, badge, grafiektitel, children}: Props) {
  return (
    <section className="overzicht" aria-label={titel}>
      <div className="overzicht__kop">
        <h2 className="overzicht__titel">{titel}</h2>
        <span className={`overzicht__badge overzicht__badge--${soort}`}>{badge}</span>
      </div>
      <p className="overzicht__totaal">{formatEuro(totaal)}</p>
      <h3 className="overzicht__grafiektitel">{grafiektitel}</h3>
      {children}
    </section>
  )
}
