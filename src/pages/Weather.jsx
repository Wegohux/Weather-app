import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import WeatherBento from '../components/WeatherBento'
import HourlyForecast from '../components/HourlyForecast'

const WEATHER_DESCRIPTIONS = {
  0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
  45: 'Foggy', 48: 'Rime fog',
  51: 'Light drizzle', 53: 'Moderate drizzle', 55: 'Dense drizzle',
  61: 'Slight rain', 63: 'Moderate rain', 65: 'Heavy rain',
  71: 'Slight snow', 73: 'Moderate snow', 75: 'Heavy snow',
  80: 'Rain showers', 81: 'Moderate showers', 82: 'Violent showers',
  95: 'Thunderstorm', 96: 'Thunderstorm + hail', 99: 'Thunderstorm + heavy hail',
}

function Weather() {
  const [city, setCity] = useState(null)
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const savedFavs = localStorage.getItem('favorites')
    if (savedFavs) setFavorites(JSON.parse(savedFavs))

    const savedCity = localStorage.getItem('selectedCity')
    if (savedCity) {
      const parsed = JSON.parse(savedCity)
      setCity(parsed)
      fetchWeather(parsed)
    }
  }, [])

  const fetchWeather = async (cityData) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${cityData.lat}&longitude=${cityData.lon}` +
        `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m` +
        `&hourly=temperature_2m,precipitation_probability,wind_speed_10m,weather_code` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum` +
        `&timezone=auto&forecast_days=2`
      )
      const data = await res.json()
      setWeather(data)
    } catch {
      setError('Failed to load weather data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const isFavorite =
    city !== null &&
    favorites.some((f) => f.name === city.name && f.country === city.country)

  const toggleFavorite = () => {
    if (!city) return
    const newFavs = isFavorite
      ? favorites.filter((f) => !(f.name === city.name && f.country === city.country))
      : [...favorites, city]
    setFavorites(newFavs)
    localStorage.setItem('favorites', JSON.stringify(newFavs))
  }

  const getHourlySlice = () => {
    if (!weather) return []
    const now = new Date()
    const times = weather.hourly.time
    let startIdx = times.findIndex((t) => new Date(t) > now)
    if (startIdx === -1) startIdx = 0
    return times.slice(startIdx, startIdx + 8).map((time, i) => ({
      time,
      temp:          weather.hourly.temperature_2m[startIdx + i],
      precipitation: weather.hourly.precipitation_probability[startIdx + i],
      windSpeed:     weather.hourly.wind_speed_10m[startIdx + i],
    }))
  }

  if (!city) {
    return (
      <div className="page">
        <p className="status-msg">
          No city selected. <Link to="/">Search for a city</Link> to get started.
        </p>
      </div>
    )
  }

  const description = weather
    ? (WEATHER_DESCRIPTIONS[weather.current.weather_code] ?? 'Unknown')
    : ''

  const hourlyData = getHourlySlice()

  return (
    <div className="page">
      <div className="weather-page-header">
        <div>
          <div className="weather-page-title">{city.name}, {city.country}</div>
          {city.admin1 && <div className="weather-page-region">{city.admin1}</div>}
        </div>
      </div>

      {loading && <p className="status-msg">Loading weather data…</p>}
      {error   && <p className="error-msg">{error}</p>}

      {weather && !loading && (
        <>
          <WeatherBento
            city={city}
            weather={weather}
            description={description}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
          />

          {hourlyData.length > 0 && (
            <section className="hourly-section">
              <p className="hourly-title">Next {hourlyData.length} Hours</p>
              <div className="hourly-list">
                {hourlyData.map((item) => (
                  <HourlyForecast
                    key={item.time}
                    time={item.time}
                    temp={item.temp}
                    precipitation={item.precipitation}
                    windSpeed={item.windSpeed}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}

export default Weather
