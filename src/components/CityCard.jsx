function CityCard({ city, weather, onSelect }) {
  return (
    <div
      className={`city-card${city.wide ? ' wide' : ''}`}
      style={{ background: city.gradient }}
      onClick={() => onSelect(city)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(city)}
      aria-label={`View weather for ${city.name}, ${city.country}`}
    >
      <div className="city-card-content">
        <div className="city-card-name">{city.name}</div>
        <div className="city-card-country">{city.country}</div>
        {weather
          ? <div className="city-card-temp">{weather.temp}°C</div>
          : <div className="city-card-loading">—</div>
        }
      </div>
    </div>
  )
}

export default CityCard
