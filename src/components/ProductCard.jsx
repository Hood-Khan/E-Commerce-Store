import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPKRFromUsd } from '../utils/currency'

export default function ProductCard({ product }) {
  const { addItem } = useCart() || {}

  return (
    <article className="group bg-gray-100 dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-lg overflow-hidden flex flex-col transform transition-all duration-300 hover:-translate-y-1">
      <Link to={`/products/${product.id}`} className="block flex-1">
        {/* Image area stays white to highlight product */}
        <div className="relative overflow-hidden bg-white rounded-t-lg">
          <div className="absolute inset-0 bg-linear-to-b from-gray-900/0 to-gray-900/5 group-hover:opacity-100 opacity-0 transition-opacity duration-300" />
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-48 object-contain p-4 transform transition-transform duration-500 group-hover:scale-110" 
          />
        </div>
        <div className="p-4 bg-transparent">
          <h3 className="font-semibold text-sm md:text-base mb-2 line-clamp-2 text-gray-900 dark:text-white group-hover:text-sky-600 transition-colors duration-200">
            {product.title}
          </h3>
          <div className="flex items-center justify-between">
            <span className="font-bold text-sky-600">{formatPKRFromUsd(product.price)}</span>
            <span className="text-xs text-gray-700 dark:text-gray-300 px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">
              {product.category}
            </span>
          </div>
        </div>
      </Link>

      <div className="p-3 border-t bg-transparent">
        <div className="flex items-center justify-between gap-3">
          <button 
            onClick={() => addItem && addItem(product, 1)} 
            className="flex-1 bg-sky-600 text-white px-4 py-2 rounded-md text-sm 
              transform transition-all duration-200
              hover:bg-sky-500 hover:shadow-md hover:scale-[1.02] 
              active:scale-95
              disabled:opacity-50 disabled:cursor-not-allowed
              focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
          >
            Add to cart
          </button>
          <Link 
            to={`/products/${product.id}`} 
            className="inline-flex items-center justify-center px-4 py-2 border border-gray-200
              rounded-md text-sm text-gray-700 bg-white
              transform transition-all duration-200
              hover:bg-gray-50 hover:border-sky-300
              active:scale-95"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  )
}
