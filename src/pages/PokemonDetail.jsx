import { useParams, useNavigate } from 'react-router-dom'
import { usePokemonDetail } from '../hooks/usePokemon'

function StatBar({ name, value }) {
  const pct = Math.min(100, (value / 255) * 100)
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 13 }}>
        <span style={{ textTransform: 'capitalize', color: '#555' }}>{name.replace('-', ' ')}</span>
        <span style={{ fontWeight: 700 }}>{value}</span>
      </div>
      <div style={{ background: '#eee', borderRadius: 6, height: 8, overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: 6,
          background: '#333',
          width: `${pct}%`,
          transition: 'width 0.8s ease',
        }} />
      </div>
    </div>
  )
}

export default function PokemonDetail() {
  const { name } = useParams()
  const navigate = useNavigate()
  const { pokemon, species, loading, error } = usePokemonDetail(name)

  const sprite = pokemon?.sprites?.other?.['official-artwork']?.front_default
    ?? pokemon?.sprites?.front_default

  const description = species?.flavor_text_entries
    ?.find(e => e.language.name === 'en')
    ?.flavor_text.replace(/\f/g, ' ') ?? ''

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '80px 0', color: '#666' }}>
      <div style={{
        width: 40, height: 40, border: '4px solid #ddd', borderTopColor: '#333',
        borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 16px',
      }} />
      Loading...
    </div>
  )

  if (error) return (
    <div style={{ textAlign: 'center', padding: 60 }}>
      <p style={{ color: '#c00', marginBottom: 20 }}>⚠️ {error}</p>
      <button onClick={() => navigate('/')} style={{ padding: '8px 20px', cursor: 'pointer', fontFamily: 'inherit', borderRadius: 6, border: '1px solid #ddd' }}>Back to Pokédex</button>
    </div>
  )

  if (!pokemon) return null

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '32px 24px', animation: 'fadeIn 0.3s ease' }}>
      <button
        onClick={() => navigate(-1)}
        style={{ marginBottom: 24, padding: '6px 16px', cursor: 'pointer', border: '1px solid #ddd', borderRadius: 6, background: 'white', fontFamily: 'inherit', fontSize: 13 }}
      >← Back</button>

      <div style={{ background: 'white', border: '1px solid #ddd', borderRadius: 16, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ background: '#f5f5f5', padding: '32px 24px', textAlign: 'center', borderBottom: '1px solid #ddd' }}>
          <div style={{ fontSize: 12, color: '#999', marginBottom: 6, letterSpacing: 2 }}>
            #{String(pokemon.id).padStart(4, '0')}
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 900, textTransform: 'capitalize', marginBottom: 12 }}>
            {pokemon.name}
          </h1>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 20 }}>
            {pokemon.types.map(({ type }) => (
              <span key={type.name} className={`type-badge type-${type.name}`}>{type.name}</span>
            ))}
          </div>
          {sprite && (
            <img src={sprite} alt={pokemon.name}
              style={{ width: 180, height: 180, objectFit: 'contain', animation: 'float 3s ease-in-out infinite' }} />
          )}
        </div>

        <div style={{ padding: '24px' }}>
          {description && (
            <p style={{ color: '#444', fontSize: 14, lineHeight: 1.8, marginBottom: 28, fontStyle: 'italic' }}>
              {description}
            </p>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 28 }}>
            {/* Physical */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12, color: '#333' }}>Physical</h3>
              {[
                { label: 'Height', value: `${(pokemon.height / 10).toFixed(1)} m` },
                { label: 'Weight', value: `${(pokemon.weight / 10).toFixed(1)} kg` },
                { label: 'Base XP', value: pokemon.base_experience ?? '—' },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0', fontSize: 14 }}>
                  <span style={{ color: '#666' }}>{label}</span>
                  <span style={{ fontWeight: 700 }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Abilities */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12, color: '#333' }}>Abilities</h3>
              {pokemon.abilities.map(({ ability, is_hidden }) => (
                <div key={ability.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0', fontSize: 14 }}>
                  <span style={{ textTransform: 'capitalize' }}>{ability.name.replace('-', ' ')}</span>
                  {is_hidden && <span style={{ fontSize: 11, color: '#888', fontWeight: 700 }}>hidden</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <h3 style={{ fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 14, color: '#333' }}>Base Stats</h3>
          {pokemon.stats.map(({ stat, base_stat }) => (
            <StatBar key={stat.name} name={stat.name} value={base_stat} />
          ))}
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #eee', display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 14 }}>
            <span style={{ color: '#555' }}>Total</span>
            <span>{pokemon.stats.reduce((s, { base_stat }) => s + base_stat, 0)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
