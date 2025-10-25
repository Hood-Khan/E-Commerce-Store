import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPKRFromUsd } from '../utils/currency'

export default function ProductCard({ product }) {
  const { addItem } = useCart() || {}

  return (
    <article className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg overflow-hidden flex flex-col">
      <Link to={`/products/${product.id}`} className="block flex-1">
        <img src={product.image} alt={product.title} className="w-full h-48 object-contain p-4 bg-gray-50" />
        <div className="p-4">
          <h3 className="font-semibold text-sm md:text-base mb-2 line-clamp-2">{product.title}</h3>
          <div className="flex items-center justify-between">
            <span className="font-bold text-sky-600">{formatPKRFromUsd(product.price)}</span>
            <span className="text-xs text-gray-500">{product.category}</span>
          </div>
        </div>
      </Link>

      <div className="p-3 border-t bg-white dark:bg-gray-800">
        <div className="flex items-center justify-between gap-3">
          <button onClick={() => addItem && addItem(product, 1)} className="flex-1 bg-sky-600 text-white px-3 py-2 rounded-md text-sm hover:bg-sky-500">Add to cart</button>
          <Link to={`/products/${product.id}`} className="inline-block ml-2 px-3 py-2 border rounded-md text-sm">View</Link>
        </div>
      </div>
    </article>
  )
}
