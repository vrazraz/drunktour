export type DrinkingLevel = 'lite' | 'medium' | 'hard' | 'berserk'
export type DrinkType = 'beer' | 'wine' | 'cocktails' | 'spirits' | 'cider' | 'non-alcoholic'
export type Budget = 'cheap' | 'medium' | 'expensive'
export type Screen =
  | 'home'
  | 'setup'
  | 'participants'
  | 'generating'
  | 'route'
  | 'venue-recommendations'
  | 'venue-drinking'
  | 'final'

export interface Participant {
  id: string
  name: string
  level: DrinkingLevel
  allowedTypes: DrinkType[]
  score: number
  rerolls: number
  drinksCompleted: number
}

export interface Venue {
  id: string
  name: string
  address: string
  lat: number
  lng: number
  categories: string[]
}

export interface DrinkRecommendation {
  participantId: string
  drinkName: string
  points: number
  completed: boolean
}

export const LEVEL_LABELS: Record<DrinkingLevel, string> = {
  lite: 'Лайт',
  medium: 'Средний',
  hard: 'Хард',
  berserk: 'Берсерк',
}

export const DRINK_TYPE_LABELS: Record<DrinkType, string> = {
  beer: 'Пиво',
  wine: 'Вино',
  cocktails: 'Коктейли',
  spirits: 'Крепкое',
  cider: 'Сидр / Медовуха',
  'non-alcoholic': 'Безалкогольное',
}

export const BUDGET_LABELS: Record<Budget, string> = {
  cheap: 'Дёшево',
  medium: 'Средне',
  expensive: 'Дорого',
}

export const BUDGET_ICONS: Record<Budget, string> = {
  cheap: '$',
  medium: '$$',
  expensive: '$$$',
}

export const LEVEL_VENUE_COUNT: Record<DrinkingLevel, [number, number]> = {
  lite: [2, 3],
  medium: [3, 4],
  hard: [4, 6],
  berserk: [6, 8],
}

export const LEVEL_POINTS: Record<DrinkingLevel, number> = {
  lite: 3,
  medium: 4,
  hard: 5,
  berserk: 5,
}

export interface City {
  name: string
  lat: number
  lng: number
}

export const CITIES: City[] = [
  { name: 'Москва', lat: 55.7558, lng: 37.6173 },
  { name: 'Санкт-Петербург', lat: 59.9343, lng: 30.3351 },
  { name: 'Новосибирск', lat: 55.0084, lng: 82.9357 },
  { name: 'Екатеринбург', lat: 56.8389, lng: 60.6057 },
  { name: 'Казань', lat: 55.7887, lng: 49.1221 },
  { name: 'Нижний Новгород', lat: 56.2965, lng: 43.9361 },
  { name: 'Красноярск', lat: 56.0153, lng: 92.8932 },
  { name: 'Самара', lat: 53.1959, lng: 50.1002 },
  { name: 'Уфа', lat: 54.7388, lng: 55.9721 },
  { name: 'Ростов-на-Дону', lat: 47.2357, lng: 39.7015 },
  { name: 'Краснодар', lat: 45.0355, lng: 38.9753 },
  { name: 'Воронеж', lat: 51.6720, lng: 39.1843 },
  { name: 'Пермь', lat: 58.0105, lng: 56.2502 },
  { name: 'Волгоград', lat: 48.7080, lng: 44.5133 },
  { name: 'Тюмень', lat: 57.1522, lng: 65.5272 },
  { name: 'Омск', lat: 54.9885, lng: 73.3242 },
  { name: 'Челябинск', lat: 55.1644, lng: 61.4368 },
  { name: 'Сочи', lat: 43.6028, lng: 39.7342 },
  { name: 'Калининград', lat: 54.7104, lng: 20.4522 },
  { name: 'Владивосток', lat: 43.1332, lng: 131.9113 },
]
