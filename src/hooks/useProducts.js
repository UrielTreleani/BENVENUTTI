import { useContext } from 'react'
import { ProductsContext } from '../Contexts/productsContext'

export function useProducts() {
  const context = useContext(ProductsContext)
  if (!context) throw new Error('useProducts debe usarse dentro de <ProductsProvider>')
  return context
}
