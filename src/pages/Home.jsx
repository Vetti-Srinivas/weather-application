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
import SearchBox from '../components/SearchBox.jsx'
import InfoBox, {
  DEFAULT_PAGE_GRADIENT,
  getWeatherTier,
} from '../components/InfoBox.jsx'
import { useWeatherContext } from '../context/WeatherContext.jsx'

// Home page: header, unit switch, search, alerts and the weather card.
export default function Home() {
  const {
    weatherInfo,
    error,
    loading,
    lastUpdated,
    unit,
    searchWeather,
    changeUnit,
    clearError,
  } = useWeatherContext()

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
              onChange={(event, nextUnit) => changeUnit(nextUnit)}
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

          <SearchBox onSearch={searchWeather} loading={loading} />

          {error && (
            <Alert severity="error" onClose={clearError} sx={{ borderRadius: 2 }}>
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
