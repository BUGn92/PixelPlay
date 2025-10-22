import { Outlet, Link, NavLink } from 'react-router-dom'

export default function App() {
  return (
    <div className="layout">
      <header className="topbar">
        <Link to="/" className="brand">PixelPlay</Link>
        <nav className="nav">
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/juegos">Juegos</NavLink>
          <NavLink to="/favoritos">Favoritos</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main className="content">
        <Outlet />
      </main>
      <footer className="footer">© {new Date().getFullYear()} PixelPlay</footer>
    </div>
  )
}
