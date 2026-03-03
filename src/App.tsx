import useTourStore from './store'
import HomeScreen from './screens/HomeScreen'
import TourSetupScreen from './screens/TourSetupScreen'
import ParticipantsScreen from './screens/ParticipantsScreen'
import GeneratingScreen from './screens/GeneratingScreen'
import RouteScreen from './screens/RouteScreen'
import VenueScreen from './screens/VenueScreen'
import FinalScreen from './screens/FinalScreen'

export default function App() {
  const screen = useTourStore((s) => s.screen)

  return (
    <div className="min-h-dvh bg-dark text-white">
      {screen === 'home' && <HomeScreen />}
      {screen === 'setup' && <TourSetupScreen />}
      {screen === 'participants' && <ParticipantsScreen />}
      {screen === 'generating' && <GeneratingScreen />}
      {screen === 'route' && <RouteScreen />}
      {(screen === 'venue-recommendations' || screen === 'venue-drinking') && <VenueScreen />}
      {screen === 'final' && <FinalScreen />}
    </div>
  )
}
