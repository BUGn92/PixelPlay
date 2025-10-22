import { useEffect, useState } from 'react'
import { fetchGameById } from '../services/api'

export default function Favorites() {
  const [games, setGames] = useState([])

  useEffect(() => {
    const ids = JSON.parse(localStorage.getItem('favorites') || '[]')
    Promise.all(ids.map(id => fetchGameById(id))).then(setGames)
  }, [])

  if (!games.length) return <p>No tenés favoritos aún.</p>

  return (
    <section>
      <h1>Favoritos</h1>
      <ul className="list">
        {games.map(g => <li key={g.id}>{g.title}</li>)}
      </ul>
    </section>
  )
}
