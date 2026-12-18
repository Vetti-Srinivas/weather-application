const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const API_URL = 'https://api.openweathermap.org/data/2.5/weather'

// Calls the OpenWeatherMap API and returns one simple weather object.
export async function fetchWeatherByCity(city) {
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

  const data = await response.json()

  return {
    city: data.name,
    country: data.sys?.country ?? '',
    temp: data.main.temp,
    feelsLike: data.main.feels_like,
    tempMin: data.main.temp_min,
    tempMax: data.main.temp_max,
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    windSpeed: data.wind?.speed ?? 0,
    description: data.weather?.[0]?.description ?? '',
    main: data.weather?.[0]?.main ?? '',
    icon: data.weather?.[0]?.icon ?? '01d',
  }
}
