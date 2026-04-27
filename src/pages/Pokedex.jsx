import { useState } from 'react'
import { usePokemonList } from '../hooks/usePokemon'
import PokemonCard from '../components/PokemonCard'

export default function Pokedex() {
  const [offset, setOffset] = useState(0)
  const { pokemon, total, loading, error, limit } = usePokemonList(offset)

  const page = Math.floor(offset / limit) + 1
  const totalPages = Math.ceil(total / limit)

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ marginBottom: 32, textAlign: 'center' }}>
        <h1 style={{ fontSize: 28, fontWeight: 900, marginBottom: 6 }}>Pokédex</h1>
        <p style={{ color: '#666', fontSize: 14 }}>
          {total > 0 ? `${total} Pokémon catalogued` : 'Loading...'}
        </p>
      </div>

      {error && (
        <div style={{ background: '#fee', border: '1px solid #f99', borderRadius: 8, padding: '12px 20px', marginBottom: 20, color: '#c00' }}>
          ⚠️ {error}
        </div>
      )}

      {loading && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#666' }}>
          <div style={{
            width: 40, height: 40, border: '4px solid #ddd', borderTopColor: '#333',
            borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 16px',
          }} />
          Loading Pokémon...
        </div>
      )}

      {!loading && !error && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
          gap: 16, marginBottom: 40,
        }}>
          {pokemon.map((p, i) => <PokemonCard key={p.id} pokemon={p} index={i} />)}
        </div>
      )}

      {!loading && total > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
          <button
            onClick={() => setOffset(Math.max(0, offset - limit))}
            disabled={offset === 0}
            style={{
              padding: '8px 22px', borderRadius: 6, border: '1px solid #ddd',
              background: offset === 0 ? '#f5f5f5' : '#222',
              color: offset === 0 ? '#aaa' : 'white',
              cursor: offset === 0 ? 'not-allowed' : 'pointer',
              fontWeight: 700, fontSize: 14, fontFamily: 'inherit',
            }}
          >← Previous</button>

          <span style={{ fontSize: 14, color: '#555', fontWeight: 700 }}>
            {page} / {totalPages}
          </span>

          <button
            onClick={() => setOffset(offset + limit)}
            disabled={offset + limit >= total}
            style={{
              padding: '8px 22px', borderRadius: 6, border: '1px solid #ddd',
              background: offset + limit >= total ? '#f5f5f5' : '#222',
              color: offset + limit >= total ? '#aaa' : 'white',
              cursor: offset + limit >= total ? 'not-allowed' : 'pointer',
              fontWeight: 700, fontSize: 14, fontFamily: 'inherit',
            }}
          >Next →</button>
        </div>
      )}
    </div>
  )
}
