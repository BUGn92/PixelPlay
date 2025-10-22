import { useEffect, useState, useMemo } from 'react'
import { fetchGames } from '../services/api'
import GameCard from '../components/GameCard'

export default function Games() {
  const [games, setGames] = useState([])
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    setLoading(true)
    fetchGames()
      .then(data => { if (alive) setGames(data) })
      .catch(err => { if (alive) setError(err.message) })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [])

  const filtered = useMemo(() => {
    return games.filter(g => {
      const matchText = g.title.toLowerCase().includes(query.toLowerCase())
      const matchGenre = genre === 'all' || g.genre?.toLowerCase() === genre
      return matchText && matchGenre
    })
  }, [games, query, genre])

  const genres = useMemo(() => {
    const set = new Set(games.map(g => g.genre?.toLowerCase()).filter(Boolean))
    return ['all', ...Array.from(set).sort()]
  }, [games])

  if (loading) return <p>Cargando juegos…</p>
  if (error) return <p>Ocurrió un error: {error}</p>

  return (
    <section>
      <h1>Catálogo</h1>
      <div className="filters">
        <input
          placeholder="Buscar por título…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          aria-label="Buscar juegos por título"
        />
        <select value={genre} onChange={e => setGenre(e.target.value)} aria-label="Filtrar por género">
          {genres.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      <div className="grid">
        {filtered.map(g => <GameCard key={g.id} game={g} />)}
      </div>
    </section>
  )
}
