import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  const isTugas = location.pathname.startsWith('/tugas/')

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div />
        <ul className="navbar-links">
          <li><Link to="/">Beranda</Link></li>
          {isTugas && <li><Link to="/materi">Daftar Materi</Link></li>}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
