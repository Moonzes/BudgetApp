import {formatEuro} from '../lib/opmaak'

export type Staaf = {id: string; label: string; waarde: number; actief: boolean}

const MAX_HOOGTE = 46

/** Eén reeks staven, bv. uitgaven per maand, week of dagdeel. */
export function Staafdiagram({staven}: {staven: Staaf[]}) {
  const max = Math.max(...staven.map(s => s.waarde), 1)
  const smal = staven.length > 6
  const beschrijving = staven.map(s => `${s.label}: ${formatEuro(s.waarde)}`).join(', ')

  return (
    <div className="staafdiagram" role="img" aria-label={beschrijving}>
      <div className="staafdiagram__raster" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="staafdiagram__kolommen" aria-hidden="true">
        {staven.map(s => (
          <div key={s.id} className="staafdiagram__kolom">
            <div className="staafdiagram__vlak">
              {s.waarde > 0 && (
                <div
                  className={`staafdiagram__staaf${smal ? ' staafdiagram__staaf--smal' : ''}${s.actief ? ' is-actief' : ''}`}
                  style={{height: Math.max(2, (s.waarde / max) * MAX_HOOGTE)}}
                />
              )}
            </div>
            <span className={`staafdiagram__label${s.actief ? ' is-actief' : ''}`}>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
