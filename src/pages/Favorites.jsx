import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function Favorites() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })
  const navigate = useNavigate()

  const handleSelectCity = (city) => {
    localStorage.setItem('selectedCity', JSON.stringify(city))
    navigate('/weather')
  }

  const handleRemove = (city) => {
    const newFavs = favorites.filter(
      (f) => !(f.name === city.name && f.country === city.country)
    )
    setFavorites(newFavs)
    localStorage.setItem('favorites', JSON.stringify(newFavs))
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>Favorite Cities</h2>
        <p className="subtitle">Your saved cities for quick access.</p>
      </div>

      {favorites.length === 0 ? (
        <p className="status-msg">
          No favorites yet. <Link to="/">Search for a city</Link> and add it to favorites!
        </p>
      ) : (
        <ul className="city-list">
          {favorites.map((city) => (
            <li key={`${city.name}-${city.country}`} className="city-item favorite-item">
              <div className="favorite-info">
                <span className="city-name">{city.name}</span>
                <span className="city-meta">
                  {city.admin1 ? `${city.admin1}, ` : ''}{city.country}
                </span>
              </div>
              <div className="favorite-actions">
                <button
                  onClick={() => handleSelectCity(city)}
                  className="btn btn-primary"
                >
                  View Weather
                </button>
                <button
                  onClick={() => handleRemove(city)}
                  className="btn btn-danger"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Favorites
