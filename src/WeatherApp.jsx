import { useCallback, useEffect, useState } from 'react'
import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import WbCloudyIcon from '@mui/icons-material/WbCloudy'
import SearchBox from './components/SearchBox.jsx'
import InfoBox, {
  DEFAULT_PAGE_GRADIENT,
  getWeatherTier,
} from './components/InfoBox.jsx'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const API_URL = 'https://api.openweathermap.org/data/2.5/weather'
const DEFAULT_CITY = 'London'

/**
 * WeatherApp: root component. It owns the state and passes data down
 * through props and actions up through callbacks (state lifting).
 */
export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [unit, setUnit] = useState('metric') // 'metric' = °C, 'imperial' = °F

  // Fetch the weather and clean the API response into one simple object.
  const getWeatherInfo = useCallback(async (city) => {
    if (!API_KEY || !API_KEY.trim()) {
      throw new Error(
        'Missing API key. Add VITE_OPENWEATHER_API_KEY to the .env file, then restart the dev server.',
      )
    }

    const params = new URLSearchParams({
      q: city,
      units: 'metric',
      appid: API_KEY,
    })

    let response
    try {
      response = await fetch(`${API_URL}?${params.toString()}`)
    } catch (networkError) {
      console.error('Weather API network failure:', networkError)
      throw new Error('Network error. Check your internet connection and try again.', {
        cause: networkError,
      })
    }

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`City "${city}" not found. Check the spelling and try again.`)
      }
      if (response.status === 401) {
        throw new Error('Invalid API key. Check VITE_OPENWEATHER_API_KEY in the .env file.')
      }
      throw new Error(`Weather service error (${response.status}). Please try again later.`)
    }

    const jsonResponse = await response.json()

    return {
      city: jsonResponse.name,
      country: jsonResponse.sys?.country ?? '',
      temp: jsonResponse.main.temp,
      feelsLike: jsonResponse.main.feels_like,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      pressure: jsonResponse.main.pressure,
      windSpeed: jsonResponse.wind?.speed ?? 0,
      description: jsonResponse.weather?.[0]?.description ?? '',
      main: jsonResponse.weather?.[0]?.main ?? '',
      icon: jsonResponse.weather?.[0]?.icon ?? '01d',
    }
  }, [])

  // Callback passed down to SearchBox. It lifts the new city to this state.
  const updateInfo = useCallback(
    async (city) => {
      setLoading(true)
      setError('')
      try {
        const info = await getWeatherInfo(city)
        setWeatherInfo(info)
        setLastUpdated(new Date())
      } catch (err) {
        console.error('Weather update failed:', err)
        setWeatherInfo(null)
        setError(err.message || 'Could not load weather data. Please try again.')
      } finally {
        setLoading(false)
      }
    },
    [getWeatherInfo],
  )

  // Load the default city when the app mounts for the first time.
  useEffect(() => {
    let cancelled = false

    getWeatherInfo(DEFAULT_CITY)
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
  }, [getWeatherInfo])

  const handleUnitChange = (event, nextUnit) => {
    if (nextUnit) setUnit(nextUnit)
  }

  const tier = weatherInfo ? getWeatherTier(weatherInfo.temp, weatherInfo.main) : null

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 3, sm: 6 },
        px: 2,
        background: tier ? tier.pageGradient : DEFAULT_PAGE_GRADIENT,
        transition: 'background 0.6s ease',
      }}
    >
      <Container maxWidth="sm">
        <Stack spacing={2.5}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            gap={1.5}
          >
            <Stack direction="row" spacing={1.25} alignItems="center">
              <WbCloudyIcon sx={{ fontSize: 40, color: '#2563eb' }} />
              <Box>
                <Typography variant="h5" fontWeight={700} color="#0f172a">
                  Weather Application
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  React • Material UI • OpenWeatherMap
                </Typography>
              </Box>
            </Stack>

            <ToggleButtonGroup
              value={unit}
              exclusive
              onChange={handleUnitChange}
              size="small"
              aria-label="Temperature unit"
              sx={{ bgcolor: 'rgba(255, 255, 255, 0.7)' }}
            >
              <ToggleButton value="metric" aria-label="Show Celsius">
                °C
              </ToggleButton>
              <ToggleButton value="imperial" aria-label="Show Fahrenheit">
                °F
              </ToggleButton>
            </ToggleButtonGroup>
          </Stack>

          <SearchBox onSearch={updateInfo} loading={loading} />

          {error && (
            <Alert severity="error" onClose={() => setError('')} sx={{ borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          {loading && (
            <Stack alignItems="center" spacing={1} sx={{ py: 2 }}>
              <CircularProgress size={32} />
              <Typography variant="body2" color="text.secondary">
                Loading weather data...
              </Typography>
            </Stack>
          )}

          {!loading && weatherInfo && (
            <InfoBox info={weatherInfo} unit={unit} />
          )}

          {!loading && !weatherInfo && !error && (
            <Typography align="center" color="text.secondary">
              Search for a city to see the weather.
            </Typography>
          )}

          {lastUpdated && (
            <Stack
              direction="row"
              spacing={0.75}
              justifyContent="center"
              alignItems="center"
              sx={{ color: 'text.secondary' }}
            >
              <AccessTimeIcon fontSize="small" />
              <Typography variant="caption">
                Last updated: {lastUpdated.toLocaleString()}
              </Typography>
            </Stack>
          )}
        </Stack>
      </Container>
    </Box>
  )
}
