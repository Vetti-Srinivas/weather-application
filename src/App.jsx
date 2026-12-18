import { WeatherProvider } from './context/WeatherContext.jsx'
import Home from './pages/Home.jsx'

export default function App() {
  return (
    <WeatherProvider>
      <Home />
    </WeatherProvider>
  )
}
