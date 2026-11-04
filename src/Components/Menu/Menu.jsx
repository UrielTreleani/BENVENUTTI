import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import productList from '../../data/productsData'
import filterList from '../../data/filterData'
import FilterMenu from '../FilterMenu/FilterMenu'
import ProductList from '../ProductList/ProductList'
import { normalizeText } from '../../utils/format'
import styles from './Menu.module.css'

const maxPrice = Math.max(...productList.map((product) => product.price))

// Solo mostramos categorías que tienen al menos un producto.
const categories = filterList
  .map((label) => ({ label, value: label.toLowerCase() }))
  .filter((category) => productList.some((product) => product.category.includes(category.value)))

function Menu() {
  const [params, setParams] = useSearchParams()
  const [price, setPrice] = useState(maxPrice)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const query = params.get('q') ?? ''
  const selected = params.getAll('cat')
  const hasFilters = selected.length > 0 || query !== '' || price < maxPrice

  const toggleCategory = (value) => {
    const next = new URLSearchParams(params)
    next.delete('cat')
    const updated = selected.includes(value)
      ? selected.filter((category) => category !== value)
      : [...selected, value]
    updated.forEach((category) => next.append('cat', category))
    setParams(next, { replace: true })
  }

  const clearFilters = () => {
    setParams(new URLSearchParams(), { replace: true })
    setPrice(maxPrice)
  }

  const normalizedQuery = normalizeText(query.trim())

  const filteredProducts = productList.filter(
    (product) =>
      product.price <= price &&
      (selected.length === 0 || product.category.some((category) => selected.includes(category))) &&
      (normalizedQuery === '' || normalizeText(product.name).includes(normalizedQuery))
  )

  return (
    <div className={`container ${styles.layout}`}>
      <div className={styles.filters}>
        <button
          type="button"
          className={`btn btn-outline ${styles.toggle}`}
          aria-expanded={filtersOpen}
          aria-controls="filtros"
          onClick={() => setFiltersOpen((value) => !value)}
        >
          <i className="bi bi-sliders" aria-hidden="true"></i>
          Filtros{selected.length > 0 ? ` (${selected.length})` : ''}
        </button>
        <FilterMenu
          id="filtros"
          open={filtersOpen}
          categories={categories}
          selected={selected}
          onToggle={toggleCategory}
          price={price}
          maxPrice={maxPrice}
          onPriceChange={setPrice}
          onClear={clearFilters}
          hasFilters={hasFilters}
        />
      </div>

      <section className={styles.results} aria-label="Productos">
        <p className={styles.count} aria-live="polite">
          {query !== '' && <>Resultados para “{query}”. </>}
          Mostrando {filteredProducts.length} de {productList.length} productos
        </p>

        {filteredProducts.length > 0 ? (
          <ProductList products={filteredProducts} />
        ) : (
          <div className={styles.empty}>
            <h2>No encontramos productos con esos filtros</h2>
            <p>Probá con otra búsqueda o quitá algún filtro.</p>
            <button type="button" className="btn btn-primary" onClick={clearFilters}>
              Quitar filtros
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

export default Menu
