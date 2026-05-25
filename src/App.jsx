import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Weather from './pages/Weather'
import Favorites from './pages/Favorites'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="logo">Weather<span>.</span></div>
        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Discover
          </NavLink>
          <NavLink to="/weather" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Current
          </NavLink>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Favorites
          </NavLink>
        </nav>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
