import { useState } from 'react'
import useTourStore from '../store'
import { CITIES, BUDGET_LABELS, BUDGET_ICONS } from '../types'
import type { Budget } from '../types'

export default function TourSetupScreen() {
  const { city, budget, startLocation, setCity, setBudget, setStartLocation, setScreen } = useTourStore()
  const [citySearch, setCitySearch] = useState(city)
  const [showCities, setShowCities] = useState(false)
  const [geoLoading, setGeoLoading] = useState(false)
  const [geoError, setGeoError] = useState('')

  const filteredCities = citySearch
    ? CITIES.filter((c) => c.name.toLowerCase().includes(citySearch.toLowerCase()))
    : CITIES

  const handleCitySelect = (cityName: string) => {
    setCitySearch(cityName)
    setCity(cityName)
    setShowCities(false)
    const found = CITIES.find((c) => c.name === cityName)
    if (found) {
      setStartLocation({ lat: found.lat, lng: found.lng })
    }
  }

  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      setGeoError('Геолокация не поддерживается')
      return
    }

    setGeoLoading(true)
    setGeoError('')

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setStartLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setGeoLoading(false)

        // Find nearest city
        let minDist = Infinity
        let nearest = CITIES[0]
        for (const c of CITIES) {
          const dist = Math.hypot(c.lat - pos.coords.latitude, c.lng - pos.coords.longitude)
          if (dist < minDist) {
            minDist = dist
            nearest = c
          }
        }
        setCitySearch(nearest.name)
        setCity(nearest.name)
      },
      () => {
        setGeoError('Не удалось определить местоположение')
        setGeoLoading(false)
      },
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  const canProceed = city && startLocation

  const budgets: Budget[] = ['cheap', 'medium', 'expensive']

  return (
    <div className="min-h-dvh flex flex-col screen-transition">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-dark-border">
        <button
          onClick={() => setScreen('home')}
          className="text-gray-400 text-2xl leading-none"
        >
          ←
        </button>
        <h1 className="text-xl font-bold">Настройка тура</h1>
      </div>

      <div className="flex-1 p-4 space-y-6">
        {/* City selection */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Город</label>
          <div className="relative">
            <input
              type="text"
              value={citySearch}
              onChange={(e) => {
                setCitySearch(e.target.value)
                setShowCities(true)
              }}
              onFocus={() => setShowCities(true)}
              placeholder="Выберите город"
              className="w-full bg-dark-card border border-dark-border rounded-xl px-4 py-3
                         text-white placeholder-gray-600 outline-none focus:border-amber-500/50
                         transition-colors"
            />
            {showCities && filteredCities.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-dark-card border border-dark-border
                              rounded-xl max-h-48 overflow-y-auto shadow-xl">
                {filteredCities.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => handleCitySelect(c.name)}
                    className="w-full text-left px-4 py-2.5 hover:bg-dark-surface
                               transition-colors first:rounded-t-xl last:rounded-b-xl"
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Стартовая точка</label>
          <button
            onClick={handleGeolocate}
            disabled={geoLoading}
            className="w-full bg-dark-card border border-dark-border rounded-xl px-4 py-3
                       flex items-center gap-3 active:scale-[0.98] transition-transform
                       hover:border-amber-500/30"
          >
            <span className="text-xl">{geoLoading ? '⏳' : '📍'}</span>
            <div className="text-left">
              <div className="text-sm font-medium">
                {geoLoading ? 'Определяем...' : 'Определить по GPS'}
              </div>
              {startLocation && (
                <div className="text-xs text-gray-500">
                  {startLocation.lat.toFixed(4)}, {startLocation.lng.toFixed(4)}
                </div>
              )}
            </div>
            {startLocation && (
              <span className="ml-auto text-green-500 text-lg">✓</span>
            )}
          </button>
          {geoError && (
            <p className="text-red-400 text-xs mt-1">{geoError}</p>
          )}
          {!startLocation && city && (
            <p className="text-gray-600 text-xs mt-1">
              Будет использован центр города
            </p>
          )}
        </div>

        {/* Budget */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Бюджет</label>
          <div className="grid grid-cols-3 gap-3">
            {budgets.map((b) => (
              <button
                key={b}
                onClick={() => setBudget(b)}
                className={`flex flex-col items-center gap-1 py-4 rounded-xl border transition-all
                  active:scale-95 ${
                    budget === b
                      ? 'border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/10'
                      : 'border-dark-border bg-dark-card hover:border-gray-600'
                  }`}
              >
                <span className={`text-lg font-bold ${budget === b ? 'text-amber-400' : 'text-gray-400'}`}>
                  {BUDGET_ICONS[b]}
                </span>
                <span className={`text-xs ${budget === b ? 'text-amber-300' : 'text-gray-500'}`}>
                  {BUDGET_LABELS[b]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom button */}
      <div className="p-4 pb-8">
        <button
          onClick={() => {
            // If no location set but city selected, use city center
            if (!startLocation && city) {
              const found = CITIES.find((c) => c.name === city)
              if (found) setStartLocation({ lat: found.lat, lng: found.lng })
            }
            setScreen('participants')
          }}
          disabled={!canProceed && !city}
          className={`w-full font-bold py-4 rounded-2xl text-lg transition-all active:scale-[0.98]
            ${canProceed || city
              ? 'gold-gradient text-black shadow-lg shadow-amber-500/20'
              : 'bg-gray-800 text-gray-600 cursor-not-allowed'
            }`}
        >
          Далее
        </button>
      </div>
    </div>
  )
}
