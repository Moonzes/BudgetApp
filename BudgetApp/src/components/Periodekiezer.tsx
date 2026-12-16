import cal from '../assets/icons/cal.svg'
import left from '../assets/icons/left.svg'
import right from '../assets/icons/right.svg'

type Props = {label: string; onVorige: () => void; onVolgende: () => void}

export function Periodekiezer({label, onVorige, onVolgende}: Props) {
  return (
    <div className="periodekiezer">
      <button type="button" className="periodekiezer__knop" aria-label="Vorige periode" onClick={onVorige}>
        <img src={left} width={18} height={18} alt="" />
      </button>
      <p className="periodekiezer__label" aria-live="polite">
        <img src={cal} width={16} height={16} alt="" />
        {label}
      </p>
      <button type="button" className="periodekiezer__knop" aria-label="Volgende periode" onClick={onVolgende}>
        <img src={right} width={18} height={18} alt="" />
      </button>
    </div>
  )
}
