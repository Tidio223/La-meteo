import { useState } from 'react'
import axios from 'axios'
import './App.css'

type WeatherData = {
  city: string
  country: string
  temp: number
  feelsLike: number
  humidity: number
  clouds: number
  windSpeed: number
  description: string
}

function App() {
  const [query, setQuery] = useState('Paris')
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

  const fetchWeather = async (city: string) => {
    if (!apiKey) {
      setError("Clé d'API manquante (VITE_OPENWEATHER_API_KEY).")
      return
    }

    if (!city.trim()) return

    try {
      setLoading(true)
      setError(null)

      const response = await axios.get(
        'https://api.openweathermap.org/data/2.5/weather',
        {
          params: {
            q: city,
            appid: apiKey,
            units: 'metric',
            lang: 'fr',
          },
        },
      )

      const data = response.data

      setWeather({
        city: data.name,
        country: data.sys.country,
        temp: data.main.temp,
        feelsLike: data.main.feels_like,
        humidity: data.main.humidity,
        clouds: data.clouds.all,
        windSpeed: data.wind.speed,
        description: data.weather[0]?.description ?? '',
      })
    } catch (e) {
      setError('Ville non trouvée ou erreur de connexion.')
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    fetchWeather(query)
  }

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    if (event.key === 'Enter') {
      fetchWeather(query)
    }
  }

  return (
    <div className="app">
      <div className="search-bar">
        <input
          className="search-input"
          type="text"
          placeholder="Paris"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="search-icon" type="button" onClick={handleSearch}>
          🔍
        </button>
      </div>

      <div className="weather-card">
        {error && <p className="description">{error}</p>}

        {!weather && !error && (
          <p className="description">Tape une ville et appuie sur Entrée.</p>
        )}

        {weather && (
          <>
            <h2 className="city-name">
              {weather.city}, {weather.country}
            </h2>

            <div className="weather-main">
              <div className="weather-icon">☁️</div>
              <div className="temperature">
                {loading ? '...' : `${Math.round(weather.temp)}°C`}
              </div>
              <div className="description">{weather.description}</div>
            </div>

            <div className="details-grid">
              <div className="detail-card">
                <div className="detail-label">On se sent comme</div>
                <div className="detail-value">
                  {Math.round(weather.feelsLike)}°C
                </div>
              </div>
              <div className="detail-card">
                <div className="detail-label">Humidité</div>
                <div className="detail-value">{weather.humidity}%</div>
              </div>
              <div className="detail-card">
                <div className="detail-label">Nuageux</div>
                <div className="detail-value">{weather.clouds}%</div>
              </div>
              <div className="detail-card">
                <div className="detail-label">Vitesse du vent</div>
                <div className="detail-value">
                  {Math.round(weather.windSpeed)} m/s
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default App
