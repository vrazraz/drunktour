import { useState } from 'react'
import useTourStore from '../store'
import { LEVEL_LABELS, DRINK_TYPE_LABELS } from '../types'
import type { DrinkingLevel, DrinkType } from '../types'

const ALL_LEVELS: DrinkingLevel[] = ['lite', 'medium', 'hard', 'berserk']
const ALL_DRINK_TYPES: DrinkType[] = ['beer', 'wine', 'cocktails', 'spirits', 'cider', 'non-alcoholic']

const LEVEL_EMOJIS: Record<DrinkingLevel, string> = {
  lite: '🌿',
  medium: '🔥',
  hard: '💀',
  berserk: '☠️',
}

export default function ParticipantsScreen() {
  const { participants, addParticipant, removeParticipant, setScreen } = useTourStore()
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [level, setLevel] = useState<DrinkingLevel>('medium')
  const [selectedTypes, setSelectedTypes] = useState<DrinkType[]>(['beer', 'cocktails'])

  const toggleType = (type: DrinkType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    )
  }

  const handleAdd = () => {
    if (!name.trim() || selectedTypes.length === 0) return
    addParticipant(name.trim(), level, selectedTypes)
    setName('')
    setLevel('medium')
    setSelectedTypes(['beer', 'cocktails'])
    setShowForm(false)
  }

  return (
    <div className="min-h-dvh flex flex-col screen-transition">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-dark-border">
        <button onClick={() => setScreen('setup')} className="text-gray-400 text-2xl leading-none">
          ←
        </button>
        <h1 className="text-xl font-bold">Участники</h1>
        <span className="ml-auto text-sm text-gray-500">{participants.length}/8</span>
      </div>

      <div className="flex-1 p-4 space-y-3 overflow-y-auto">
        {/* Participant cards */}
        {participants.map((p) => (
          <div
            key={p.id}
            className="bg-dark-card border border-dark-border rounded-xl p-4
                       flex items-start gap-3 animate-slide-up"
          >
            <div className="text-2xl">{LEVEL_EMOJIS[p.level]}</div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold truncate">{p.name}</div>
              <div className="text-xs text-amber-400">{LEVEL_LABELS[p.level]}</div>
              <div className="flex flex-wrap gap-1 mt-1.5">
                {p.allowedTypes.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] bg-dark-surface text-gray-400 px-2 py-0.5 rounded-full"
                  >
                    {DRINK_TYPE_LABELS[t]}
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={() => removeParticipant(p.id)}
              className="text-gray-600 hover:text-red-400 transition-colors text-lg leading-none"
            >
              ✕
            </button>
          </div>
        ))}

        {/* Add button */}
        {participants.length < 8 && !showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="w-full border-2 border-dashed border-dark-border rounded-xl py-4
                       text-gray-500 hover:border-amber-500/30 hover:text-amber-400
                       transition-all active:scale-[0.98]"
          >
            + Добавить участника
          </button>
        )}

        {/* Add form */}
        {showForm && (
          <div className="bg-dark-card border border-amber-500/30 rounded-xl p-4 space-y-4 animate-slide-up">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Имя участника"
              autoFocus
              maxLength={20}
              className="w-full bg-dark-surface border border-dark-border rounded-xl px-4 py-3
                         text-white placeholder-gray-600 outline-none focus:border-amber-500/50"
            />

            {/* Level selection */}
            <div>
              <label className="block text-xs text-gray-500 mb-2">Степень нажираемости</label>
              <div className="grid grid-cols-4 gap-2">
                {ALL_LEVELS.map((l) => (
                  <button
                    key={l}
                    onClick={() => setLevel(l)}
                    className={`flex flex-col items-center gap-0.5 py-2.5 rounded-lg border text-xs
                      transition-all active:scale-95 ${
                        level === l
                          ? 'border-amber-500 bg-amber-500/10 text-amber-300'
                          : 'border-dark-border bg-dark-surface text-gray-500'
                      }`}
                  >
                    <span className="text-base">{LEVEL_EMOJIS[l]}</span>
                    <span>{LEVEL_LABELS[l]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Drink types */}
            <div>
              <label className="block text-xs text-gray-500 mb-2">Допустимые напитки</label>
              <div className="grid grid-cols-2 gap-2">
                {ALL_DRINK_TYPES.map((t) => (
                  <button
                    key={t}
                    onClick={() => toggleType(t)}
                    className={`text-left px-3 py-2 rounded-lg border text-xs transition-all active:scale-95 ${
                      selectedTypes.includes(t)
                        ? 'border-amber-500 bg-amber-500/10 text-amber-300'
                        : 'border-dark-border bg-dark-surface text-gray-500'
                    }`}
                  >
                    {selectedTypes.includes(t) ? '✓ ' : ''}{DRINK_TYPE_LABELS[t]}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 py-3 rounded-xl border border-dark-border text-gray-400
                           active:scale-95 transition-transform"
              >
                Отмена
              </button>
              <button
                onClick={handleAdd}
                disabled={!name.trim() || selectedTypes.length === 0}
                className={`flex-1 py-3 rounded-xl font-bold active:scale-95 transition-all ${
                  name.trim() && selectedTypes.length > 0
                    ? 'gold-gradient text-black'
                    : 'bg-gray-800 text-gray-600 cursor-not-allowed'
                }`}
              >
                Добавить
              </button>
            </div>
          </div>
        )}

        {participants.length === 0 && !showForm && (
          <div className="text-center text-gray-600 py-12">
            <div className="text-4xl mb-3">👥</div>
            <p>Добавьте хотя бы одного участника</p>
          </div>
        )}
      </div>

      {/* Bottom button */}
      <div className="p-4 pb-8">
        <button
          onClick={() => setScreen('generating')}
          disabled={participants.length === 0}
          className={`w-full font-bold py-4 rounded-2xl text-lg transition-all active:scale-[0.98] ${
            participants.length > 0
              ? 'gold-gradient text-black shadow-lg shadow-amber-500/20'
              : 'bg-gray-800 text-gray-600 cursor-not-allowed'
          }`}
        >
          Сгенерировать тур
        </button>
      </div>
    </div>
  )
}
