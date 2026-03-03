import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import useTourStore from '../store'
import { searchReplacementVenue } from '../services/twogis'
import { LEVEL_LABELS } from '../types'

export default function RouteScreen() {
  const {
    venues, currentVenueIndex, participants, startLocation,
    arriveAtVenue, replaceCurrentVenue, setScreen,
  } = useTourStore()
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const [replacing, setReplacing] = useState(false)
  const [showReplaceConfirm, setShowReplaceConfirm] = useState(false)
  const [replacementVenue, setReplacementVenue] = useState<typeof venues[0] | null>(null)

  const currentVenue = venues[currentVenueIndex]

  // Load Leaflet map
  useEffect(() => {
    if (!mapRef.current) return
    if (mapInstanceRef.current) return

    const center: [number, number] = currentVenue
      ? [currentVenue.lat, currentVenue.lng]
      : startLocation
        ? [startLocation.lat, startLocation.lng]
        : [55.7558, 37.6173]

    const map = L.map(mapRef.current, {
      center,
      zoom: 14,
      zoomControl: false,
    })

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '',
      maxZoom: 19,
    }).addTo(map)

    // Remove Leaflet attribution
    map.attributionControl.setPrefix('')

    mapInstanceRef.current = map
    setMapLoaded(true)

    // Add markers for all venues
    venues.forEach((v, i) => {
      const icon = L.divIcon({
        className: 'custom-marker',
        html: `<div style="
          width:28px;height:28px;border-radius:50%;
          display:flex;align-items:center;justify-content:center;
          font-weight:bold;font-size:12px;
          ${i === currentVenueIndex
            ? 'background:#f59e0b;color:#000;box-shadow:0 0 10px #f59e0b80'
            : 'background:#374151;color:#9ca3af;border:2px solid #4b5563'}
        ">${i + 1}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      })
      L.marker([v.lat, v.lng], { icon }).addTo(map)
        .bindPopup(`<b>${v.name}</b><br>${v.address}`)
    })

    // Draw polyline
    if (venues.length > 1) {
      const coords: [number, number][] = venues.map((v) => [v.lat, v.lng])
      L.polyline(coords, { color: '#f59e0b', weight: 3, opacity: 0.7 }).addTo(map)
    }

    // Fit bounds
    if (venues.length > 0) {
      const bounds = L.latLngBounds(venues.map((v) => [v.lat, v.lng]))
      map.fitBounds(bounds, { padding: [30, 30] })
    }

    return () => {
      map.remove()
      mapInstanceRef.current = null
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Handle "venue closed" — search for replacement
  const handleVenueClosed = async () => {
    if (!currentVenue) return
    setReplacing(true)

    const excludeIds = venues.map((v) => v.id)
    const replacement = await searchReplacementVenue(currentVenue.lat, currentVenue.lng, excludeIds)

    if (replacement) {
      setReplacementVenue(replacement)
      setShowReplaceConfirm(true)
    } else {
      alert('Не удалось найти замену рядом')
    }
    setReplacing(false)
  }

  const confirmReplacement = () => {
    if (replacementVenue) {
      replaceCurrentVenue(replacementVenue)
      setShowReplaceConfirm(false)
      setReplacementVenue(null)
    }
  }

  if (!currentVenue) {
    return (
      <div className="min-h-dvh flex items-center justify-center">
        <p className="text-gray-500">Нет заведений в маршруте</p>
      </div>
    )
  }

  // Sorted leaderboard
  const leaderboard = [...participants].sort((a, b) => b.score - a.score)

  return (
    <div className="min-h-dvh flex flex-col screen-transition">
      {/* Map area */}
      <div ref={mapRef} className="w-full h-56 bg-dark-card relative">
        {!mapLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-spin-slow text-3xl">🗺️</div>
          </div>
        )}
      </div>
      {/* Route progress indicator */}
      <div className="w-full bg-dark-card px-4 py-2 border-b border-dark-border">
        <div className="flex items-center gap-1 overflow-x-auto">
          {venues.map((v, i) => (
            <div key={v.id} className="flex items-center shrink-0">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2
                  ${i < currentVenueIndex
                    ? 'bg-green-500/20 border-green-500 text-green-400'
                    : i === currentVenueIndex
                      ? 'bg-amber-500/20 border-amber-500 text-amber-400 animate-pulse-gold'
                      : 'bg-dark-surface border-dark-border text-gray-600'
                  }`}
              >
                {i + 1}
              </div>
              {i < venues.length - 1 && (
                <div className={`w-4 h-0.5 mx-0.5 ${
                  i < currentVenueIndex ? 'bg-green-500/50' : 'bg-dark-border'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Current venue info */}
      <div className="p-4 border-b border-dark-border">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center text-black font-bold text-sm shrink-0">
            {currentVenueIndex + 1}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-bold text-lg truncate">{currentVenue.name}</h2>
            <p className="text-sm text-gray-400 truncate">{currentVenue.address}</p>
            <p className="text-xs text-gray-600 mt-1">
              Точка {currentVenueIndex + 1} из {venues.length}
            </p>
          </div>
        </div>
      </div>

      {/* Arrive button */}
      <div className="p-4">
        <button
          onClick={arriveAtVenue}
          className="w-full gold-gradient text-black font-bold py-4 rounded-2xl text-lg
                     active:scale-[0.98] transition-transform shadow-lg shadow-amber-500/20
                     animate-pulse-gold"
        >
          Мы на месте!
        </button>
      </div>

      {/* Scoreboard */}
      <div className="flex-1 p-4">
        <h3 className="text-sm text-gray-400 mb-3 flex items-center gap-2">
          <span>🏆</span> Таблица очков
        </h3>
        <div className="space-y-2">
          {leaderboard.map((p, i) => (
            <div
              key={p.id}
              className="flex items-center gap-3 bg-dark-card border border-dark-border
                         rounded-xl px-4 py-2.5"
            >
              <span className={`text-lg font-bold w-6 text-center ${
                i === 0 ? 'text-amber-400' : 'text-gray-600'
              }`}>
                {i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <span className="font-medium truncate block">{p.name}</span>
                <span className="text-xs text-gray-500">{LEVEL_LABELS[p.level]}</span>
              </div>
              <span className={`font-bold ${i === 0 ? 'text-amber-400' : 'text-gray-300'}`}>
                {p.score}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Venue closed button */}
      <div className="p-4 pb-8">
        <button
          onClick={handleVenueClosed}
          disabled={replacing}
          className="w-full py-3 rounded-xl border border-red-500/30 text-red-400 text-sm
                     hover:bg-red-500/10 active:scale-[0.98] transition-all"
        >
          {replacing ? 'Ищем замену...' : 'Место закрыто'}
        </button>
      </div>

      {/* Replacement confirmation modal */}
      {showReplaceConfirm && replacementVenue && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-dark-card border border-dark-border rounded-2xl p-6 max-w-sm w-full animate-slide-up">
            <h3 className="font-bold text-lg mb-1">Замена найдена</h3>
            <p className="text-gray-400 text-sm mb-4">Предлагаем заменить на:</p>

            <div className="bg-dark-surface rounded-xl p-4 mb-4">
              <div className="font-semibold">{replacementVenue.name}</div>
              <div className="text-sm text-gray-400">{replacementVenue.address}</div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowReplaceConfirm(false)
                  setReplacementVenue(null)
                }}
                className="flex-1 py-3 rounded-xl border border-dark-border text-gray-400
                           active:scale-95 transition-transform"
              >
                Отмена
              </button>
              <button
                onClick={confirmReplacement}
                className="flex-1 py-3 rounded-xl gold-gradient text-black font-bold
                           active:scale-95 transition-transform"
              >
                Заменить
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Back to setup */}
      <button
        onClick={() => setScreen('home')}
        className="absolute top-2 left-2 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center
                   text-gray-400 text-sm backdrop-blur-sm z-10"
      >
        ←
      </button>
    </div>
  )
}
