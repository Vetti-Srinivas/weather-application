import { useCallback, useEffect, useState } from 'react'
import { fetchWeatherByCity } from '../services/weatherApi.js'

const DEFAULT_CITY = 'London'

// Holds the weather state for the app: data, loading, error and unit.
export default function useWeather() {
  const [weatherInfo, setWeatherInfo] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [unit, setUnit] = useState('metric') // 'metric' = °C, 'imperial' = °F

  // Load the default city when the app mounts for the first time.
  useEffect(() => {
    let cancelled = false

    fetchWeatherByCity(DEFAULT_CITY)
      .then((info) => {
        if (cancelled) return
        setWeatherInfo(info)
        setLastUpdated(new Date())
      })
      .catch((err) => {
        if (cancelled) return
        console.error('Weather update failed:', err)
        setWeatherInfo(null)
        setError(err.message || 'Could not load weather data. Please try again.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  // Called by the search box. Shows the spinner and loads a new city.
  const searchWeather = useCallback(async (city) => {
    setLoading(true)
    setError('')
    try {
      const info = await fetchWeatherByCity(city)
      setWeatherInfo(info)
      setLastUpdated(new Date())
    } catch (err) {
      console.error('Weather update failed:', err)
      setWeatherInfo(null)
      setError(err.message || 'Could not load weather data. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  const changeUnit = useCallback((nextUnit) => {
    if (nextUnit) setUnit(nextUnit)
  }, [])

  const clearError = useCallback(() => setError(''), [])

  return {
    weatherInfo,
    error,
    loading,
    lastUpdated,
    unit,
    searchWeather,
    changeUnit,
    clearError,
  }
}
