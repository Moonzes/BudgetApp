import type {CategorieId, PictogramId} from './categorieen'

export type Soort = 'inkomst' | 'uitgave'

export type Boeking = {
  id: string
  soort: Soort
  omschrijving: string
  /** Bedrag in eurocent, altijd positief. */
  bedrag: number
  categorie: CategorieId
  /** Lokale datum en tijd, bv. "2026-12-16T08:42". */
  datum: string
  /** Eigen pictogram; anders dat van de categorie. */
  pictogram?: PictogramId
  /** Jaarlijkse uitgave: telt in de maandweergave voor 1/12 mee in elke maand van dat kalenderjaar. */
  jaarlijks?: boolean
}
