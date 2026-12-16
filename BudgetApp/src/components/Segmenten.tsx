import type {Weergave} from '../lib/periode'

const OPTIES: [Weergave, string][] = [
  ['jaar', 'Jaarlijks'],
  ['maand', 'Maandelijks'],
  ['dag', 'Dagelijks'],
]

export function Segmenten({waarde, onChange}: {waarde: Weergave; onChange: (w: Weergave) => void}) {
  return (
    <fieldset className="segmenten">
      <legend className="visueel-verborgen">Uitgaven per periode</legend>
      {OPTIES.map(([w, label]) => (
        <button
          key={w}
          type="button"
          className="segmenten__optie"
          aria-pressed={waarde === w}
          onClick={() => onChange(w)}
        >
          {label}
        </button>
      ))}
    </fieldset>
  )
}
