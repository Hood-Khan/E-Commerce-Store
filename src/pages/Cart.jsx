import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPKRFromUsd } from '../utils/currency'

export default function Cart() {
  const { items, updateQty, removeItem, clearCart, total } = useCart() || {}
  const navigate = useNavigate()

  if (!items || items.length === 0) return (
    <section className="container mx-auto px-4 py-12 text-center">
      <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
      <Link to="/products" className="inline-block bg-sky-600 text-white px-4 py-2 rounded">Browse products</Link>
    </section>
  )

  return (
    <section className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-6">Your cart</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          {items.map(i => (
            <div key={i.id} className="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded">
              <img src={i.image} alt={i.title} className="w-24 h-24 object-contain" />
              <div className="flex-1">
                <div className="font-medium">{i.title}</div>
                <div className="text-sky-600 font-semibold">{formatPKRFromUsd(i.price)}</div>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => updateQty && updateQty(i.id, Math.max(1, i.qty - 1))} className="px-2 py-1 border rounded">-</button>
                  <div className="px-3">{i.qty}</div>
                  <button onClick={() => updateQty && updateQty(i.id, i.qty + 1)} className="px-2 py-1 border rounded">+</button>
                  <button onClick={() => removeItem && removeItem(i.id)} className="ml-4 text-red-500">Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="p-4 bg-white dark:bg-gray-800 rounded">
          <div className="text-sm text-gray-500 mb-2">Order summary</div>
          <div className="text-2xl font-bold mb-4">{formatPKRFromUsd(total || 0)}</div>
          <div className="space-y-2">
            <button onClick={() => navigate('/checkout')} className="w-full bg-sky-600 text-white px-4 py-2 rounded">Proceed to checkout</button>
            <button onClick={() => clearCart && clearCart()} className="w-full border px-4 py-2 rounded">Clear cart</button>
          </div>
        </aside>
      </div>
    </section>
  )
}
