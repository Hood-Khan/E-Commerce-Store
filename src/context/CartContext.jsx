import { createContext, useContext, useEffect, useState } from 'react'
import { showAlert } from '../utils/alerts'

const CartContext = createContext(null)

export function useCart() {
  return useContext(CartContext)
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem('cart')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(items))
    } catch {
      // ignore localStorage write errors
    }
  }, [items])

  function addItem(product, qty = 1) {
    const qn = Number(qty) || 1
    setItems(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) {
        showAlert.success('Cart Updated', `Added ${qn} more ${product.title} to cart`)
        return prev.map(i => i.id === product.id ? { ...i, qty: (Number(i.qty) || 0) + qn } : i)
      }
      showAlert.success('Added to Cart', `${product.title} has been added to your cart`)
      return [...prev, { ...product, qty: qn }]
    })
  }

  function removeItem(id) {
    setItems(prev => {
      const item = prev.find(i => i.id === id)
      if (item) {
        showAlert.success('Removed from Cart', `${item.title} has been removed from your cart`)
      }
      return prev.filter(i => i.id !== id)
    })
  }

  function updateQty(id, qty) {
    const qn = Number(qty) || 0
    setItems(prev => {
      const item = prev.find(i => i.id === id)
      if (item) {
        showAlert.success('Cart Updated', `Updated ${item.title} quantity to ${qn}`)
      }
      return prev.map(i => i.id === id ? { ...i, qty: qn } : i)
    })
  }

  async function clearCart() {
    const result = await showAlert.confirm(
      'Clear Cart?',
      'Are you sure you want to remove all items from your cart?'
    )
    if (result.isConfirmed) {
      setItems([])
      showAlert.success('Cart Cleared', 'Your cart has been emptied')
    }
  }

  const total = items.reduce((s, i) => s + (Number(i.price) || 0) * (Number(i.qty) || 0), 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, total }}>
      {children}
    </CartContext.Provider>
  )
}
