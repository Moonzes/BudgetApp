import type {Boeking} from '../data/types'
import {hoofdletter} from './opmaak'

export type Weergave = 'jaar' | 'maand' | 'dag'

/** Een deel van de periode, bv. een maand in een jaar of een week in een maand. */
export type Vak = {label: string; van: Date; tot: Date}

const MAANDLETTERS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']

export function leesDatum(tekst: string): Date {
  const [dag, tijd = '00:00'] = tekst.split('T')
  const [j, m, d] = dag.split('-').map(Number)
  const [u, min] = tijd.split(':').map(Number)
  return new Date(j, m - 1, d, u, min)
}

export function bereik(weergave: Weergave, anker: Date): {van: Date; tot: Date} {
  const j = anker.getFullYear()
  const m = anker.getMonth()
  const d = anker.getDate()
  if (weergave === 'jaar') return {van: new Date(j, 0, 1), tot: new Date(j + 1, 0, 1)}
  if (weergave === 'maand') return {van: new Date(j, m, 1), tot: new Date(j, m + 1, 1)}
  return {van: new Date(j, m, d), tot: new Date(j, m, d + 1)}
}

export function verschuif(weergave: Weergave, anker: Date, stap: number): Date {
  const j = anker.getFullYear()
  const m = anker.getMonth()
  const d = anker.getDate()
  if (weergave === 'jaar') return new Date(j + stap, m, 1)
  if (weergave === 'maand') return new Date(j, m + stap, 1)
  return new Date(j, m, d + stap)
}

export function inPeriode(boeking: Boeking, van: Date, tot: Date): boolean {
  const t = leesDatum(boeking.datum)
  return t >= van && t < tot
}

export function vakken(weergave: Weergave, anker: Date): Vak[] {
  const j = anker.getFullYear()
  const m = anker.getMonth()
  const d = anker.getDate()

  if (weergave === 'jaar') {
    return MAANDLETTERS.map((label, i) => ({label, van: new Date(j, i, 1), tot: new Date(j, i + 1, 1)}))
  }
  if (weergave === 'maand') {
    const laatste = new Date(j, m + 1, 0).getDate()
    const lijst: Vak[] = []
    for (let start = 1; start <= laatste; start += 7) {
      const eind = Math.min(start + 6, laatste)
      lijst.push({label: `${start}–${eind}`, van: new Date(j, m, start), tot: new Date(j, m, eind + 1)})
    }
    return lijst
  }
  const dagdelen: [string, number, number][] = [
    ['Nacht', 0, 6],
    ['Ochtend', 6, 12],
    ['Middag', 12, 18],
    ['Avond', 18, 24],
  ]
  return dagdelen.map(([label, van, tot]) => ({label, van: new Date(j, m, d, van), tot: new Date(j, m, d, tot)}))
}

export function isHuidigePeriode(weergave: Weergave, anker: Date, vandaag: Date): boolean {
  const {van, tot} = bereik(weergave, anker)
  return vandaag >= van && vandaag < tot
}

/** "2026", "December 2026" of "Wo 16 december 2026" */
export function periodeLabel(weergave: Weergave, anker: Date): string {
  if (weergave === 'jaar') return String(anker.getFullYear())
  if (weergave === 'maand') {
    return hoofdletter(anker.toLocaleDateString('nl-BE', {month: 'long', year: 'numeric'}))
  }
  const weekdag = anker.toLocaleDateString('nl-BE', {weekday: 'short'}).replace('.', '')
  const rest = anker.toLocaleDateString('nl-BE', {day: 'numeric', month: 'long', year: 'numeric'})
  return `${hoofdletter(weekdag)} ${rest}`
}

/** "Woensdag 16 december" */
export function dagLang(datum: Date): string {
  return hoofdletter(datum.toLocaleDateString('nl-BE', {weekday: 'long', day: 'numeric', month: 'long'}))
}

/** "15 december" */
export function dagKort(datum: Date): string {
  return datum.toLocaleDateString('nl-BE', {day: 'numeric', month: 'long'})
}

/** "08:42" */
export function tijd(datum: Date): string {
  return datum.toLocaleTimeString('nl-BE', {hour: '2-digit', minute: '2-digit'})
}

/**
 * Hoeveel een boeking meetelt in [van, tot).
 * Een jaarlijkse uitgave wordt verdeeld: 1/12 per maand van haar kalenderjaar,
 * en binnen een maand naar rato van het aantal dagen (voor de weekstaven).
 * Al het andere telt volledig op de dag zelf.
 */
export function aandeel(boeking: Boeking, van: Date, tot: Date): number {
  if (!(boeking.soort === 'uitgave' && boeking.jaarlijks)) return inPeriode(boeking, van, tot) ? boeking.bedrag : 0

  const jaar = leesDatum(boeking.datum).getFullYear()
  let totaal = 0
  for (let m = 0; m < 12; m++) {
    const maandVan = new Date(jaar, m, 1)
    const maandTot = new Date(jaar, m + 1, 1)
    const start = Math.max(maandVan.getTime(), van.getTime())
    const eind = Math.min(maandTot.getTime(), tot.getTime())
    if (eind > start) totaal += (boeking.bedrag / 12) * ((eind - start) / (maandTot.getTime() - maandVan.getTime()))
  }
  return totaal
}

export function verdeeldeSom(boekingen: Boeking[], van: Date, tot: Date): number {
  return boekingen.reduce((totaal, b) => totaal + aandeel(b, van, tot), 0)
}

export function som(boekingen: Boeking[]): number {
  return boekingen.reduce((totaal, b) => totaal + b.bedrag, 0)
}
