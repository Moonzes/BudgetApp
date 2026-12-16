import inActief from '../assets/icons/in-active.svg'
import inInactief from '../assets/icons/in-inactive.svg'
import outActief from '../assets/icons/out-active.svg'
import outInactief from '../assets/icons/out-inactive.svg'
import type {Soort} from '../data/types'

type Props = {tab: Soort; onTab: (tab: Soort) => void; onIngeven: () => void}

export function Hoofdnavigatie({tab, onTab, onIngeven}: Props) {
  return (
    <nav className="hoofdnavigatie" aria-label="Hoofdnavigatie">
      <div className="hoofdnavigatie__binnen">
        <button type="button" className="knop-primair" onClick={onIngeven}>
          <span className="knop-primair__plus" aria-hidden="true">
            +
          </span>
          {tab === 'inkomst' ? 'Inkomsten ingeven' : 'Uitgave ingeven'}
        </button>
        <div className="hoofdtabs">
          <button
            type="button"
            className="hoofdtabs__tab"
            aria-current={tab === 'inkomst' ? 'page' : undefined}
            onClick={() => onTab('inkomst')}
          >
            <img src={tab === 'inkomst' ? inActief : inInactief} width={19} height={19} alt="" />
            Inkomsten
          </button>
          <button
            type="button"
            className="hoofdtabs__tab"
            aria-current={tab === 'uitgave' ? 'page' : undefined}
            onClick={() => onTab('uitgave')}
          >
            <img src={tab === 'uitgave' ? outActief : outInactief} width={19} height={19} alt="" />
            Uitgaven
          </button>
        </div>
      </div>
    </nav>
  )
}
