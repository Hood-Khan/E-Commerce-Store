import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../utils/api'
import { useCart } from '../context/CartContext'
import { formatPKRFromUsd } from '../utils/currency'
import { showAlert } from '../utils/alerts'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { addItem } = useCart() || {}

  useEffect(() => {
    let mounted = true
    setLoading(true)
    api.get(`/products/${id}`)
      .then((res) => { if (mounted) setProduct(res.data) })
      .catch((err) => { 
        if (mounted) {
          setError(err.message || 'Failed to load')
          showAlert.error(
            'Error Loading Product',
            err.message || 'Failed to load product details. Please try again later.'
          )
        }
      })
      .finally(() => mounted && setLoading(false))

    return () => { mounted = false }
  }, [id])

  if (loading) return <p>Loading…</p>
  if (error) return <p className="text-red-500">{error}</p>
  if (!product) return <p>No product found.</p>

  return (
    <article className="grid md:grid-cols-2 gap-8 items-start">
      <div className="bg-white dark:bg-gray-800 rounded p-6 flex items-center justify-center">
        <img src={product.image} alt={product.title} className="max-h-72 object-contain" />
      </div>
      <div>
        <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
  <p className="text-sky-600 font-semibold text-xl mb-4">{formatPKRFromUsd(product.price)}</p>
        <p className="text-gray-700 dark:text-gray-300 mb-4">{product.description}</p>
        <div className="space-x-2">
          <button onClick={() => addItem && addItem(product, 1)} className="bg-sky-600 text-white px-4 py-2 rounded">Add to cart</button>
          <button 
            onClick={() => showAlert.info('Coming Soon', 'Wishlist feature will be available soon!')}
            className="border px-4 py-2 rounded"
          >
            Wishlist
          </button>
        </div>
      </div>
    </article>
  )
}
