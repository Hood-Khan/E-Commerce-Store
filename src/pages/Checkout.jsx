import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { formatPKRFromUsd } from '../utils/currency'
import { showAlert } from '../utils/alerts'

export default function Checkout() {
  const { items, total, clearCart } = useCart() || {}
  const [submitted, setSubmitted] = useState(false)

  async function placeOrder(e) {
    e.preventDefault()
    // In real app you'd post order to server. We'll simulate success.
    try {
      const formData = new FormData(e.target)
      const data = Object.fromEntries(formData)
      
      // Show loading state
      await showAlert.success('Processing...', 'Please wait while we process your order')
      
      // Simulate API call delay
      await new Promise(r => setTimeout(r, 1000))
      
      setSubmitted(true)
      clearCart && clearCart()
      
      await showAlert.success(
        'Order Placed Successfully!',
        'Thank you for your purchase. You will receive an email confirmation shortly.'
      )
    } catch (error) {
      showAlert.error(
        'Order Failed',
        'There was an error processing your order. Please try again.'
      )
    }
  }

  if (submitted) return (
    <section className="container mx-auto px-4 py-12 text-center">
      <h2 className="text-2xl font-semibold mb-4">Thank you — order placed!</h2>
      <p className="text-gray-600">We've received your order and will process it shortly.</p>
    </section>
  )

  return (
    <section className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-6">Checkout</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <form className="md:col-span-2 bg-white dark:bg-gray-800 p-6 rounded" onSubmit={placeOrder}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required name="name" placeholder="Full name" className="p-2 border rounded" />
            <input required name="email" type="email" placeholder="Email" className="p-2 border rounded" />
          </div>
          <textarea required name="address" placeholder="Shipping address" className="w-full p-2 border rounded mt-4" />
          <div className="mt-4">
            <label className="block text-sm">Card (mock)</label>
            <input required name="card" placeholder="4111 1111 1111 1111" className="p-2 border rounded w-full" />
          </div>
          <button type="submit" className="mt-4 bg-sky-600 text-white px-4 py-2 rounded">Place order — {formatPKRFromUsd(total || 0)}</button>
        </form>

        <aside className="p-4 bg-white dark:bg-gray-800 rounded">
          <div className="text-sm text-gray-500 mb-2">Order summary</div>
          <div className="space-y-2">
            {items && items.map(i => (
              <div key={i.id} className="flex items-center justify-between">
                <div className="text-sm">{i.title} x{i.qty}</div>
                <div className="font-medium">{formatPKRFromUsd(i.price * i.qty)}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-lg font-bold">Total: {formatPKRFromUsd(total || 0)}</div>
        </aside>
      </div>
    </section>
  )
}
