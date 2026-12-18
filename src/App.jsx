import { useCallback, useEffect, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  CircularProgress,
  Container,
  Divider,
  Paper,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import AcUnitIcon from '@mui/icons-material/AcUnit'
import AirIcon from '@mui/icons-material/Air'
import CloudIcon from '@mui/icons-material/Cloud'
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat'
import SearchIcon from '@mui/icons-material/Search'
import ThunderstormIcon from '@mui/icons-material/Thunderstorm'
import WaterDropIcon from '@mui/icons-material/WaterDrop'
import WbCloudyIcon from '@mui/icons-material/WbCloudy'
import WbSunnyIcon from '@mui/icons-material/WbSunny'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const API_URL = 'https://api.openweathermap.org/data/2.5/weather'
const DEFAULT_CITY = 'London'

/**
 * Weather tiers drive the dynamic UI:
 * - temp <= 0  -> freezing (snow/frost look, winter icon)
 * - temp < 10  -> cold (blue look)
 * - temp > 30  -> hot (warm look, red temperature)
 * - 10 to 30   -> look follows the weather condition
 */
const TIERS = {
  freezing: {
    cardGradient: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #f0f9ff 100%)',
    pageGradient: 'linear-gradient(160deg, #dbeafe 0%, #e0f2fe 45%, #f8fafc 100%)',
    iconColor: '#0284c7',
    titleColor: '#0c4a6e',
  },
  cold: {
    cardGradient: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 50%, #e0f2fe 100%)',
    pageGradient: 'linear-gradient(160deg, #e0e7ff 0%, #dbeafe 45%, #eff6ff 100%)',
    iconColor: '#2563eb',
    titleColor: '#1e3a8a',
  },
  hot: {
    cardGradient: 'linear-gradient(135deg, #fef3c7 0%, #fdba74 55%, #fca5a5 100%)',
    pageGradient: 'linear-gradient(160deg, #fff7ed 0%, #ffedd5 45%, #fee2e2 100%)',
    iconColor: '#ea580c',
    titleColor: '#7c2d12',
  },
  storm: {
    cardGradient: 'linear-gradient(135deg, #c7d2fe 0%, #a5b4fc 55%, #94a3b8 100%)',
    pageGradient: 'linear-gradient(160deg, #e0e7ff 0%, #cbd5e1 100%)',
    iconColor: '#4338ca',
    titleColor: '#1e1b4b',
  },
  rain: {
    cardGradient: 'linear-gradient(135deg, #cffafe 0%, #a5f3fc 55%, #93c5fd 100%)',
    pageGradient: 'linear-gradient(160deg, #ecfeff 0%, #dbeafe 50%, #eef2ff 100%)',
    iconColor: '#0369a1',
    titleColor: '#0c4a6e',
  },
  cloudy: {
    cardGradient: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 55%, #cbd5e1 100%)',
    pageGradient: 'linear-gradient(160deg, #f8fafc 0%, #e2e8f0 100%)',
    iconColor: '#475569',
    titleColor: '#1e293b',
  },
  mild: {
    cardGradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 55%, #bfdbfe 100%)',
    pageGradient: 'linear-gradient(160deg, #ecfdf5 0%, #e0f2fe 50%, #eef2ff 100%)',
    iconColor: '#059669',
    titleColor: '#064e3b',
  },
}

const DEFAULT_PAGE_GRADIENT =
  'linear-gradient(160deg, #eef2ff 0%, #e0f2fe 50%, #f0fdfa 100%)'

function getWeatherTier(temp, main = '') {
  if (temp <= 0) return TIERS.freezing
  if (temp < 10) return TIERS.cold
  if (temp > 30) return TIERS.hot
  const condition = main.toLowerCase()
  if (condition === 'thunderstorm') return TIERS.storm
  if (condition === 'rain' || condition === 'drizzle') return TIERS.rain
  if (condition === 'clouds') return TIERS.cloudy
  return TIERS.mild
}

function getWeatherIcon(temp, main = '') {
  if (temp <= 0) return AcUnitIcon
  switch (main.toLowerCase()) {
    case 'clear':
      return WbSunnyIcon
    case 'clouds':
      return CloudIcon
    case 'rain':
    case 'drizzle':
      return WaterDropIcon
    case 'thunderstorm':
      return ThunderstormIcon
    case 'snow':
      return AcUnitIcon
    case 'mist':
    case 'fog':
    case 'haze':
    case 'smoke':
    case 'dust':
    case 'sand':
    case 'ash':
      return AirIcon
    default:
      return WbCloudyIcon
  }
}

const convertTemp = (celsius, unit) =>
  unit === 'imperial' ? (celsius * 9) / 5 + 32 : celsius

const formatTemp = (celsius, unit) => Math.round(convertTemp(celsius, unit))

function getTempColor(celsius) {
  if (celsius > 30) return '#dc2626'
  if (celsius < 10) return '#2563eb'
  return '#1e293b'
}

function Metric({ icon, label, value }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.25,
        p: 1.25,
        borderRadius: 2.5,
        bgcolor: 'rgba(148, 163, 184, 0.12)',
      }}
    >
      <Box sx={{ display: 'flex', color: 'text.secondary' }}>{icon}</Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          display="block"
          sx={{ lineHeight: 1.2 }}
        >
          {label}
        </Typography>
        <Typography variant="body2" fontWeight={600} noWrap>
          {value}
        </Typography>
      </Box>
    </Box>
  )
}

/**
 * SearchBox: controlled city search form.
 * Input state stays local. The valid city name goes up through onSearch.
 */
function SearchBox({ onSearch, loading = false }) {
  const [city, setCity] = useState('')
  const [touched, setTouched] = useState(false)

  const trimmed = city.trim()
  const onlySpaces = city.length > 0 && trimmed.length === 0
  const tooShort = trimmed.length > 0 && trimmed.length < 2
  const empty = touched && trimmed.length === 0

  let errorText = ''
  if (onlySpaces) errorText = 'City name cannot be only spaces.'
  else if (tooShort) errorText = 'Enter at least 2 characters.'
  else if (empty) errorText = 'Enter a city name.'

  const handleChange = (event) => {
    setCity(event.target.value)
    setTouched(true)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setTouched(true)
    if (trimmed.length < 2) return
    onSearch(trimmed)
  }

  return (
    <Paper
      component="form"
      noValidate
      onSubmit={handleSubmit}
      elevation={0}
      sx={{
        p: 1.5,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        gap: 1.5,
        borderRadius: 3,
        bgcolor: 'rgba(255, 255, 255, 0.88)',
        backdropFilter: 'blur(8px)',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)',
      }}
    >
      <TextField
        label="City name"
        placeholder="e.g. London, Tokyo, Mumbai"
        value={city}
        onChange={handleChange}
        error={errorText !== ''}
        helperText={errorText || 'Search any city in the world.'}
        size="small"
        disabled={loading}
        sx={{ flex: '1 1 220px', minWidth: 0 }}
      />
      <Button
        type="submit"
        variant="contained"
        startIcon={<SearchIcon />}
        disabled={loading}
        sx={{
          height: 40,
          px: 3,
          whiteSpace: 'nowrap',
          textTransform: 'none',
          fontWeight: 600,
          boxShadow: '0 6px 16px rgba(37, 99, 235, 0.28)',
        }}
      >
        {loading ? 'Searching...' : 'Search'}
      </Button>
    </Paper>
  )
}

/**
 * InfoBox: presentation card. It only shows the props it receives.
 */
function InfoBox({ info, unit }) {
  if (!info) return null

  const tier = getWeatherTier(info.temp, info.main)
  const WeatherIcon = getWeatherIcon(info.temp, info.main)
  const symbol = unit === 'imperial' ? 'F' : 'C'
  const windSpeed =
    unit === 'imperial'
      ? `${(info.windSpeed * 2.23694).toFixed(1)} mph`
      : `${(info.windSpeed * 3.6).toFixed(1)} km/h`

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 4,
        overflow: 'hidden',
        bgcolor: 'rgba(255, 255, 255, 0.92)',
        boxShadow: '0 20px 45px rgba(15, 23, 42, 0.12)',
      }}
    >
      <CardMedia
        component="div"
        sx={{
          background: tier.cardGradient,
          py: 3,
          px: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <Box
          sx={{
            width: 112,
            height: 112,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'rgba(255, 255, 255, 0.6)',
            boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.7)',
          }}
        >
          <WeatherIcon sx={{ fontSize: 72, color: tier.iconColor }} />
        </Box>
        <Typography
          variant="h5"
          fontWeight={700}
          color={tier.titleColor}
          textAlign="center"
        >
          {info.city}
          {info.country ? `, ${info.country}` : ''}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            textTransform: 'capitalize',
            color: tier.titleColor,
            opacity: 0.85,
          }}
        >
          {info.description}
        </Typography>
      </CardMedia>

      <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
        <Typography
          variant="h2"
          component="p"
          fontWeight={700}
          textAlign="center"
          sx={{
            color: getTempColor(info.temp),
            lineHeight: 1.1,
            fontSize: { xs: '3.5rem', sm: '4.5rem' },
          }}
        >
          {formatTemp(info.temp, unit)}°{symbol}
        </Typography>
        <Typography
          variant="body2"
          textAlign="center"
          color="text.secondary"
          sx={{ mt: 0.5, mb: 2.5 }}
        >
          Feels like {formatTemp(info.feelsLike, unit)}°{symbol}
        </Typography>

        <Divider sx={{ mb: 2.5 }} />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 1.5,
          }}
        >
          <Metric
            icon={<DeviceThermostatIcon fontSize="small" />}
            label="Min / Max"
            value={`${formatTemp(info.tempMin, unit)}° / ${formatTemp(info.tempMax, unit)}°${symbol}`}
          />
          <Metric
            icon={<WaterDropIcon fontSize="small" />}
            label="Humidity"
            value={`${info.humidity}%`}
          />
          <Metric
            icon={<AirIcon fontSize="small" />}
            label="Wind speed"
            value={windSpeed}
          />
          <Metric
            icon={<CloudIcon fontSize="small" />}
            label="Condition"
            value={info.main || '—'}
          />
        </Box>
      </CardContent>
    </Card>
  )
}

/**
 * App: root component. It owns the state and passes data down
 * through props and actions up through callbacks (state lifting).
 */
export default function App() {
  const [weatherInfo, setWeatherInfo] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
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
      throw new Error('Network error. Check your internet connection and try again.')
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
    updateInfo(DEFAULT_CITY)
  }, [updateInfo])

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
                  SapphireIQ Weather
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
