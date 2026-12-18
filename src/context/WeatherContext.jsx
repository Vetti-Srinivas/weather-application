import { createContext, useContext } from 'react'
import useWeather from '../hooks/useWeather.js'

const WeatherContext = createContext(null)

// Gives every component the same weather state (state lifting).
export function WeatherProvider({ children }) {
  const weather = useWeather()
  return <WeatherContext.Provider value={weather}>{children}</WeatherContext.Provider>
}

export function useWeatherContext() {
  const context = useContext(WeatherContext)
  if (!context) {
    throw new Error('useWeatherContext must be used inside WeatherProvider')
  }
  return context
}
