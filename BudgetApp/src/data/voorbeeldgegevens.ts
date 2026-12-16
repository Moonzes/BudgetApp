import type {CategorieId, PictogramId} from './categorieen'
import type {Boeking, Soort} from './types'

// Nepgegevens voor fase 2. In fase 3 komen de echte gegevens uit Firebase.

const LAATSTE_DAG = '2026-12-16T23:59'

let volgnummer = 0
function boeking(
  soort: Soort,
  omschrijving: string,
  euro: number,
  categorie: CategorieId,
  datum: string,
  pictogram?: PictogramId,
): Boeking {
  volgnummer += 1
  return {id: `v${volgnummer}`, soort, omschrijving, bedrag: Math.round(euro * 100), categorie, datum, pictogram}
}

/** Vaste "willekeurige" getallen, zodat de nepgegevens bij elke start gelijk zijn. */
function maakToeval(zaad: number) {
  let s = zaad
  return (min: number, max: number) => {
    s = (s * 1103515245 + 12345) % 2147483648
    return Math.round((min + (s / 2147483648) * (max - min)) * 100) / 100
  }
}

function d(maand: number, dag: number, tijd: string) {
  return `2026-${String(maand + 1).padStart(2, '0')}-${String(dag).padStart(2, '0')}T${tijd}`
}

function maakVoorbeeldgegevens(): Boeking[] {
  const toeval = maakToeval(42)
  const lijst: Boeking[] = []

  for (let m = 0; m < 12; m++) {
    const laatste = new Date(2026, m + 1, 0).getDate()

    lijst.push(boeking('inkomst', 'Salaris', 2825, 'salaris', d(m, 1, '09:00')))
    if (m % 3 === 2 && m !== 11) lijst.push(boeking('inkomst', 'Spaarrente', 35, 'rente', d(m, 15, '06:00')))
    if (m % 4 === 1)
      lijst.push(boeking('inkomst', 'Freelanceproject', toeval(300, 600), 'freelance', d(m, 20, '10:00')))

    if (m === 11) continue // december staat hieronder, precies zoals in Figma

    lijst.push(boeking('uitgave', 'Huur', 780, 'wonen', d(m, 1, '07:30')))
    lijst.push(boeking('uitgave', 'Energie', toeval(150, 210), 'wonen', d(m, 5, '07:30')))
    lijst.push(boeking('uitgave', 'Treinabonnement', 165, 'vervoer', d(m, 2, '08:00')))
    lijst.push(boeking('uitgave', 'Tanken', toeval(55, 95), 'vervoer', d(m, 18, '17:40')))
    for (let dag = 3; dag <= laatste; dag += 7) {
      lijst.push(boeking('uitgave', 'Supermarkt', toeval(70, 125), 'boodschappen', d(m, dag, '10:15')))
    }
    lijst.push(boeking('uitgave', 'Restaurant', toeval(40, 90), 'eten', d(m, 14, '19:45')))
    lijst.push(boeking('uitgave', 'Internet en gsm', 65, 'overig', d(m, 10, '07:00')))
    lijst.push(boeking('uitgave', 'Kleding', toeval(20, 160), 'overig', d(m, 22, '15:20')))
  }

  // December 2026
  lijst.push(
    boeking('inkomst', 'Freelanceproject', 420, 'freelance', d(11, 15, '11:00')),
    boeking('inkomst', 'Spaarrente', 35, 'rente', d(11, 15, '06:00')),
    boeking('uitgave', 'Huur', 780, 'wonen', d(11, 1, '07:30')),
    boeking('uitgave', 'Energie', 200, 'wonen', d(11, 5, '07:30')),
    boeking('uitgave', 'Treinabonnement', 165, 'vervoer', d(11, 2, '08:00')),
    boeking('uitgave', 'Supermarkt', 96.4, 'boodschappen', d(11, 3, '10:15')),
    boeking('uitgave', 'Internet en gsm', 65, 'overig', d(11, 6, '07:00')),
    boeking('uitgave', 'Supermarkt', 112.3, 'boodschappen', d(11, 10, '10:15')),
    boeking('uitgave', 'Tanken', 86.3, 'vervoer', d(11, 12, '17:40')),
    boeking('uitgave', 'Kerstcadeaus', 135, 'overig', d(11, 13, '14:00')),
    boeking('uitgave', 'Restaurant', 73.1, 'eten', d(11, 13, '19:45')),
    boeking('uitgave', 'Supermarkt', 121.6, 'boodschappen', d(11, 15, '10:15')),
    // Woensdag 16 december: de vier transacties uit het ontwerp
    boeking('uitgave', 'Supermarkt', 14.9, 'boodschappen', d(11, 16, '08:42')),
    boeking('uitgave', 'NS', 8.75, 'vervoer', d(11, 16, '10:15')),
    boeking('uitgave', 'Lunchzaak', 19.5, 'eten', d(11, 16, '12:35')),
    boeking('uitgave', 'Koffiebar', 4.2, 'eten', d(11, 16, '16:20'), 'coffee'),
  )

  return lijst.filter(b => b.datum <= LAATSTE_DAG)
}

export const voorbeeldgegevens = maakVoorbeeldgegevens()
