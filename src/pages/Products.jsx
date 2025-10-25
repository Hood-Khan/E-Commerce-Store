import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import api from '../utils/api'
import { useSearchParams } from 'react-router-dom'

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()

  useEffect(() => {
    let mounted = true
    setLoading(true)
    api.get('/products')
      .then((res) => {
        if (mounted) setProducts(res.data)
      })
      .catch((err) => {
        if (mounted) setError(err.message || 'Failed to load')
      })
      .finally(() => mounted && setLoading(false))

    return () => { mounted = false }
  }, [])

  // initialize filters from URL params
  useEffect(() => {
    const q = searchParams.get('q') || ''
    const min = searchParams.get('min') || ''
    const max = searchParams.get('max') || ''
    setQuery(q)
    setMinPrice(min)
    setMaxPrice(max)
  }, [searchParams])
  const filtered = useMemo(() => {
    let list = products.slice()
    if (query) list = list.filter(p => p.title.toLowerCase().includes(query.toLowerCase()))
    if (minPrice) list = list.filter(p => p.price >= Number(minPrice))
    if (maxPrice) list = list.filter(p => p.price <= Number(maxPrice))
    return list
  }, [products, query, minPrice, maxPrice])

  if (loading) return <p>Loading products…</p>
  if (error) return <p className="text-red-500">{error}</p>

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-6">Products</h2>

      <div className="mb-6 flex flex-wrap gap-3 items-center">
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." className="p-2 border rounded w-64" />
        <input value={minPrice} onChange={e => setMinPrice(e.target.value)} placeholder="Min price" type="number" className="p-2 border rounded w-32" />
        <input value={maxPrice} onChange={e => setMaxPrice(e.target.value)} placeholder="Max price" type="number" className="p-2 border rounded w-32" />
        <button onClick={() => { setQuery(''); setMinPrice(''); setMaxPrice(''); setSearchParams({}) }} className="px-3 py-2 border rounded">Reset</button>
        <button onClick={() => {
          const p = {}
          if (query) p.q = query
          if (minPrice) p.min = minPrice
          if (maxPrice) p.max = maxPrice
          setSearchParams(p)
        }} className="px-3 py-2 bg-sky-600 text-white rounded">Apply</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
