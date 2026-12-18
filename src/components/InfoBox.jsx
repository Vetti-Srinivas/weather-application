import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Divider,
  Typography,
} from '@mui/material'
import AcUnitIcon from '@mui/icons-material/AcUnit'
import AirIcon from '@mui/icons-material/Air'
import CloudIcon from '@mui/icons-material/Cloud'
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat'
import ThunderstormIcon from '@mui/icons-material/Thunderstorm'
import WaterDropIcon from '@mui/icons-material/WaterDrop'
import WbCloudyIcon from '@mui/icons-material/WbCloudy'
import WbSunnyIcon from '@mui/icons-material/WbSunny'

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

export const DEFAULT_PAGE_GRADIENT =
  'linear-gradient(160deg, #eef2ff 0%, #e0f2fe 50%, #f0fdfa 100%)'

export function getWeatherTier(temp, main = '') {
  if (temp <= 0) return TIERS.freezing
  if (temp < 10) return TIERS.cold
  if (temp > 30) return TIERS.hot
  const condition = main.toLowerCase()
  if (condition === 'thunderstorm') return TIERS.storm
  if (condition === 'rain' || condition === 'drizzle') return TIERS.rain
  if (condition === 'clouds') return TIERS.cloudy
  return TIERS.mild
}

function renderWeatherIcon(temp, main = '', sx) {
  if (temp <= 0) return <AcUnitIcon sx={sx} />
  switch (main.toLowerCase()) {
    case 'clear':
      return <WbSunnyIcon sx={sx} />
    case 'clouds':
      return <CloudIcon sx={sx} />
    case 'rain':
    case 'drizzle':
      return <WaterDropIcon sx={sx} />
    case 'thunderstorm':
      return <ThunderstormIcon sx={sx} />
    case 'snow':
      return <AcUnitIcon sx={sx} />
    case 'mist':
    case 'fog':
    case 'haze':
    case 'smoke':
    case 'dust':
    case 'sand':
    case 'ash':
      return <AirIcon sx={sx} />
    default:
      return <WbCloudyIcon sx={sx} />
  }
}

export const convertTemp = (celsius, unit) =>
  unit === 'imperial' ? (celsius * 9) / 5 + 32 : celsius

export const formatTemp = (celsius, unit) => Math.round(convertTemp(celsius, unit))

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
 * InfoBox: presentation card. It only shows the props it receives.
 */
export default function InfoBox({ info, unit }) {
  if (!info) return null

  const tier = getWeatherTier(info.temp, info.main)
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
          {renderWeatherIcon(info.temp, info.main, {
            fontSize: 72,
            color: tier.iconColor,
          })}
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
