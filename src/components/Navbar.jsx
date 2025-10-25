import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { items } = useCart() || { items: [] }
  const count = items.reduce((s, i) => s + (i.qty || 0), 0)
  const navigate = useNavigate()
  // location not used currently but may be useful later
  const [searchParams] = useSearchParams()
  // controlled search input value so navbar reflects current q when on /products
  const [q, setQ] = useState(searchParams.get('q') || '')

  useEffect(() => {
    setQ(searchParams.get('q') || '')
  }, [searchParams])

  function submitSearch(e) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    // preserve min/max if present in the current URL
    const min = searchParams.get('min')
    const max = searchParams.get('max')
    if (min) params.set('min', min)
    if (max) params.set('max', max)

    navigate('/products' + (params.toString() ? `?${params.toString()}` : ''))
  }

  // preserve current path but small nav search always goes to products
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-800/90 backdrop-blur-sm shadow-sm border-b">
      <div className="container mx-auto px-4 py-3">
        <div className="grid grid-cols-3 items-center gap-4">
          {/* Left: Logo */}
          <div className="flex items-center">
            <Link 
              to="/" 
              className="text-2xl font-bold text-sky-600 dark:text-sky-400 transition-colors hover:text-sky-700 dark:hover:text-sky-300"
            >
              eCommerce
            </Link>
          </div>

          {/* Center: Search Form */}
          <form onSubmit={submitSearch} className="max-w-2xl w-full mx-auto">
            <div className="relative group">
              <input 
                name="q" 
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder="Search products..." 
                className="w-full pl-4 pr-12 py-2 bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 
                  rounded-full focus:outline-none focus:ring-2 focus:ring-sky-500 dark:focus:ring-sky-400 focus:border-transparent
                  transition-shadow"
              />
              <button 
                type="submit" 
                className="absolute right-1 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-sky-600 dark:hover:text-sky-400
                  rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </form>

          {/* Right: Navigation + Cart */}
          <div className="flex items-center justify-end gap-4">
            <nav className="hidden md:flex items-center gap-4">
              <Link 
                to="/" 
                className="flex items-center gap-2 text-gray-700 dark:text-gray-200 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 9.75L12 3l9 6.75V20a1 1 0 0 1-1 1h-5.25a.75.75 0 0 1-.75-.75V15.75a.75.75 0 0 0-.75-.75H10.5a.75.75 0 0 0-.75.75v4.5c0 .414-.336.75-.75.75H3.75a1 1 0 0 1-1-1V9.75z" />
                </svg>
                <span>Home</span>
              </Link>
              <Link 
                to="/products" 
                className="flex items-center gap-2 text-gray-700 dark:text-gray-200 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5h18M3 12h18M3 16.5h18" />
                </svg>
                <span>Products</span>
              </Link>
            </nav>

            <Link 
              to="/cart" 
              className="relative inline-flex items-center px-3 py-2 rounded-full bg-sky-600 hover:bg-sky-700 transition-colors duration-200 group"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-4 w-4 text-white" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5"
                aria-hidden
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.2 6.4a1 1 0 001 1.2h11.6a1 1 0 001-1.2L17 13M7 13H5.4" />
              </svg>
              <span className="ml-2 hidden sm:inline text-white">
                Cart
              </span>
              {count > 0 && (
                <span className="absolute -top-2 -right-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-rose-500 rounded-full transform transition-transform duration-200 group-hover:scale-110">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
