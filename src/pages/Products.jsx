import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import api from '../utils/api'
import { useSearchParams } from 'react-router-dom'
import { usdToPkr, formatPKRFromUsd } from '../utils/currency'
import { showAlert } from '../utils/alerts'

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  
  // Track slider values in PKR for UI (converted from USD params)
  const [minPKR, setMinPKR] = useState(0)
  const [maxPKR, setMaxPKR] = useState(300000) // 1000 USD * 300 PKR/USD

  useEffect(() => {
    let mounted = true
    setLoading(true)
    api.get('/products')
      .then((res) => {
        if (mounted) setProducts(res.data)
      })
      .catch((err) => {
        if (mounted) {
          setError(err.message || 'Failed to load')
          showAlert.error(
            'Error Loading Products',
            err.message || 'Failed to load products. Please try again later.'
          )
        }
      })
      .finally(() => mounted && setLoading(false))

    return () => { mounted = false }
  }, [])

  // Convert URL USD params to PKR for slider
  useEffect(() => {
    const q = searchParams.get('q') || ''
    const min = searchParams.get('min') || ''
    const max = searchParams.get('max') || ''
    
    setQuery(q)
    setMinPrice(min)
    setMaxPrice(max)

    // Convert USD params to PKR for slider
    setMinPKR(min ? usdToPkr(min) : 0)
    setMaxPKR(max ? usdToPkr(max) : 300000)
  }, [searchParams])

  // Handle PKR slider changes
  const handlePriceChange = (pkrValue, isMin) => {
    // Convert PKR back to USD for URL params (rounded to 2 decimals)
    const usdValue = Math.round((pkrValue / 300) * 100) / 100
    
    if (isMin) {
      setMinPKR(pkrValue)
      setMinPrice(usdValue.toString())
    } else {
      setMaxPKR(pkrValue)
      setMaxPrice(usdValue.toString())
    }
  }

  const filtered = useMemo(() => {
    let list = products.slice()
    if (query) {
      list = list.filter(p => p.title.toLowerCase().includes(query.toLowerCase()))
    }
    // Filter using PKR values
    if (minPrice) {
      const minPKRValue = usdToPkr(minPrice)
      list = list.filter(p => usdToPkr(p.price) >= minPKRValue)
    }
    if (maxPrice) {
      const maxPKRValue = usdToPkr(maxPrice)
      list = list.filter(p => usdToPkr(p.price) <= maxPKRValue)
    }
    return list
  }, [products, query, minPrice, maxPrice])

  if (loading) return <p>Loading products…</p>
  if (error) return <p className="text-red-500">{error}</p>

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-6">Products</h2>

      <div className="mb-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border dark:border-gray-700 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Search Section */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Search Products
            </label>
            <div className="relative">
              <input 
                value={query} 
                onChange={e => setQuery(e.target.value)} 
                placeholder="Search by name..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent" 
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Price Range Section */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <button type="button" title="Filters" className="inline-flex items-center p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 dark:text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h18M7 12h10M10 19h4" />
                  </svg>
                </button>
                <label className="font-medium text-gray-700 dark:text-gray-300">
                  Price Range
                </label>
              </div>
              <span className="text-sky-600 dark:text-sky-400 font-medium">
                {filtered.length} products
              </span>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                <span>{formatPKRFromUsd(minPrice || 0)}</span>
                <span>{maxPrice ? formatPKRFromUsd(maxPrice) : 'Any'}</span>
              </div>
              
              <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                <div 
                  className="absolute h-full bg-sky-600 rounded-full" 
                  style={{ 
                    left: `${(minPKR / 300000) * 100}%`,
                    right: `${100 - (maxPKR / 300000) * 100}%`
                  }}
                />
                <input 
                  type="range"
                  min="0"
                  max="300000"
                  step="1000"
                  value={minPKR}
                  onChange={e => handlePriceChange(Number(e.target.value), true)}
                  className="absolute w-full -top-1 h-2 appearance-none bg-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-sky-600 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:cursor-pointer hover:[&::-webkit-slider-thumb]:ring-2 hover:[&::-webkit-slider-thumb]:ring-sky-300"
                />
                <input 
                  type="range"
                  min="0"
                  max="300000"
                  step="1000"
                  value={maxPKR}
                  onChange={e => handlePriceChange(Number(e.target.value), false)}
                  className="absolute w-full -top-1 h-2 appearance-none bg-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-sky-600 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:cursor-pointer hover:[&::-webkit-slider-thumb]:ring-2 hover:[&::-webkit-slider-thumb]:ring-sky-300"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-4 pt-4 border-t dark:border-gray-700">
          <button 
            onClick={() => { setQuery(''); setMinPrice(''); setMaxPrice(''); setSearchParams({}) }} 
            className="px-4 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Reset Filters
          </button>
          <button 
            onClick={() => {
              const p = {}
              if (query) p.q = query
              if (minPrice) p.min = minPrice
              if (maxPrice) p.max = maxPrice
              setSearchParams(p)
            }} 
            className="px-4 py-2 text-sm bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
