import dotInkomsten from '../assets/icons/dot-inkomsten.svg'
import dotUitgaven from '../assets/icons/dot-uitgaven.svg'
import {formatEuro, formatEuroKort} from '../lib/opmaak'

export type Weekpaar = {label: string; inkomsten: number; uitgaven: number; actief: boolean}

const MAX_HOOGTE = 70
const STAPPEN = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]

/** Mooie bovengrens voor de as: 282500 → 300000 (€ 3k). */
function asMaximum(waarde: number): number {
  if (waarde <= 0) return 10000
  const macht = 10 ** Math.floor(Math.log10(waarde))
  const stap = STAPPEN.find(s => s * macht >= waarde) ?? 10
  return stap * macht
}

/** Inkomsten en uitgaven naast elkaar per week, met as en legende. */
export function Weekvergelijking({weken, totaalUitgaven}: {weken: Weekpaar[]; totaalUitgaven: number}) {
  const max = asMaximum(Math.max(...weken.flatMap(w => [w.inkomsten, w.uitgaven])))
  const hoogte = (w: number) => (w > 0 ? Math.max(2, (w / max) * MAX_HOOGTE) : 0)
  const beschrijving = weken
    .map(w => `${w.label}: inkomsten ${formatEuro(w.inkomsten)}, uitgaven ${formatEuro(w.uitgaven)}`)
    .join('; ')

  return (
    <>
      <div className="weekvergelijking" role="img" aria-label={beschrijving}>
        <div className="weekvergelijking__as" aria-hidden="true">
          <span>{formatEuroKort(max)}</span>
          <span>{formatEuroKort(max / 2)}</span>
          <span>{formatEuroKort(0)}</span>
        </div>
        <div className="weekvergelijking__grafiek" aria-hidden="true">
          <div className="weekvergelijking__raster">
            <span />
            <span />
            <span />
          </div>
          <div className="weekvergelijking__kolommen">
            {weken.map(w => (
              <div key={w.label} className="weekvergelijking__kolom">
                <div className="weekvergelijking__vlak">
                  <div
                    className="weekvergelijking__staaf weekvergelijking__staaf--in"
                    style={{height: hoogte(w.inkomsten)}}
                  />
                  <div
                    className="weekvergelijking__staaf weekvergelijking__staaf--uit"
                    style={{height: hoogte(w.uitgaven)}}
                  />
                </div>
                <span className={`weekvergelijking__label${w.actief ? ' is-actief' : ''}`}>{w.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="legende">
        <span className="legende__item">
          <img src={dotInkomsten} width={8} height={8} alt="" />
          Inkomsten
        </span>
        <span className="legende__item">
          <img src={dotUitgaven} width={8} height={8} alt="" />
          Uitgaven · {formatEuro(totaalUitgaven)}
        </span>
      </div>
    </>
  )
}
