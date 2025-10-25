import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { items } = useCart() || { items: [] }
  const count = items.reduce((s, i) => s + (i.qty || 0), 0)
  const navigate = useNavigate()
  // location not used currently but may be useful later
  useLocation()

  function submitSearch(e) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const q = fd.get('q') || ''
    const min = fd.get('min') || ''
    const max = fd.get('max') || ''

    const params = new URLSearchParams()
    if (q) params.set('q', q)
    if (min) params.set('min', min)
    if (max) params.set('max', max)

    navigate('/products' + (params.toString() ? `?${params.toString()}` : ''))
  }

  // preserve current path but small nav search always goes to products
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl font-bold text-sky-600 dark:text-sky-400">eCommerce</Link>

          <nav className="hidden md:flex items-center gap-4">
            <Link to="/" className="text-gray-700 dark:text-gray-200 hover:text-sky-600">Home</Link>
            <Link to="/products" className="text-gray-700 dark:text-gray-200 hover:text-sky-600">Products</Link>
          </nav>
        </div>

        <form onSubmit={submitSearch} className="flex items-center gap-2 flex-1 max-w-xl mx-4">
          <input name="q" placeholder="Search products..." className="flex-1 p-2 border rounded" />
          <input name="min" placeholder="min" type="number" className="w-20 p-2 border rounded" />
          <input name="max" placeholder="max" type="number" className="w-20 p-2 border rounded" />
          <button type="submit" className="px-3 py-2 bg-sky-600 text-white rounded">Search</button>
        </form>

        <div className="flex items-center gap-3">
          <Link to="/cart" className="relative inline-flex items-center px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700 dark:text-gray-200" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 2.25h1.386c.512 0 .966.33 1.116.82l1.518 6.073M7.5 13.5h9.75l2.25-7.5H6.615" />
            </svg>
            <span className="ml-2 hidden sm:inline text-gray-700 dark:text-gray-200">Cart</span>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-rose-500 rounded-full">{count}</span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
