import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Screen, Budget, DrinkingLevel, DrinkType, Participant, Venue, DrinkRecommendation } from './types'
import { LEVEL_POINTS, LEVEL_VENUE_COUNT } from './types'
import { getRecommendation } from './data/drinks'

interface TourStore {
  screen: Screen
  disclaimerAccepted: boolean

  // Setup
  city: string
  startLocation: { lat: number; lng: number } | null
  budget: Budget

  // Participants
  participants: Participant[]

  // Route
  venues: Venue[]
  currentVenueIndex: number
  venuesCompleted: number

  // Current venue state
  recommendations: Record<string, DrinkRecommendation>
  previousDrinks: Record<string, string[]>

  // Actions
  acceptDisclaimer: () => void
  setScreen: (screen: Screen) => void
  setCity: (city: string) => void
  setStartLocation: (loc: { lat: number; lng: number }) => void
  setBudget: (budget: Budget) => void
  addParticipant: (name: string, level: DrinkingLevel, allowedTypes: DrinkType[]) => void
  removeParticipant: (id: string) => void
  setVenues: (venues: Venue[]) => void
  getVenueCount: () => number
  arriveAtVenue: () => void
  rerollDrink: (participantId: string) => void
  confirmOrders: () => void
  markDrinkComplete: (participantId: string) => void
  canMoveNext: () => boolean
  moveToNextVenue: () => void
  replaceCurrentVenue: (newVenue: Venue) => void
  resetTour: () => void
}

let nextId = 1

const useTourStore = create<TourStore>()(
  persist(
    (set, get) => ({
      screen: 'home',
      disclaimerAccepted: false,
      city: '',
      startLocation: null,
      budget: 'medium',
      participants: [],
      venues: [],
      currentVenueIndex: 0,
      venuesCompleted: 0,
      recommendations: {},
      previousDrinks: {},

      acceptDisclaimer: () => set({ disclaimerAccepted: true }),

      setScreen: (screen) => set({ screen }),

      setCity: (city) => set({ city }),

      setStartLocation: (loc) => set({ startLocation: loc }),

      setBudget: (budget) => set({ budget }),

      addParticipant: (name, level, allowedTypes) => {
        const id = `p-${Date.now()}-${nextId++}`
        set((state) => ({
          participants: [
            ...state.participants,
            { id, name, level, allowedTypes, score: 0, rerolls: 0, drinksCompleted: 0 },
          ],
        }))
      },

      removeParticipant: (id) => {
        set((state) => ({
          participants: state.participants.filter((p) => p.id !== id),
        }))
      },

      setVenues: (venues) => set({ venues }),

      getVenueCount: () => {
        const state = get()
        if (state.participants.length === 0) return 3

        // Use the maximum level in the group
        const levels: DrinkingLevel[] = state.participants.map((p) => p.level)
        const levelOrder: DrinkingLevel[] = ['lite', 'medium', 'hard', 'berserk']
        const maxLevel = levels.reduce((max, l) =>
          levelOrder.indexOf(l) > levelOrder.indexOf(max) ? l : max,
        )

        const [min, max] = LEVEL_VENUE_COUNT[maxLevel]
        return min + Math.floor(Math.random() * (max - min + 1))
      },

      arriveAtVenue: () => {
        const state = get()
        const recs: Record<string, DrinkRecommendation> = {}

        for (const p of state.participants) {
          const prev = state.previousDrinks[p.id] || []
          const drinkName = getRecommendation(p.allowedTypes, p.level, prev)
          recs[p.id] = {
            participantId: p.id,
            drinkName,
            points: LEVEL_POINTS[p.level],
            completed: false,
          }
        }

        set({ recommendations: recs, screen: 'venue-recommendations' })
      },

      rerollDrink: (participantId) => {
        const state = get()
        const participant = state.participants.find((p) => p.id === participantId)
        const currentRec = state.recommendations[participantId]
        if (!participant || !currentRec) return

        const prev = state.previousDrinks[participantId] || []
        const newDrink = getRecommendation(
          participant.allowedTypes,
          participant.level,
          prev,
          currentRec.drinkName,
        )

        set({
          recommendations: {
            ...state.recommendations,
            [participantId]: {
              ...currentRec,
              drinkName: newDrink,
            },
          },
          participants: state.participants.map((p) =>
            p.id === participantId ? { ...p, score: p.score - 2, rerolls: p.rerolls + 1 } : p,
          ),
        })
      },

      confirmOrders: () => set({ screen: 'venue-drinking' }),

      markDrinkComplete: (participantId) => {
        const state = get()
        const rec = state.recommendations[participantId]
        if (!rec || rec.completed) return

        set({
          recommendations: {
            ...state.recommendations,
            [participantId]: { ...rec, completed: true },
          },
          participants: state.participants.map((p) =>
            p.id === participantId
              ? { ...p, score: p.score + rec.points, drinksCompleted: p.drinksCompleted + 1 }
              : p,
          ),
        })
      },

      canMoveNext: () => {
        const state = get()
        return Object.values(state.recommendations).every((r) => r.completed)
      },

      moveToNextVenue: () => {
        const state = get()
        const nextIndex = state.currentVenueIndex + 1

        // Save current drinks to history
        const newPreviousDrinks = { ...state.previousDrinks }
        for (const [pid, rec] of Object.entries(state.recommendations)) {
          if (!newPreviousDrinks[pid]) newPreviousDrinks[pid] = []
          newPreviousDrinks[pid] = [...newPreviousDrinks[pid], rec.drinkName]
        }

        if (nextIndex >= state.venues.length) {
          // Tour complete - apply bonuses
          const updatedParticipants = state.participants.map((p) => {
            let bonus = 10 // Completion bonus
            if (p.rerolls === 0) bonus += 5 // No-rerolls bonus
            return { ...p, score: p.score + bonus }
          })

          set({
            currentVenueIndex: nextIndex,
            previousDrinks: newPreviousDrinks,
            recommendations: {},
            participants: updatedParticipants,
            venuesCompleted: state.venuesCompleted + 1,
            screen: 'final',
          })
        } else {
          set({
            currentVenueIndex: nextIndex,
            previousDrinks: newPreviousDrinks,
            recommendations: {},
            venuesCompleted: state.venuesCompleted + 1,
            screen: 'route',
          })
        }
      },

      replaceCurrentVenue: (newVenue) => {
        const state = get()
        const newVenues = [...state.venues]
        newVenues[state.currentVenueIndex] = newVenue
        set({ venues: newVenues, screen: 'route' })
      },

      resetTour: () => {
        set({
          screen: 'home',
          city: '',
          startLocation: null,
          budget: 'medium',
          participants: [],
          venues: [],
          currentVenueIndex: 0,
          venuesCompleted: 0,
          recommendations: {},
          previousDrinks: {},
        })
      },
    }),
    {
      name: 'drunk-tour-storage',
    },
  ),
)

export default useTourStore
