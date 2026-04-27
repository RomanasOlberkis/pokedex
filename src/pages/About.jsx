import { Link } from 'react-router-dom'

export default function About() {
  const concepts = [
    { title: 'Async/Await', desc: 'All PokéAPI calls use async functions with await and try/catch error handling.' },
    { title: 'Promise.all', desc: 'Pokémon details are fetched concurrently using Promise.all for faster loading.' },
    { title: 'React Hooks', desc: 'Custom hooks (usePokemonList, usePokemonDetail) built with useState and useEffect.' },
    { title: 'React Router', desc: 'Multi-page SPA with routes for the list, detail view (/pokemon/:name), and about page.' },
    { title: 'Pagination', desc: 'Stateful pagination showing 20 Pokémon per page across the full PokéAPI dataset.' },
  ]

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '40px 24px' }}>
      <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 8 }}>About</h1>
      <p style={{ color: '#555', fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
        A Pokédex built with React + Vite using the free <a href="https://pokeapi.co" target="_blank" rel="noreferrer" style={{ color: '#0066cc' }}>PokéAPI</a>.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 40 }}>
        {concepts.map(({ title, desc }) => (
          <div key={title} style={{ background: 'white', border: '1px solid #ddd', borderRadius: 10, padding: '16px 20px' }}>
            <h3 style={{ fontWeight: 800, fontSize: 15, marginBottom: 4 }}>{title}</h3>
            <p style={{ color: '#555', fontSize: 14, lineHeight: 1.6 }}>{desc}</p>
          </div>
        ))}
      </div>

      <Link to="/" style={{
        display: 'inline-block', padding: '10px 24px',
        background: '#222', borderRadius: 6, color: 'white', fontWeight: 700, fontSize: 14,
      }}>Open the Pokédex →</Link>
    </div>
  )
}
