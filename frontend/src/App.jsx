import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>Santosh Garments</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/admin">Admin</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
