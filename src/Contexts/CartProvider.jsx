import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './cartContext'
import productList from '../data/productsData'

const STORAGE_KEY = 'benvenutti-cart'

// En el almacenamiento solo guardamos { id, quantity }: el precio y el nombre
// siempre se leen de productsData, así que si cambia un precio se actualiza solo.
const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(saved)) return []
    return saved.filter(
      (entry) =>
        productList.some((product) => product.id === entry.id) &&
        Number.isInteger(entry.quantity) &&
        entry.quantity > 0
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [entries, setEntries] = useState(loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    } catch {
      // Si el navegador bloquea el almacenamiento, el carrito sigue funcionando en memoria.
    }
  }, [entries])

  const addItem = useCallback((id, quantity = 1) => {
    setEntries((prev) => {
      const exists = prev.some((entry) => entry.id === id)
      return exists
        ? prev.map((entry) =>
            entry.id === id ? { ...entry, quantity: entry.quantity + quantity } : entry
          )
        : [...prev, { id, quantity }]
    })
  }, [])

  const setQuantity = useCallback((id, quantity) => {
    setEntries((prev) =>
      quantity <= 0
        ? prev.filter((entry) => entry.id !== id)
        : prev.map((entry) => (entry.id === id ? { ...entry, quantity } : entry))
    )
  }, [])

  const removeItem = useCallback((id) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id))
  }, [])

  const clearCart = useCallback(() => setEntries([]), [])

  const value = useMemo(() => {
    const items = entries.map((entry) => ({
      product: productList.find((product) => product.id === entry.id),
      quantity: entry.quantity,
    }))
    const count = items.reduce((sum, item) => sum + item.quantity, 0)
    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    return { items, count, total, addItem, setQuantity, removeItem, clearCart }
  }, [entries, addItem, setQuantity, removeItem, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
