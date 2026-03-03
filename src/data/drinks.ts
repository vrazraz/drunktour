import type { DrinkType, DrinkingLevel } from '../types'

export interface Drink {
  name: string
  type: DrinkType
  levels: DrinkingLevel[]
}

export const DRINKS_DB: Drink[] = [
  // === ПИВО ===
  { name: 'Светлый лагер', type: 'beer', levels: ['lite'] },
  { name: 'Пшеничное нефильтрованное', type: 'beer', levels: ['lite'] },
  { name: 'Бланш', type: 'beer', levels: ['lite'] },
  { name: 'Лёгкий эль', type: 'beer', levels: ['lite'] },
  { name: 'Радлер', type: 'beer', levels: ['lite'] },
  { name: 'Pale Ale', type: 'beer', levels: ['medium'] },
  { name: 'IPA', type: 'beer', levels: ['medium'] },
  { name: 'Amber Ale', type: 'beer', levels: ['medium'] },
  { name: 'Крафтовое пиво', type: 'beer', levels: ['medium'] },
  { name: 'Пилснер', type: 'beer', levels: ['medium'] },
  { name: 'Портер', type: 'beer', levels: ['medium'] },
  { name: 'Imperial IPA', type: 'beer', levels: ['hard'] },
  { name: 'Стаут', type: 'beer', levels: ['hard'] },
  { name: 'Барливайн', type: 'beer', levels: ['hard'] },
  { name: 'Бельгийский трипель', type: 'beer', levels: ['hard'] },
  { name: 'Двойной IPA', type: 'beer', levels: ['berserk'] },
  { name: 'Имперский стаут', type: 'beer', levels: ['berserk'] },
  { name: 'Крепкий бельгийский эль', type: 'beer', levels: ['berserk'] },
  { name: 'Тройной IPA', type: 'beer', levels: ['berserk'] },

  // === ВИНО ===
  { name: 'Просекко', type: 'wine', levels: ['lite'] },
  { name: 'Белое сухое', type: 'wine', levels: ['lite'] },
  { name: 'Розе', type: 'wine', levels: ['lite'] },
  { name: 'Москато', type: 'wine', levels: ['lite'] },
  { name: 'Пино Гриджио', type: 'wine', levels: ['medium'] },
  { name: 'Совиньон Блан', type: 'wine', levels: ['medium'] },
  { name: 'Пино Нуар', type: 'wine', levels: ['medium'] },
  { name: 'Красное сухое', type: 'wine', levels: ['medium'] },
  { name: 'Мерло', type: 'wine', levels: ['medium'] },
  { name: 'Каберне Совиньон', type: 'wine', levels: ['hard'] },
  { name: 'Мальбек', type: 'wine', levels: ['hard'] },
  { name: 'Шираз', type: 'wine', levels: ['hard'] },
  { name: 'Портвейн', type: 'wine', levels: ['hard', 'berserk'] },
  { name: 'Мадера', type: 'wine', levels: ['berserk'] },
  { name: 'Кагор', type: 'wine', levels: ['berserk'] },

  // === КОКТЕЙЛИ ===
  { name: 'Апероль Шприц', type: 'cocktails', levels: ['lite'] },
  { name: 'Мимоза', type: 'cocktails', levels: ['lite'] },
  { name: 'Беллини', type: 'cocktails', levels: ['lite'] },
  { name: 'Кир Рояль', type: 'cocktails', levels: ['lite'] },
  { name: 'Хьюго', type: 'cocktails', levels: ['lite'] },
  { name: 'Мохито', type: 'cocktails', levels: ['medium'] },
  { name: 'Маргарита', type: 'cocktails', levels: ['medium'] },
  { name: 'Космополитен', type: 'cocktails', levels: ['medium'] },
  { name: 'Дайкири', type: 'cocktails', levels: ['medium'] },
  { name: 'Пина Колада', type: 'cocktails', levels: ['medium'] },
  { name: 'Джин-тоник', type: 'cocktails', levels: ['medium'] },
  { name: 'Виски Сауэр', type: 'cocktails', levels: ['hard'] },
  { name: 'Олд Фэшн', type: 'cocktails', levels: ['hard'] },
  { name: 'Негрони', type: 'cocktails', levels: ['hard'] },
  { name: 'Манхэттен', type: 'cocktails', levels: ['hard'] },
  { name: 'Лонг Айленд', type: 'cocktails', levels: ['hard', 'berserk'] },
  { name: 'Б-52', type: 'cocktails', levels: ['berserk'] },
  { name: 'Зомби', type: 'cocktails', levels: ['berserk'] },
  { name: 'Адреналин шот', type: 'cocktails', levels: ['berserk'] },
  { name: 'Ерш-коктейль', type: 'cocktails', levels: ['berserk'] },

  // === КРЕПКОЕ ===
  { name: 'Ликёр Бейлис', type: 'spirits', levels: ['lite'] },
  { name: 'Амаретто со льдом', type: 'spirits', levels: ['lite'] },
  { name: 'Лимончелло', type: 'spirits', levels: ['lite'] },
  { name: 'Виски с колой', type: 'spirits', levels: ['medium'] },
  { name: 'Ром с колой', type: 'spirits', levels: ['medium'] },
  { name: 'Джин с тоником', type: 'spirits', levels: ['medium'] },
  { name: 'Самбука', type: 'spirits', levels: ['medium'] },
  { name: 'Виски neat', type: 'spirits', levels: ['hard'] },
  { name: 'Текила с лаймом', type: 'spirits', levels: ['hard'] },
  { name: 'Ром тёмный', type: 'spirits', levels: ['hard'] },
  { name: 'Коньяк', type: 'spirits', levels: ['hard'] },
  { name: 'Двойной виски', type: 'spirits', levels: ['berserk'] },
  { name: 'Абсент', type: 'spirits', levels: ['berserk'] },
  { name: 'Текила двойная', type: 'spirits', levels: ['berserk'] },
  { name: 'Шот водки', type: 'spirits', levels: ['berserk'] },

  // === СИДР / МЕДОВУХА ===
  { name: 'Яблочный сидр', type: 'cider', levels: ['lite'] },
  { name: 'Грушевый сидр', type: 'cider', levels: ['lite'] },
  { name: 'Ягодный сидр', type: 'cider', levels: ['lite'] },
  { name: 'Крафтовый сидр', type: 'cider', levels: ['medium'] },
  { name: 'Медовуха', type: 'cider', levels: ['medium'] },
  { name: 'Сухой сидр', type: 'cider', levels: ['medium'] },
  { name: 'Крепкий сидр', type: 'cider', levels: ['hard'] },
  { name: 'Крепкая медовуха', type: 'cider', levels: ['hard'] },
  { name: 'Ледяной сидр', type: 'cider', levels: ['berserk'] },
  { name: 'Двойная медовуха', type: 'cider', levels: ['berserk'] },

  // === БЕЗАЛКОГОЛЬНОЕ ===
  { name: 'Безалкогольный мохито', type: 'non-alcoholic', levels: ['lite', 'medium', 'hard', 'berserk'] },
  { name: 'Безалкогольное пиво', type: 'non-alcoholic', levels: ['lite', 'medium', 'hard', 'berserk'] },
  { name: 'Свежевыжатый сок', type: 'non-alcoholic', levels: ['lite', 'medium', 'hard', 'berserk'] },
  { name: 'Лимонад крафтовый', type: 'non-alcoholic', levels: ['lite', 'medium', 'hard', 'berserk'] },
  { name: 'Имбирный эль б/а', type: 'non-alcoholic', levels: ['lite', 'medium', 'hard', 'berserk'] },
  { name: 'Смузи ягодный', type: 'non-alcoholic', levels: ['lite', 'medium', 'hard', 'berserk'] },
  { name: 'Комбуча', type: 'non-alcoholic', levels: ['lite', 'medium', 'hard', 'berserk'] },
  { name: 'Матча латте', type: 'non-alcoholic', levels: ['lite', 'medium', 'hard', 'berserk'] },
]

export function getRecommendation(
  allowedTypes: DrinkType[],
  level: DrinkingLevel,
  previousDrinks: string[],
  currentDrink?: string,
): string {
  // Filter by allowed types and level, excluding previous drinks
  let eligible = DRINKS_DB.filter(
    (d) =>
      allowedTypes.includes(d.type) &&
      d.levels.includes(level) &&
      !previousDrinks.includes(d.name) &&
      d.name !== currentDrink,
  )

  // Relax level constraint if no matches
  if (eligible.length === 0) {
    eligible = DRINKS_DB.filter(
      (d) =>
        allowedTypes.includes(d.type) &&
        !previousDrinks.includes(d.name) &&
        d.name !== currentDrink,
    )
  }

  // Relax all constraints if still no matches
  if (eligible.length === 0) {
    eligible = DRINKS_DB.filter((d) => allowedTypes.includes(d.type))
  }

  // Final fallback
  if (eligible.length === 0) {
    return 'Напиток на выбор бармена'
  }

  return eligible[Math.floor(Math.random() * eligible.length)].name
}
