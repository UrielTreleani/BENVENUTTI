import { useCallback, useEffect, useMemo, useState } from 'react'
import { ProductsContext } from './productsContext'
import { supabase } from '../lib/supabase'
import { localProducts, mapRow } from '../utils/products'

// Carga los productos una sola vez y los comparte con toda la tienda y con el panel de administración.
export function ProductsProvider({ children }) {
  const [state, setState] = useState(() =>
    supabase
      ? { products: [], loading: true, error: null }
      : { products: localProducts, loading: false, error: null }
  )

  const refresh = useCallback(async () => {
    if (!supabase) return
    const { data, error } = await supabase.from('products').select('*').order('id', { ascending: true })
    if (error) {
      setState((prev) => ({ ...prev, loading: false, error: 'No pudimos cargar los productos.' }))
    } else {
      setState({ products: data.map(mapRow), loading: false, error: null })
    }
  }, [])

  const retry = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true, error: null }))
    refresh()
  }, [refresh])

  useEffect(() => {
    refresh()
  }, [refresh])

  const value = useMemo(() => ({ ...state, refresh, retry }), [state, refresh, retry])

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
}
