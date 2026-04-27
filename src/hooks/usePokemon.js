import { useState, useEffect } from 'react'

const LIMIT = 20

export function usePokemonList(offset) {
  const [pokemon, setPokemon] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPokemon = async () => {
      setLoading(true)
      setError(null)
      try {
        const url = `https://pokeapi.co/api/v2/pokemon?limit=${LIMIT}&offset=${offset}`
        const response = await fetch(url)
        if (!response.ok) throw new Error('Network response was not OK')
        const data = await response.json()
        setTotal(data.count)

        // Fetch details for all pokemon concurrently using Promise.all
        const details = await Promise.all(
          data.results.map(async (p) => {
            const res = await fetch(p.url)
            if (!res.ok) throw new Error('Failed to fetch pokemon details')
            return res.json()
          })
        )
        setPokemon(details)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPokemon()
  }, [offset])

  return { pokemon, total, loading, error, limit: LIMIT }
}
export function usePokemonDetail(name) {
  const [pokemon, setPokemon] = useState(null)
  const [species, setSpecies] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!name) return
    const fetchDetail = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
        if (!response.ok) throw new Error('Pokémon not found')
        const data = await response.json()
        setPokemon(data)

        // Also fetch species for description
        const specRes = await fetch(data.species.url)
        if (specRes.ok) {
          const specData = await specRes.json()
          setSpecies(specData)
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchDetail()
  }, [name])

  return { pokemon, species, loading, error }
}
