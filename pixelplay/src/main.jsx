import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import Games from './pages/Games.jsx'
import GameDetail from './pages/GameDetail.jsx'
import Favorites from './pages/Favorites.jsx'
import About from './pages/About.jsx'
import './styles.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <div style={{padding: 24}}>404 — Página no encontrada</div>,
    children: [
      { path: '/', element: <Home /> },
      { path: '/juegos', element: <Games /> },
      { path: '/juego/:id', element: <GameDetail /> },
      { path: '/favoritos', element: <Favorites /> },
      { path: '/about', element: <About /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
