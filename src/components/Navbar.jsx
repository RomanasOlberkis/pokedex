import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()

  return (
    <nav style={{
      background: '#fff',
      borderBottom: '1px solid #ddd',
      padding: '0 24px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 56,
    }}>
      <Link to="/" style={{ fontWeight: 900, fontSize: 20, color: '#222' }}>
        Pokédex
      </Link>

      <div style={{ display: 'flex', gap: 8 }}>
        {[{ path: '/', label: 'Pokédex' }, { path: '/about', label: 'About' }].map(({ path, label }) => (
          <Link key={path} to={path} style={{
            padding: '6px 16px',
            borderRadius: 6,
            fontSize: 14,
            fontWeight: 700,
            background: location.pathname === path ? '#222' : 'transparent',
            color: location.pathname === path ? 'white' : '#555',
            border: '1px solid #ddd',
            transition: 'all 0.15s',
          }}>
            {label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
