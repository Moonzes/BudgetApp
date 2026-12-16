const euro = new Intl.NumberFormat('nl-BE', {style: 'currency', currency: 'EUR'})
const getal = new Intl.NumberFormat('nl-BE', {maximumFractionDigits: 1})

/** 328000 → "€ 3.280,00" */
export function formatEuro(cent: number): string {
  // Een vaste spatie na het euroteken, zoals in het ontwerp
  return euro.format(cent / 100).replace(/€\s*/, '€ ')
}

/** Asetiket voor grafieken: 300000 → "€ 3k", 150000 → "€ 1,5k" */
export function formatEuroKort(cent: number): string {
  const e = cent / 100
  return e >= 1000 ? `€ ${getal.format(e / 1000)}k` : `€ ${getal.format(e)}`
}

/** "49,99" of "49.99" → 4999; ongeldig → null */
export function leesBedrag(tekst: string): number | null {
  const schoon = tekst.trim().replace(/\s|€/g, '')
  if (!/^\d+([.,]\d{0,2})?$/.test(schoon)) return null
  const waarde = Math.round(Number.parseFloat(schoon.replace(',', '.')) * 100)
  return waarde > 0 ? waarde : null
}

/** Bedrag in cent naar invoertekst: 4999 → "49,99" */
export function bedragAlsTekst(cent: number): string {
  return (cent / 100).toFixed(2).replace('.', ',')
}

export function hoofdletter(tekst: string): string {
  return tekst.charAt(0).toUpperCase() + tekst.slice(1)
}

export function meervoud(n: number, enkel: string, meer: string): string {
  return `${n} ${n === 1 ? enkel : meer}`
}
