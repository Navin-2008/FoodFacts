import { useState } from 'react'
import SearchBar from './components/SearchBar'
import FoodList from './components/FoodList'

export default function App() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async (query) => {
    setLoading(true)
    try {
      const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&json=1&page_size=10`
      const res = await fetch(url)
      const data = await res.json()
      const products = (data.products || []).filter(p => p.product_name && p.product_name.trim() !== '')
      setResults(products)
    } catch (err) {
      console.error('Something went wrong:', err)
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header>
        <h1>🥗 FoodFacts</h1>
      </header>

      <main>
        <SearchBar onSearch={handleSearch} />

        {loading && <p className="muted">Loading...</p>}

        {!loading && results.length === 0 && (
          <p className="muted">Search for a food above to see its nutrition info.</p>
        )}

        <FoodList products={results} />
      </main>
    </div>
  )
}
