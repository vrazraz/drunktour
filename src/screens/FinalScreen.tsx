import useTourStore from '../store'

const MEDALS = ['🥇', '🥈', '🥉']

export default function FinalScreen() {
  const { participants, venues, venuesCompleted, resetTour } = useTourStore()

  const leaderboard = [...participants].sort((a, b) => b.score - a.score)
  const totalDrinks = participants.reduce((sum, p) => sum + p.drinksCompleted, 0)
  const totalRerolls = participants.reduce((sum, p) => sum + p.rerolls, 0)

  const handleShare = async () => {
    const lines = [
      '🍺 DRUNK TOUR — Результаты!',
      '',
      ...leaderboard.map((p, i) => `${i + 1}. ${p.name} — ${p.score} очков`),
      '',
      `Заведений: ${venuesCompleted}/${venues.length}`,
      `Напитков: ${totalDrinks}`,
    ]
    const text = lines.join('\n')

    if (navigator.share) {
      try {
        await navigator.share({ title: 'DrunkTour — Результаты', text })
      } catch {
        // User cancelled sharing
      }
    } else {
      await navigator.clipboard.writeText(text)
      alert('Скопировано в буфер обмена!')
    }
  }

  return (
    <div className="min-h-dvh flex flex-col items-center px-6 py-8 screen-transition">
      {/* Celebration */}
      <div className="text-center mb-8">
        <div className="text-6xl mb-4 animate-float">🎉</div>
        <h1 className="text-3xl font-black gold-text mb-2">ТУР ЗАВЕРШЁН!</h1>
        <p className="text-gray-400 text-sm">Отличная работа, команда!</p>
      </div>

      {/* Leaderboard */}
      <div className="w-full max-w-sm space-y-3 mb-8">
        {leaderboard.map((p, i) => (
          <div
            key={p.id}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 animate-slide-up border ${
              i === 0
                ? 'bg-amber-500/10 border-amber-500/30'
                : 'bg-dark-card border-dark-border'
            }`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <span className="text-2xl w-8 text-center">
              {i < 3 ? MEDALS[i] : `${i + 1}.`}
            </span>
            <div className="flex-1 min-w-0">
              <div className={`font-bold truncate ${i === 0 ? 'text-amber-300' : ''}`}>
                {p.name}
              </div>
              <div className="text-xs text-gray-500">
                {p.drinksCompleted} напитков
                {p.rerolls > 0 && ` · ${p.rerolls} реролл${p.rerolls > 1 ? 'а' : ''}`}
              </div>
            </div>
            <div className={`text-xl font-black ${i === 0 ? 'text-amber-400' : 'text-gray-300'}`}>
              {p.score}
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="w-full max-w-sm grid grid-cols-3 gap-3 mb-8">
        <div className="bg-dark-card border border-dark-border rounded-xl p-3 text-center">
          <div className="text-xl font-bold text-amber-400">
            {venuesCompleted}/{venues.length}
          </div>
          <div className="text-[10px] text-gray-500 mt-0.5">Заведений</div>
        </div>
        <div className="bg-dark-card border border-dark-border rounded-xl p-3 text-center">
          <div className="text-xl font-bold text-amber-400">{totalDrinks}</div>
          <div className="text-[10px] text-gray-500 mt-0.5">Напитков</div>
        </div>
        <div className="bg-dark-card border border-dark-border rounded-xl p-3 text-center">
          <div className="text-xl font-bold text-amber-400">{totalRerolls}</div>
          <div className="text-[10px] text-gray-500 mt-0.5">Реролл</div>
        </div>
      </div>

      {/* Actions */}
      <div className="w-full max-w-sm space-y-3">
        <button
          onClick={handleShare}
          className="w-full py-3 rounded-xl border border-amber-500/30 text-amber-400
                     hover:bg-amber-500/10 active:scale-[0.98] transition-all"
        >
          Поделиться результатом
        </button>
        <button
          onClick={resetTour}
          className="w-full gold-gradient text-black font-bold py-4 rounded-2xl text-lg
                     active:scale-[0.98] transition-transform shadow-lg shadow-amber-500/20"
        >
          Новый тур
        </button>
      </div>

      {/* Footer */}
      <p className="text-xs text-gray-700 mt-8 text-center">
        Пейте ответственно. 18+
      </p>
    </div>
  )
}
