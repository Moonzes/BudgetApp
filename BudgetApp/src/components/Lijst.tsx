import type {ReactNode} from 'react'
import {type PictogramId, pictogrammen} from '../data/categorieen'

export function Lijstkop({titel, ondertitel, rechts}: {titel: string; ondertitel: string; rechts: string}) {
  return (
    <div className="lijstkop">
      <div>
        <h2 className="lijstkop__titel">{titel}</h2>
        <p className="lijstkop__ondertitel">{ondertitel}</p>
      </div>
      <p className="lijstkop__rechts">{rechts}</p>
    </div>
  )
}

export function Lijst({children, leeg}: {children: ReactNode[]; leeg: string}) {
  if (children.length === 0) return <p className="lijst lijst--leeg">{leeg}</p>
  return <ul className="lijst">{children}</ul>
}

type RijProps = {
  pictogram: PictogramId
  titel: string
  toelichting: string
  bedrag: string
  positief?: boolean
  ruim?: boolean
  onClick?: () => void
}

export function Lijstrij({pictogram, titel, toelichting, bedrag, positief, ruim, onClick}: RijProps) {
  const p = pictogrammen[pictogram]
  const inhoud = (
    <>
      <span className="lijstrij__pictogram" style={{background: p.kleur}}>
        <img src={p.src} width={17} height={17} alt="" />
      </span>
      <span className="lijstrij__tekst">
        <span className="lijstrij__titel">{titel}</span>
        <span className="lijstrij__toelichting">{toelichting}</span>
      </span>
      <span className={`lijstrij__bedrag${positief ? ' lijstrij__bedrag--positief' : ''}`}>{bedrag}</span>
    </>
  )
  const klasse = `lijstrij${ruim ? ' lijstrij--ruim' : ''}`

  return (
    <li>
      {onClick ? (
        <button type="button" className={klasse} onClick={onClick}>
          {inhoud}
        </button>
      ) : (
        <div className={klasse}>{inhoud}</div>
      )}
    </li>
  )
}
