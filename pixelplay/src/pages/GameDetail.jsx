import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { fetchGameById } from '../services/api'

export default function GameDetail() {
  const { id } = useParams()
  const [game, setGame] = useState(null)
  const [fav, setFav] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    fetchGameById(id)
      .then(data => setGame(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('favorites') || '[]')
    setFav(saved.includes(Number(id)))
  }, [id])

  function toggleFavorite() {
    const saved = JSON.parse(localStorage.getItem('favorites') || '[]')
    let next = saved
    if (fav) next = saved.filter(x => x !== Number(id))
    else next = [...new Set([...saved, Number(id)])]
    localStorage.setItem('favorites', JSON.stringify(next))
    setFav(!fav)
  }

  if (loading) return <p>Cargando…</p>
  if (error) return <p>Ocurrió un error: {error}</p>
  if (!game) return null

  return (
    <section className="detail">
      <img src={game.thumbnail} alt={`Portada de ${game.title}`} />
      <div>
        <h1>{game.title}</h1>
        <p>{game.short_description}</p>
        <p className="muted">{game.genre} · {game.platform}</p>
        <button className="btn" onClick={toggleFavorite}>
          {fav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        </button>
      </div>
    </section>
  )
}
