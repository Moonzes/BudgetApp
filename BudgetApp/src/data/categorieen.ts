import basket from '../assets/icons/basket.svg'
import coffee from '../assets/icons/coffee.svg'
import dots from '../assets/icons/dots.svg'
import food from '../assets/icons/food.svg'
import home from '../assets/icons/home.svg'
import interest from '../assets/icons/interest.svg'
import spark from '../assets/icons/spark.svg'
import train from '../assets/icons/train.svg'
import work from '../assets/icons/work.svg'
import type {Soort} from './types'

/** Pictogram met de achtergrondkleur van zijn tegel, zoals in Figma. */
export const pictogrammen = {
  work: {src: work, kleur: '#e8f1cb'},
  spark: {src: spark, kleur: '#ece3fa'},
  interest: {src: interest, kleur: '#dfedf8'},
  home: {src: home, kleur: '#ece3fa'},
  basket: {src: basket, kleur: '#f7e8d9'},
  train: {src: train, kleur: '#dfedf8'},
  coffee: {src: coffee, kleur: '#f7e8d9'},
  food: {src: food, kleur: '#f5e2e8'},
  dots: {src: dots, kleur: '#eceaf0'},
} as const

export type PictogramId = keyof typeof pictogrammen

type Categorie = {naam: string; soort: Soort; pictogram: PictogramId}

export const categorieen = {
  salaris: {naam: 'Salaris', soort: 'inkomst', pictogram: 'work'},
  freelance: {naam: 'Freelance', soort: 'inkomst', pictogram: 'spark'},
  rente: {naam: 'Rente', soort: 'inkomst', pictogram: 'interest'},
  wonen: {naam: 'Wonen', soort: 'uitgave', pictogram: 'home'},
  boodschappen: {naam: 'Boodschappen', soort: 'uitgave', pictogram: 'basket'},
  vervoer: {naam: 'Vervoer', soort: 'uitgave', pictogram: 'train'},
  eten: {naam: 'Eten & drinken', soort: 'uitgave', pictogram: 'food'},
  overig: {naam: 'Overig', soort: 'uitgave', pictogram: 'dots'},
} as const satisfies Record<string, Categorie>

export type CategorieId = keyof typeof categorieen

export function categorieenVoor(soort: Soort): CategorieId[] {
  return (Object.keys(categorieen) as CategorieId[]).filter(id => categorieen[id].soort === soort)
}
