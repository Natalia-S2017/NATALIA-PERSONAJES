import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import IntroPage from './pages/IntroPage'
import CharacterPage from './pages/CharacterPage'
import CreditsPage from './pages/CreditsPage'
import NavMenu from './components/NavMenu'
import LanguageSelector from './components/LanguageSelector'
import { useState, useEffect } from 'react'
import { CHARACTERS } from './data/characters'
import { useProgress } from '@react-three/drei'
function LoadingScreen() {
  const { active, progress } = useProgress()

  // Solo se oculta cuando Three.js termina de cargar todo y llega al 100%
  if (!active && progress === 100) return null

  return (
    <div className="loading-screen">
      <p className="loading-title">🎮 Recorrido Virtual 3D</p>
      <div className="loading-bar-container">
        <div
          className="loading-bar"
          style={{ width: `${Math.round(progress)}%` }}
        />
      </div>
      <p className="loading-text">
        Cargando experiencia... {Math.round(progress)}%
      </p>
    </div>
  )
}
function NavArrows() {
  const navigate = useNavigate()
  const location = useLocation()
  // No mostrar en la página de inicio
  if (location.pathname === '/') {
    return null
   } 
  const routes = ['/', '/mario', '/pacman', '/crash', '/creditos']
  const currentIndex = routes.indexOf(location.pathname)
  const prevRoute = routes[(currentIndex - 1 + routes.length) % routes.length]
  const nextRoute = routes[(currentIndex + 1) % routes.length]

return (
    <div className="nav-arrows-bar">
      <button
        className="nav-arrow nav-arrow--left"
        onClick={() => navigate(prevRoute)}
        aria-label="Anterior"
      >
        <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="square" strokeLinejoin="miter">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        className="nav-arrow nav-arrow--right"
        onClick={() => navigate(nextRoute)}
        aria-label="Siguiente"
      >
        <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="square" strokeLinejoin="miter">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  )
}

export default function App() {
const [loading, setLoading] = useState(true)

useEffect(() => {
  const timer = setTimeout(() => setLoading(false), 2500)
  return () => clearTimeout(timer)
}, [])

if (loading) return <LoadingScreen />
  return (
    <div className="app">
      <header className="app-header">
        <LanguageSelector />
        <NavMenu />
      </header>
      <NavArrows />
      <main>
        <Routes>
          <Route path="/" element={<IntroPage />} />
          <Route path="/mario" element={<CharacterPage character={CHARACTERS.mario} />} />
          <Route path="/pacman" element={<CharacterPage character={CHARACTERS.pacman} />} />
          <Route path="/crash" element={<CharacterPage character={CHARACTERS.crash} />} />
          <Route path="/creditos" element={<CreditsPage />} />
        </Routes>
      </main>
    </div>
  )
}