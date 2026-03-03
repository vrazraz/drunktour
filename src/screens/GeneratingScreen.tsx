import { useEffect, useState } from 'react'
import useTourStore from '../store'
import { searchVenues } from '../services/twogis'

export default function GeneratingScreen() {
  const { startLocation, setVenues, getVenueCount, setScreen } = useTourStore()
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('Ищем лучшие бары...')

  useEffect(() => {
    let cancelled = false

    async function generate() {
      if (!startLocation) {
        setScreen('setup')
        return
      }

      const count = getVenueCount()

      // Simulate progress
      const interval = setInterval(() => {
        if (cancelled) return
        setProgress((p) => Math.min(p + Math.random() * 15, 85))
      }, 300)

      setStatus('Ищем лучшие бары...')

      try {
        const venues = await searchVenues(startLocation.lat, startLocation.lng, 2000, count + 4)

        if (cancelled) return

        setStatus('Строим маршрут...')
        setProgress(90)

        // Sort venues by distance from start to create a walking route
        const sorted = [...venues].sort((a, b) => {
          const distA = Math.hypot(a.lat - startLocation.lat, a.lng - startLocation.lng)
          const distB = Math.hypot(b.lat - startLocation.lat, b.lng - startLocation.lng)
          return distA - distB
        })

        // Take the needed count
        const selected = sorted.slice(0, count)

        // Brief delay for animation
        await new Promise((r) => setTimeout(r, 500))
        if (cancelled) return

        setProgress(100)
        setStatus('Готово!')

        await new Promise((r) => setTimeout(r, 300))
        if (cancelled) return

        setVenues(selected)
        setScreen('route')
      } catch {
        if (cancelled) return
        setStatus('Ошибка загрузки. Пробуем ещё...')
        // Retry with mock data after delay
        await new Promise((r) => setTimeout(r, 1000))
        if (cancelled) return

        const mockVenues = await searchVenues(startLocation.lat, startLocation.lng, 2000, count)
        setVenues(mockVenues)
        setScreen('route')
      } finally {
        clearInterval(interval)
      }
    }

    generate()

    return () => {
      cancelled = true
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6 screen-transition">
      {/* Spinner */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full border-4 border-dark-border" />
        <div
          className="absolute inset-0 w-24 h-24 rounded-full border-4 border-transparent
                     border-t-amber-500 animate-spin-slow"
        />
        <div className="absolute inset-0 flex items-center justify-center text-4xl animate-float">
          🍺
        </div>
      </div>

      <h2 className="text-xl font-bold mb-2">{status}</h2>

      {/* Progress bar */}
      <div className="w-full max-w-xs h-2 bg-dark-card rounded-full overflow-hidden mt-4">
        <div
          className="h-full gold-gradient rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-xs text-gray-600 mt-4">
        Подбираем заведения рядом с вами
      </p>
    </div>
  )
}
