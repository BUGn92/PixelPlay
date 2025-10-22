import { Link } from 'react-router-dom'

export default function GameCard({ game }) {
  return (
    <article className="card">
      <img src={game.thumbnail} alt={`Portada de ${game.title}`} loading="lazy" />
      <div className="card-body">
        <h3>{game.title}</h3>
        <p className="muted">{game.genre} · {game.platform}</p>
        <Link className="btn" to={`/juego/${game.id}`}>Ver detalle</Link>
      </div>
    </article>
  )
}
