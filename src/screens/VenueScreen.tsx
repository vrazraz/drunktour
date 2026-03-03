import useTourStore from '../store'
import { LEVEL_LABELS, LEVEL_POINTS } from '../types'

const LEVEL_EMOJIS = {
  lite: '🌿',
  medium: '🔥',
  hard: '💀',
  berserk: '☠️',
} as const

export default function VenueScreen() {
  const {
    screen, venues, currentVenueIndex, participants, recommendations,
    rerollDrink, confirmOrders, markDrinkComplete, canMoveNext, moveToNextVenue,
  } = useTourStore()

  const currentVenue = venues[currentVenueIndex]
  if (!currentVenue) return null

  const isRecommendations = screen === 'venue-recommendations'
  const isDrinking = screen === 'venue-drinking'
  const allComplete = canMoveNext()
  const isLastVenue = currentVenueIndex === venues.length - 1

  return (
    <div className="min-h-dvh flex flex-col screen-transition">
      {/* Header */}
      <div className="p-4 border-b border-dark-border bg-dark-card">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center text-black font-bold text-sm">
            {currentVenueIndex + 1}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="font-bold truncate">{currentVenue.name}</h1>
            <p className="text-xs text-gray-500">
              {isRecommendations ? 'Выбор напитков' : 'Пьём!'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-3 overflow-y-auto">
        {participants.map((p) => {
          const rec = recommendations[p.id]
          if (!rec) return null

          return (
            <div
              key={p.id}
              className={`bg-dark-card border rounded-xl p-4 transition-all animate-slide-up ${
                rec.completed ? 'border-green-500/30 bg-green-500/5' : 'border-dark-border'
              }`}
            >
              {/* Participant info */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">{LEVEL_EMOJIS[p.level]}</span>
                <span className="font-semibold">{p.name}</span>
                <span className="text-xs text-amber-400 ml-1">({LEVEL_LABELS[p.level]})</span>
                <span className="ml-auto text-xs text-gray-500">
                  {p.score} очков
                </span>
              </div>

              {/* Drink recommendation */}
              <div className="bg-dark-surface rounded-lg p-3 mb-3">
                <div className="text-xs text-gray-500 mb-1">Рекомендация:</div>
                <div className="font-bold text-amber-300 text-lg">{rec.drinkName}</div>
                <div className="text-xs text-gray-500 mt-1">
                  +{LEVEL_POINTS[p.level]} очков за выполнение
                </div>
              </div>

              {/* Actions */}
              {isRecommendations && (
                <button
                  onClick={() => rerollDrink(p.id)}
                  className="w-full py-2 rounded-lg border border-red-500/30 text-red-400 text-sm
                             hover:bg-red-500/10 active:scale-[0.98] transition-all"
                >
                  Перегенерировать (−2 очка)
                </button>
              )}

              {isDrinking && (
                <button
                  onClick={() => markDrinkComplete(p.id)}
                  disabled={rec.completed}
                  className={`w-full py-3 rounded-lg font-medium transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${
                    rec.completed
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-dark-surface border border-dark-border text-gray-300 hover:border-green-500/30'
                  }`}
                >
                  {rec.completed ? (
                    <>✓ Выпил!</>
                  ) : (
                    <>Выпил</>
                  )}
                </button>
              )}
            </div>
          )
        })}
      </div>

      {/* Bottom button */}
      <div className="p-4 pb-8">
        {isRecommendations && (
          <button
            onClick={confirmOrders}
            className="w-full gold-gradient text-black font-bold py-4 rounded-2xl text-lg
                       active:scale-[0.98] transition-transform shadow-lg shadow-amber-500/20"
          >
            Все согласны — заказ!
          </button>
        )}

        {isDrinking && (
          <>
            {/* Progress */}
            <div className="text-center text-sm text-gray-400 mb-3">
              {Object.values(recommendations).filter((r) => r.completed).length}/{participants.length} выпили
            </div>

            <button
              onClick={moveToNextVenue}
              disabled={!allComplete}
              className={`w-full font-bold py-4 rounded-2xl text-lg transition-all active:scale-[0.98] ${
                allComplete
                  ? 'gold-gradient text-black shadow-lg shadow-amber-500/20'
                  : 'bg-gray-800 text-gray-600 cursor-not-allowed'
              }`}
            >
              {isLastVenue
                ? 'Завершить тур!'
                : 'Все выпили — идём дальше!'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
