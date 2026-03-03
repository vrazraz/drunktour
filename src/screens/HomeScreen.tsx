import { useState } from 'react'
import useTourStore from '../store'

export default function HomeScreen() {
  const { disclaimerAccepted, acceptDisclaimer, setScreen } = useTourStore()
  const [showDisclaimer, setShowDisclaimer] = useState(!disclaimerAccepted)

  const handleStart = () => {
    if (!disclaimerAccepted) {
      setShowDisclaimer(true)
    } else {
      setScreen('setup')
    }
  }

  const handleAccept = () => {
    acceptDisclaimer()
    setShowDisclaimer(false)
    setScreen('setup')
  }

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Logo area */}
      <div className="animate-float mb-8 text-8xl select-none">
        🍺
      </div>

      <h1 className="text-5xl font-black tracking-tight mb-2 gold-text select-none">
        DRUNK TOUR
      </h1>

      <p className="text-lg text-gray-400 mb-2 text-center">
        Пьяный тур по барам города
      </p>
      <p className="text-sm text-gray-600 mb-12 text-center max-w-xs">
        Маршрут, напитки, очки, угар — всё в одном приложении для вашей компании
      </p>

      {/* CTA Button */}
      <button
        onClick={handleStart}
        className="gold-gradient text-black font-bold text-lg px-10 py-4 rounded-2xl
                   animate-pulse-gold active:scale-95 transition-transform
                   shadow-lg shadow-amber-500/20"
      >
        Создать тур
      </button>

      {/* Features */}
      <div className="mt-12 grid grid-cols-3 gap-6 text-center">
        <div className="flex flex-col items-center gap-1">
          <span className="text-2xl">🗺️</span>
          <span className="text-xs text-gray-500">Маршруты</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-2xl">🍹</span>
          <span className="text-xs text-gray-500">Напитки</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <span className="text-2xl">🏆</span>
          <span className="text-xs text-gray-500">Очки</span>
        </div>
      </div>

      {/* Footer */}
      <p className="absolute bottom-6 text-xs text-gray-700 text-center px-4">
        18+ | Чрезмерное употребление алкоголя вредит вашему здоровью
      </p>

      {/* 18+ Disclaimer Modal */}
      {showDisclaimer && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-dark-card border border-dark-border rounded-2xl p-6 max-w-sm w-full animate-slide-up">
            <div className="text-center mb-4">
              <div className="text-5xl mb-3">⚠️</div>
              <h2 className="text-xl font-bold mb-2">Подтверждение возраста</h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Это приложение предназначено для лиц старше 18 лет.
                Чрезмерное употребление алкоголя вредит вашему здоровью.
                Пожалуйста, пейте ответственно.
              </p>
            </div>

            <button
              onClick={handleAccept}
              className="w-full gold-gradient text-black font-bold py-3 rounded-xl
                         active:scale-95 transition-transform mt-4"
            >
              Мне есть 18 лет
            </button>

            <button
              onClick={() => setShowDisclaimer(false)}
              className="w-full text-gray-500 text-sm py-3 mt-2"
            >
              Отмена
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
