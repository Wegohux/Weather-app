function HourlyForecast({ time, temp, precipitation, windSpeed }) {
  const hour = new Date(time).getHours()
  const label = `${String(hour).padStart(2, '0')}:00`

  return (
    <div className="hourly-item">
      <div className="hourly-time">{label}</div>
      <div className="hourly-temp">{temp}°C</div>
      <div className="hourly-precip">{precipitation}%</div>
      <div className="hourly-wind">{windSpeed} km/h</div>
    </div>
  )
}

export default HourlyForecast
