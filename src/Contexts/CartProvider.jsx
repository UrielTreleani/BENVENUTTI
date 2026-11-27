import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './cartContext'
import { useProducts } from '../hooks/useProducts'
import { isPurchasable, maxQuantity } from '../utils/stock'

const STORAGE_KEY = 'benvenutti-cart'

// En el almacenamiento solo guardamos { id, quantity }: el nombre, el precio y el stock
// siempre se leen de los productos actuales, así que si cambian se actualizan solos.
const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(saved)) return []
    return saved.filter(
      (entry) => typeof entry.id === 'string' && Number.isInteger(entry.quantity) && entry.quantity > 0
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const { products } = useProducts()
  const [entries, setEntries] = useState(loadCart)

  const productsById = useMemo(() => new Map(products.map((product) => [product.id, product])), [products])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    } catch {
      // Si el navegador bloquea el almacenamiento, el carrito sigue funcionando en memoria.
    }
  }, [entries])

  const addItem = useCallback(
    (id, quantity = 1) => {
      const product = productsById.get(id)
      if (!product || !isPurchasable(product)) return
      setEntries((prev) => {
        const current = prev.find((entry) => entry.id === id)?.quantity ?? 0
        const next = Math.min(current + quantity, maxQuantity(product))
        if (next === current) return prev
        return current
          ? prev.map((entry) => (entry.id === id ? { ...entry, quantity: next } : entry))
          : [...prev, { id, quantity: next }]
      })
    },
    [productsById]
  )

  const setQuantity = useCallback(
    (id, quantity) => {
      const product = productsById.get(id)
      const next = product ? Math.min(quantity, maxQuantity(product)) : quantity
      setEntries((prev) =>
        next <= 0
          ? prev.filter((entry) => entry.id !== id)
          : prev.map((entry) => (entry.id === id ? { ...entry, quantity: next } : entry))
      )
    },
    [productsById]
  )

  const removeItem = useCallback((id) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id))
  }, [])

  const clearCart = useCallback(() => setEntries([]), [])

  const value = useMemo(() => {
    // Se descartan productos que ya no existen o sin stock, y se ajusta la cantidad al stock actual.
    const items = entries.flatMap((entry) => {
      const product = productsById.get(entry.id)
      if (!product || !isPurchasable(product)) return []
      return [{ product, quantity: Math.min(entry.quantity, maxQuantity(product)) }]
    })
    const count = items.reduce((sum, item) => sum + item.quantity, 0)
    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    return { items, count, total, addItem, setQuantity, removeItem, clearCart }
  }, [entries, productsById, addItem, setQuantity, removeItem, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
