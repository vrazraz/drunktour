import type { Venue } from '../types'

const API_KEY = import.meta.env.VITE_TWOGIS_API_KEY || ''
const CATALOG_URL = 'https://catalog.api.2gis.com/3.0/items'

interface TwoGisItem {
  id: string
  name: string
  address_name?: string
  point?: { lat: number; lon: number }
  rubrics?: Array<{ name: string }>
}

interface TwoGisResponse {
  result?: {
    items?: TwoGisItem[]
  }
}

export async function searchVenues(
  lat: number,
  lng: number,
  radius: number = 1500,
  count: number = 10,
): Promise<Venue[]> {
  if (!API_KEY) {
    return getMockVenues(lat, lng, count)
  }

  try {
    const queries = ['бар', 'паб', 'пивная']
    const allItems: TwoGisItem[] = []

    for (const q of queries) {
      const url = new URL(CATALOG_URL)
      url.searchParams.set('q', q)
      url.searchParams.set('point', `${lng},${lat}`)
      url.searchParams.set('radius', String(radius))
      url.searchParams.set('key', API_KEY)
      url.searchParams.set('type', 'branch')
      url.searchParams.set('sort_point', `${lng},${lat}`)
      url.searchParams.set('sort', 'distance')
      url.searchParams.set('page_size', String(count))
      url.searchParams.set('fields', 'items.point,items.rubrics')

      const response = await fetch(url.toString())
      if (!response.ok) continue

      const data = (await response.json()) as TwoGisResponse
      if (data.result?.items) {
        allItems.push(...data.result.items)
      }
    }

    // Deduplicate by ID
    const uniqueMap = new Map<string, TwoGisItem>()
    for (const item of allItems) {
      if (item.point && !uniqueMap.has(item.id)) {
        uniqueMap.set(item.id, item)
      }
    }

    const venues: Venue[] = Array.from(uniqueMap.values())
      .slice(0, count)
      .map((item) => ({
        id: item.id,
        name: item.name,
        address: item.address_name || 'Адрес не указан',
        lat: item.point!.lat,
        lng: item.point!.lon,
        categories: item.rubrics?.map((r) => r.name) || ['Бар'],
      }))

    if (venues.length === 0) {
      return getMockVenues(lat, lng, count)
    }

    return venues
  } catch {
    return getMockVenues(lat, lng, count)
  }
}

export async function searchReplacementVenue(
  lat: number,
  lng: number,
  excludeIds: string[],
): Promise<Venue | null> {
  if (!API_KEY) {
    const mockVenues = getMockVenues(lat, lng, 5)
    return mockVenues.find((v) => !excludeIds.includes(v.id)) || null
  }

  try {
    const url = new URL(CATALOG_URL)
    url.searchParams.set('q', 'бар')
    url.searchParams.set('point', `${lng},${lat}`)
    url.searchParams.set('radius', '500')
    url.searchParams.set('key', API_KEY)
    url.searchParams.set('type', 'branch')
    url.searchParams.set('sort_point', `${lng},${lat}`)
    url.searchParams.set('sort', 'distance')
    url.searchParams.set('page_size', '10')
    url.searchParams.set('fields', 'items.point,items.rubrics')

    const response = await fetch(url.toString())
    if (!response.ok) return null

    const data = (await response.json()) as TwoGisResponse
    const items = data.result?.items || []

    const replacement = items.find(
      (item) => item.point && !excludeIds.includes(item.id),
    )
    if (!replacement || !replacement.point) return null

    return {
      id: replacement.id,
      name: replacement.name,
      address: replacement.address_name || 'Адрес не указан',
      lat: replacement.point.lat,
      lng: replacement.point.lon,
      categories: replacement.rubrics?.map((r) => r.name) || ['Бар'],
    }
  } catch {
    return null
  }
}

// Mock venues scattered around the given coordinates
function getMockVenues(centerLat: number, centerLng: number, count: number): Venue[] {
  const mockBars = [
    { name: 'Бар "Хмельной кот"', address: 'ул. Пушкина, 10' },
    { name: 'Паб "Тёмная лошадка"', address: 'пр. Ленина, 42' },
    { name: 'Бар "Золотая пинта"', address: 'ул. Гагарина, 15' },
    { name: 'Крафт-бар "Хмель и солод"', address: 'ул. Мира, 28' },
    { name: 'Паб "Старый друг"', address: 'ул. Советская, 7' },
    { name: 'Бар "Ночной дозор"', address: 'пр. Победы, 33' },
    { name: 'Коктейль-бар "Миксер"', address: 'ул. Кирова, 19' },
    { name: 'Бар "Бочка"', address: 'ул. Чехова, 5' },
    { name: 'Паб "Пивной рай"', address: 'ул. Горького, 22' },
    { name: 'Бар "Виски & Jazz"', address: 'ул. Тургенева, 11' },
    { name: 'Бар "Три толстяка"', address: 'ул. Декабристов, 8' },
    { name: 'Гастробар "Пена"', address: 'ул. Герцена, 31' },
  ]

  return mockBars.slice(0, count).map((bar, i) => {
    const angle = (2 * Math.PI * i) / count
    const r = 0.003 + Math.random() * 0.005
    return {
      id: `mock-${i}`,
      name: bar.name,
      address: bar.address,
      lat: centerLat + r * Math.sin(angle),
      lng: centerLng + r * Math.cos(angle),
      categories: ['Бар'],
    }
  })
}

// Load the 2GIS MapGL script dynamically
export function loadMapScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof mapgl !== 'undefined') {
      resolve()
      return
    }
    const script = document.createElement('script')
    script.src = 'https://mapgl.2gis.com/api/js/v1'
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Failed to load 2GIS MapGL'))
    document.head.appendChild(script)
  })
}
