import {categorieen} from './categorieen'
import type {Boeking} from './types'

/** Excel-bestand (CSV) met al je boekingen. Puntkomma en komma, zoals Excel in België verwacht. */
export function maakCsv(boekingen: Boeking[]): string {
  const kop = ['Datum', 'Tijd', 'Soort', 'Omschrijving', 'Categorie', 'Bedrag', 'Jaarlijks']
  const rijen = [...boekingen]
    .sort((a, b) => a.datum.localeCompare(b.datum))
    .map(b => [
      b.datum.slice(0, 10),
      b.datum.slice(11, 16),
      b.soort === 'inkomst' ? 'Inkomst' : 'Uitgave',
      b.omschrijving,
      categorieen[b.categorie]?.naam ?? b.categorie,
      (b.bedrag / 100).toFixed(2).replace('.', ','),
      b.jaarlijks ? 'ja' : '',
    ])
  // ﻿ zorgt dat Excel letters als é juist toont
  return `﻿${[kop, ...rijen].map(r => r.map(veld).join(';')).join('\r\n')}`
}

function veld(waarde: string): string {
  // Tekst die met = + - @ begint, zou Excel als formule uitvoeren: maak er gewone tekst van
  const veilig = /^[=+\-@\t\r]/.test(waarde) ? `'${waarde}` : waarde
  return /[;"\r\n]/.test(veilig) ? `"${veilig.replaceAll('"', '""')}"` : veilig
}

/** Op gsm via het deelmenu (bewaren in Bestanden, mailen…), op computer als download. */
export async function bewaarBestand(inhoud: string, naam: string) {
  const bestand = new File([inhoud], naam, {type: 'text/csv'})
  if (navigator.canShare?.({files: [bestand]})) {
    try {
      await navigator.share({files: [bestand], title: naam})
      return
    } catch (e) {
      if ((e as Error).name === 'AbortError') return
      // Delen lukt niet: dan gewoon downloaden
    }
  }
  const url = URL.createObjectURL(bestand)
  const link = document.createElement('a')
  link.href = url
  link.download = naam
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
