import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchForm from '../components/SearchForm'
import CityCard from '../components/CityCard'

const FEATURED_CITIES = [
  {
    name: 'New York', country: 'United States', lat: 40.71, lon: -74.01, admin1: 'New York',
    wide: true,
    gradient: 'linear-gradient(145deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
  },
  {
    name: 'Tokyo', country: 'Japan', lat: 35.69, lon: 139.69, admin1: 'Tokyo',
    gradient: 'linear-gradient(145deg, #1a1a2e 0%, #e94560 100%)',
  },
  {
    name: 'London', country: 'United Kingdom', lat: 51.51, lon: -0.12, admin1: 'England',
    gradient: 'linear-gradient(145deg, #16222a 0%, #3a6186 100%)',
  },
  {
    name: 'Sydney', country: 'Australia', lat: -33.87, lon: 151.21, admin1: 'New South Wales',
    gradient: 'linear-gradient(145deg, #093028 0%, #237a57 100%)',
  },
  {
    name: 'Dubai', country: 'UAE', lat: 25.20, lon: 55.27, admin1: 'Dubai',
    wide: true,
    gradient: 'linear-gradient(145deg, #3c1053 0%, #ad5389 60%, #f59e0b 100%)',
  },
  {
    name: 'Stockholm', country: 'Sweden', lat: 59.33, lon: 18.07, admin1: 'Stockholm County',
    gradient: 'linear-gradient(145deg, #1f1c2c 0%, #928dab 100%)',
  },
]

function Home() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searched, setSearched] = useState(false)
  const [cityWeather, setCityWeather] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    const fetchTemps = async () => {
      try {
        const fetches = FEATURED_CITIES.map((c) =>
          fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}` +
            `&current=temperature_2m,weather_code&timezone=auto`
          ).then((r) => r.json())
        )
        const all = await Promise.all(fetches)
        const temps = {}
        all.forEach((data, i) => {
          temps[FEATURED_CITIES[i].name] = {
            temp: data.current?.temperature_2m ?? null,
            code: data.current?.weather_code ?? null,
          }
        })
        setCityWeather(temps)
      } catch {
        // silently fail — cards still render without temp
      }
    }
    fetchTemps()
  }, [])

  const handleSearch = async (query) => {
    if (!query.trim()) return
    setLoading(true)
    setError(null)
    setSearched(true)
    setResults([])
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=10&language=en&format=json`
      )
      const data = await res.json()
      setResults(data.results || [])
    } catch {
      setError('Search failed. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSelectCity = (city) => {
    localStorage.setItem('selectedCity', JSON.stringify({
      name:    city.name,
      country: city.country,
      lat:     city.lat ?? city.latitude,
      lon:     city.lon ?? city.longitude,
      admin1:  city.admin1 || '',
    }))
    navigate('/weather')
  }

  const handleClearSearch = () => {
    setSearched(false)
    setResults([])
    setError(null)
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>Discover Weather</h2>
        <p className="subtitle">Search any city or explore featured locations worldwide.</p>
      </div>

      <SearchForm onSearch={handleSearch} loading={loading} />

      {/* ── Search state ── */}
      {searched && (
        <button className="back-link" onClick={handleClearSearch}>
          ← Back to featured cities
        </button>
      )}

      {loading && <p className="status-msg">Searching…</p>}
      {error   && <p className="error-msg">{error}</p>}

      {!loading && searched && results.length === 0 && !error && (
        <p className="status-msg">No cities found. Try a different name.</p>
      )}

      {results.length > 0 && (
        <>
          <p className="results-label">{results.length} results</p>
          <ul className="city-list">
            {results.map((city) => (
              <li key={city.id}>
                <button className="city-button" onClick={() => handleSelectCity(city)}>
                  <span className="city-name">{city.name}</span>
                  <span className="city-meta">
                    {city.admin1 ? `${city.admin1}, ` : ''}{city.country}
                    {' · '}{city.latitude.toFixed(2)}°N, {city.longitude.toFixed(2)}°E
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {/* ── Featured Cities bento ── */}
      {!searched && (
        <>
          <p className="section-label">Featured Cities</p>
          <div className="cities-bento">
            {FEATURED_CITIES.map((city) => (
              <CityCard
                key={city.name}
                city={city}
                weather={cityWeather[city.name]}
                onSelect={handleSelectCity}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default Home
