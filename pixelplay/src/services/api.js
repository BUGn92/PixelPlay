const BASE = 'https://www.freetogame.com/api' // pública y sin key

export async function fetchGames() {
  const res = await fetch(`${BASE}/games`)
  if (!res.ok) throw new Error('Error al cargar juegos')
  return res.json()
}

export async function fetchGameById(id) {
  const res = await fetch(`${BASE}/game?id=${id}`)
  if (!res.ok) throw new Error('Error al cargar el juego')
  return res.json()
}
