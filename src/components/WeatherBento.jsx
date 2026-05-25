const WIND_DIRS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']

function WeatherBento({ city, weather, description, isFavorite, onToggleFavorite }) {
  const { current, daily } = weather

  const windDir = WIND_DIRS[Math.round(current.wind_direction_10m / 45) % 8]
  const sunrise = new Date(daily.sunrise[0]).toLocaleTimeString([], {
    hour: '2-digit', minute: '2-digit',
  })
  const sunset = new Date(daily.sunset[0]).toLocaleTimeString([], {
    hour: '2-digit', minute: '2-digit',
  })

  return (
    <div className="weather-bento">

      {/* ── Hero — col 1–2, row 1–2 ── */}
      <div className="bento-hero">
        <div className="hero-location">
          <div className="hero-city">{city.name}</div>
          <div className="hero-country">{city.country}</div>
        </div>
        <div className="hero-temp-block">
          <div className="hero-temp">
            {current.temperature_2m}<sup>°C</sup>
          </div>
          <div className="hero-desc">{description}</div>
          <div className="hero-feels">Feels like {current.apparent_temperature}°C</div>
        </div>
        <button
          onClick={onToggleFavorite}
          className={`btn-favorite${isFavorite ? ' favorited' : ''}`}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '★ Saved' : '☆ Save city'}
        </button>
      </div>

      {/* ── Right column, rows 1–2 ── */}
      <div className="bento-card accent-sky">
        <span className="bento-label">Humidity</span>
        <span className="bento-value">
          {current.relative_humidity_2m}<span className="unit">%</span>
        </span>
      </div>

      <div className="bento-card accent-violet">
        <span className="bento-label">Wind Speed</span>
        <span className="bento-value">
          {current.wind_speed_10m}<span className="unit">km/h</span>
        </span>
      </div>

      <div className="bento-card accent-amber">
        <span className="bento-label">Precipitation</span>
        <span className="bento-value">
          {current.precipitation}<span className="unit">mm</span>
        </span>
      </div>

      <div className="bento-card accent-green">
        <span className="bento-label">Wind Direction</span>
        <span className="bento-value">{windDir}</span>
        <span className="bento-sub">{current.wind_direction_10m}°</span>
      </div>

      {/* ── Row 3 — two wide cards ── */}
      <div className="bento-card bento-wide">
        <span className="bento-label">Today's Range</span>
        <span className="bento-value-sm">
          {daily.temperature_2m_min[0]}° — {daily.temperature_2m_max[0]}°C
        </span>
        <span className="bento-sub">Low / High</span>
      </div>

      <div className="bento-card bento-wide">
        <span className="bento-label">Sun</span>
        <span className="bento-value-sm">Rise {sunrise} · Set {sunset}</span>
        <span className="bento-sub">Local time</span>
      </div>

      {/* ── Row 4 ── */}
      <div className="bento-card">
        <span className="bento-label">Rain Today</span>
        <span className="bento-value">
          {daily.precipitation_sum[0]}<span className="unit">mm</span>
        </span>
      </div>

      <div className="bento-card bento-wide">
        <span className="bento-label">Condition</span>
        <span className="bento-value-sm">{description}</span>
        <span className="bento-sub">WMO code {current.weather_code}</span>
      </div>

    </div>
  )
}

export default WeatherBento
