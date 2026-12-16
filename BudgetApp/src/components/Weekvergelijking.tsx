import {useState} from 'react'
import dotInkomsten from '../assets/icons/dot-inkomsten.svg'
import dotUitgaven from '../assets/icons/dot-uitgaven.svg'
import {formatEuro, formatEuroKort} from '../lib/opmaak'

export type Weekpaar = {label: string; inkomsten: number; uitgaven: number; actief: boolean}

const MAX_HOOGTE = 70
// Een kleine uitgave naast een groot salaris blijft zo toch zichtbaar
const MIN_HOOGTE = 5
const STAPPEN = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]

/** Mooie bovengrens voor de as: 282500 → 300000 (€ 3k). */
function asMaximum(waarde: number): number {
  if (waarde <= 0) return 10000
  const macht = 10 ** Math.floor(Math.log10(waarde))
  const stap = STAPPEN.find(s => s * macht >= waarde) ?? 10
  return stap * macht
}

type Props = {weken: Weekpaar[]; totaalInkomsten: number; totaalUitgaven: number}

/** Inkomsten en uitgaven naast elkaar per week. Tik op een week voor de bedragen. */
export function Weekvergelijking({weken, totaalInkomsten, totaalUitgaven}: Props) {
  const [gekozen, setGekozen] = useState(() =>
    Math.max(
      0,
      weken.findIndex(w => w.actief),
    ),
  )
  const max = asMaximum(Math.max(...weken.flatMap(w => [w.inkomsten, w.uitgaven])))
  const hoogte = (w: number) => (w > 0 ? Math.max(MIN_HOOGTE, (w / max) * MAX_HOOGTE) : 0)
  const week = weken[gekozen] ?? weken[0]

  return (
    <>
      <div className="weekvergelijking">
        <div className="weekvergelijking__as" aria-hidden="true">
          <span>{formatEuroKort(max)}</span>
          <span>{formatEuroKort(max / 2)}</span>
          <span>{formatEuroKort(0)}</span>
        </div>
        <div className="weekvergelijking__grafiek">
          <div className="weekvergelijking__raster" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="weekvergelijking__kolommen">
            {weken.map((w, i) => (
              <button
                key={w.label}
                type="button"
                className="weekvergelijking__kolom"
                aria-pressed={i === gekozen}
                aria-label={`Week ${w.label}: inkomsten ${formatEuro(w.inkomsten)}, uitgaven ${formatEuro(w.uitgaven)}`}
                onClick={() => setGekozen(i)}
              >
                <span className="weekvergelijking__vlak">
                  <span
                    className="weekvergelijking__staaf weekvergelijking__staaf--in"
                    style={{height: hoogte(w.inkomsten)}}
                  />
                  <span
                    className="weekvergelijking__staaf weekvergelijking__staaf--uit"
                    style={{height: hoogte(w.uitgaven)}}
                  />
                </span>
                <span className={`weekvergelijking__label${w.actief ? ' is-actief' : ''}`}>{w.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="weekdetail" aria-live="polite">
        <span className="weekdetail__titel">Week {week.label}</span>
        <span className="legende__item">
          <img src={dotInkomsten} width={8} height={8} alt="" />
          {formatEuro(week.inkomsten)}
        </span>
        <span className="legende__item">
          <img src={dotUitgaven} width={8} height={8} alt="" />
          {formatEuro(week.uitgaven)}
        </span>
      </div>

      <div className="legende">
        <span className="legende__item">
          <img src={dotInkomsten} width={8} height={8} alt="" />
          Inkomsten · {formatEuro(totaalInkomsten)}
        </span>
        <span className="legende__item">
          <img src={dotUitgaven} width={8} height={8} alt="" />
          Uitgaven · {formatEuro(totaalUitgaven)}
        </span>
      </div>
    </>
  )
}
