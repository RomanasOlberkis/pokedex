import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function PokemonCard({ pokemon, index }) {
  const [hovered, setHovered] = useState(false)
  const sprite = pokemon.sprites?.other?.['official-artwork']?.front_default
    ?? pokemon.sprites?.front_default

  return (
    <Link
      to={`/pokemon/${pokemon.name}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'block',
        background: hovered ? '#fff' : '#fafafa',
        border: `1px solid ${hovered ? '#aaa' : '#ddd'}`,
        borderRadius: 12,
        padding: 16,
        textAlign: 'center',
        cursor: 'pointer',
        transition: 'all 0.2s',
        boxShadow: hovered ? '0 4px 12px rgba(0,0,0,0.12)' : '0 1px 4px rgba(0,0,0,0.06)',
        animation: `fadeIn 0.3s ease both`,
        animationDelay: `${(index % 20) * 0.03}s`,
      }}
    >
      <div style={{ fontSize: 11, color: '#999', fontWeight: 700, letterSpacing: 1, marginBottom: 6 }}>
        #{String(pokemon.id).padStart(4, '0')}
      </div>

      <div style={{
        width: 90, height: 90, margin: '0 auto 10px',
        animation: hovered ? 'float 2s ease-in-out infinite' : 'none',
      }}>
        {sprite && (
          <img src={sprite} alt={pokemon.name}
            style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        )}
      </div>

      <div style={{ fontSize: 14, fontWeight: 800, textTransform: 'capitalize', marginBottom: 8 }}>
        {pokemon.name}
      </div>

      <div style={{ display: 'flex', gap: 4, justifyContent: 'center', flexWrap: 'wrap' }}>
        {pokemon.types.map(({ type }) => (
          <span key={type.name} className={`type-badge type-${type.name}`}>{type.name}</span>
        ))}
      </div>
    </Link>
  )
}
