import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const API_URL = 'https://api.openweathermap.org/data/2.5/weather'

// Loads the module again so it reads the current env value.
async function loadApi() {
  vi.resetModules()
  return import('./weatherApi.js')
}

describe('fetchWeatherByCity error messages', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_OPENWEATHER_API_KEY', 'test-key')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('asks for the key when it is missing', async () => {
    vi.stubEnv('VITE_OPENWEATHER_API_KEY', '')
    const { fetchWeatherByCity } = await loadApi()
    await expect(fetchWeatherByCity('London')).rejects.toThrow('Missing API key')
  })

  it('shows a clear message when the city is not found (404)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }))
    const { fetchWeatherByCity } = await loadApi()
    await expect(fetchWeatherByCity('Atlantis')).rejects.toThrow(
      'City "Atlantis" not found. Check the spelling and try again.',
    )
  })

  it('shows a clear message for a bad key (401)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 401 }))
    const { fetchWeatherByCity } = await loadApi()
    await expect(fetchWeatherByCity('London')).rejects.toThrow('Invalid API key')
  })

  it('shows the status code for other server errors', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }))
    const { fetchWeatherByCity } = await loadApi()
    await expect(fetchWeatherByCity('London')).rejects.toThrow(
      'Weather service error (500). Please try again later.',
    )
  })

  it('shows a network message when fetch fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    const { fetchWeatherByCity } = await loadApi()
    await expect(fetchWeatherByCity('London')).rejects.toThrow('Network error')
  })
})

describe('fetchWeatherByCity success', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('calls the API with metric units and returns a clean object', async () => {
    vi.stubEnv('VITE_OPENWEATHER_API_KEY', 'test-key')
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        name: 'London',
        sys: { country: 'GB' },
        main: {
          temp: 9.4,
          feels_like: 8.1,
          temp_min: 8,
          temp_max: 9,
          humidity: 88,
          pressure: 1012,
        },
        wind: { speed: 2.2 },
        weather: [{ description: 'clear sky', main: 'Clear', icon: '01n' }],
      }),
    })
    vi.stubGlobal('fetch', fetchMock)

    const { fetchWeatherByCity } = await loadApi()
    const info = await fetchWeatherByCity('London')
    const url = fetchMock.mock.calls[0][0]

    expect(url).toContain(API_URL)
    expect(url).toContain('q=London')
    expect(url).toContain('units=metric')
    expect(url).toContain('appid=test-key')
    expect(info).toEqual({
      city: 'London',
      country: 'GB',
      temp: 9.4,
      feelsLike: 8.1,
      tempMin: 8,
      tempMax: 9,
      humidity: 88,
      pressure: 1012,
      windSpeed: 2.2,
      description: 'clear sky',
      main: 'Clear',
      icon: '01n',
    })
  })
})
